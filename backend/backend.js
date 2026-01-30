import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import OpenAI from "openai";
import axios from "axios";
import { Client } from 'pg';
import validZip from 'german-postal-codes/index.json' with { type: "json" };
const app = express();

const port = process.env.API_PORT || 5000;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const GOOGLE_MAPS_API_KEY = process.env.GOOGLE_MAPS_API_KEY;

app.use(bodyParser.json());
app.use(cors());

const dbClient = new Client({
    host: process.env.DB_HOST,
    port: 5432,
    user: process.env.POSTGRES_USER,
    database: process.env.POSTGRES_DB,
    password: process.env.POSTGRES_PASSWORD,
});

dbClient.connect().then(() => {
    console.log('Verbindung erfolgreich');
}).catch(err => {
    console.error('Verbindungsfehler:', err.stack);
});

app.get('/health', (req, res) => {
    res.status(200).send('OK');
});

// Functions Instead of Routes
async function insertSearchResult({ name, formatierte_adresse, formatierte_telefonnummer, konversation_id }) {
    try {
        const result = await dbClient.query(
            'INSERT INTO doctomo.suchergebnis (name, formatierte_adresse, formatierte_telefonnummer, konversation_id) VALUES ($1, $2, $3, $4) RETURNING *',
            [name, formatierte_adresse, formatierte_telefonnummer, konversation_id]
        );
        return result.rows[0];
    } catch (err) {
        console.error('Fehler beim Insert:', err);
        throw err;
    }
}

async function insertMessage({ typ, reihenfolge, inhalt, zeitstempel, tokenanzahl, tokendollar, konversation_id }) {
    try {
        const result = await dbClient.query(
            'INSERT INTO doctomo.nachricht (typ, reihenfolge, inhalt, zeitstempel, tokenanzahl, tokendollar, konversation_id) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
            [typ, reihenfolge, inhalt, zeitstempel, tokenanzahl, tokendollar, konversation_id]
        );
        return result.rows[0];
    } catch (err) {
        console.error('Fehler beim Insert (Nachricht):', err);
        throw err;
    }
}

async function insertConversation({ startzeit, fachrichtung, postleitzahl, suchradius_km, zeitpunkt_letzte_nachricht }) {
    try {
        const result = await dbClient.query(
            'INSERT INTO doctomo.konversation (startzeit, fachrichtung, postleitzahl, suchradius_km, zeitpunkt_letzte_nachricht) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [startzeit, fachrichtung, postleitzahl, suchradius_km, zeitpunkt_letzte_nachricht]
        );
        return result.rows[0];
    } catch (err) {
        console.error('Fehler beim Insert (Konversation):', err);
        throw err;
    }
}

async function updateTimestampInConversation({zeitpunkt_letzte_nachricht, id}) {
    try {
        const result = await dbClient.query(
            `UPDATE doctomo.konversation SET zeitpunkt_letzte_nachricht = $1 WHERE id = $2`,
            [zeitpunkt_letzte_nachricht, id]
        );
        return result.rows[0];
    } catch (err) {
        console.error('Fehler beim Update vom Timestamp', err);
    }
}

async function updateConversation({id, fachrichtung, postleitzahl, suchradius_km, zeitpunkt_letzte_nachricht}) {
    try {
        const result = await dbClient.query(
            `UPDATE doctomo.konversation SET fachrichtung = $1, postleitzahl = $2, suchradius_km = $3, zeitpunkt_letzte_nachricht = $4 WHERE id = $5`,
            [fachrichtung, postleitzahl, suchradius_km, zeitpunkt_letzte_nachricht, id]
        );
        return result.rows[0];
    } catch (err) {
        console.error('Fehler beim Update (Konversation):', err);
        throw err;
    }
}

async function getCostsForTodayFromDb() {
    try {
        const result = await dbClient.query(
            'SELECT zeitstempel::date, SUM(tokendollar) as Kosten_des_Tages, SUM(tokenanzahl) as Verbrauchte_Token_des_Tages FROM doctomo.nachricht WHERE zeitstempel::date = now()::DATE GROUP BY zeitstempel::date'
        )
        return result.rows[0];
    } catch (err) {
        console.error('Fehler beim Select der Nachricht:', err);
        throw err;
    }
}

async function getCostsForCurrentMonthFromDb() {
    try {
        const result = await dbClient.query(`
            SELECT
                date_trunc('month', now())::date AS monat,
                SUM(tokendollar) AS kosten_des_monats,
                SUM(tokenanzahl) AS verbrauchte_token_des_monats
            FROM doctomo.nachricht
            WHERE zeitstempel >= date_trunc('month', now())
              AND zeitstempel < date_trunc('month', now()) + interval '1 month';
        `);
        return result.rows[0];
    } catch (err) {
        console.error('Fehler beim Select der Nachricht:', err);
        throw err;
    }
}

function isValidGermanZip(plz) {
    return validZip.includes(plz);
}

const openai = new OpenAI({
    apiKey: OPENAI_API_KEY,
});

const gatherKeyInformation = [
    {
        type: "function",
        function: {
            name: "speichere_nutzerdaten",
            description: "Speichert Fachrichtung, Postleitzahl und Suchradius.",
            parameters: {
                type: "object",
                properties: {
                    fachrichtung: {
                        type: "string",
                        description: "Die ermittelte Fachrichtung auf Basis der Symptome.",
                    },
                    postleitzahl: {
                        type: "string",
                        description: "Die Postleitzahl des Nutzers (5-stellig).",
                    },
                    suchradius_km: {
                        type: "integer",
                        description: "Suchradius in Kilometern für passende Fachärzte.",
                    },
                },
                required: ["fachrichtung", "postleitzahl", "suchradius_km"],
            },
        }
    }
];


async function createDoctorList({fachrichtung, postleitzahl, suchradius_km}) {
    try {
        const location = await getLatLngByZip(postleitzahl);
        const places = await getNearbyPlaces({ fachrichtung, location, radius: suchradius_km * 1000 });
        const placeDetails = await Promise.all(
            places.map(place => getPlaceDetails(place.place_id))
        );
        const sortedPlaces = placeDetails.sort((a, b) => b.rating - a.rating);

        return sortedPlaces;
    } catch (error) {
        console.log('DocList err: ' + error);
        return error;
    }
}



app.get('/userMessage/costs', async (req, res) => {
    const costsToday = await getCostsForTodayFromDb();
    const costsCurrentMonth = await getCostsForCurrentMonthFromDb();

    return res.status(200).send({
        tokenCostsForToday: costsToday.kosten_des_tages,
        tokenCostsForCurrentMonth: costsCurrentMonth.kosten_des_monats,
    });
})

app.post('/userMessage', async (req, res) => {
    const {InputContent, context, keyInfos} = req.body;
    console.log("==== Neue Anfrage erhalten ====");
    console.log("InputContent:", InputContent);
    console.log("typeof InputContent:", typeof InputContent);
    console.log("Context:", context);
    console.log("typeof Context:", typeof context);
    console.log("keyInfos:", keyInfos);
    console.log("typeof keyInfos.PlaceList:", typeof keyInfos?.PlaceList);
    console.log("Ist keyInfos.PlaceList ein Array?", Array.isArray(keyInfos?.PlaceList));
    console.log("==== Ende Log ====");

    try {
        console.log("Nutzer:", InputContent)

        if (context.length === 2) {
            console.log("Insert Conversation")

            const conv = await insertConversation({
                startzeit: new Date().toISOString(),
                fachrichtung: null,
                postleitzahl: null,
                suchradius_km: null,
                zeitpunkt_letzte_nachricht: new Date().toISOString(),
            })

            keyInfos.conversation = conv.id

            console.log(keyInfos.conversation);

            await Promise.all(context.map((message, index) => {
                if (message.role != null || message.content != null) {
                    return insertMessage({
                        typ: message.role,
                        reihenfolge: index + 1,
                        inhalt: message.content,
                        zeitstempel: new Date().toISOString(),
                        konversation_id: keyInfos.conversation
                    }).then(() => {
                        console.log('Inserted Message');
                    });
                }
            }));
        }

        context.push({role: 'user', content: InputContent});

        await insertMessage({
            typ: context[context.length - 1].role,
            reihenfolge: context.length ,
            inhalt: context[context.length - 1].content,
            zeitstempel: new Date().toISOString(),
            konversation_id: keyInfos.conversation
        })

        await updateTimestampInConversation({
            zeitpunkt_letzte_nachricht: new Date().toISOString(),
            id: keyInfos.conversation,
        })
        console.log("Inserted User Message")

        const zipMatch = InputContent.match(/\b\d{5}\b/);
        if (zipMatch && !isValidGermanZip(zipMatch[0])) {
            const messageText = `"${zipMatch[0]}" ist keine gültige deutsche Postleitzahl. Bitte gib eine gültige 5-stellige PLZ ein.`;
            context.push({ role: 'assistant', content: messageText });
            keyInfos.newestMessage = messageText;

            await insertMessage({
                typ: context[context.length - 1].role,
                reihenfolge: context.length,
                inhalt: context[context.length - 1].content,
                zeitstempel: new Date().toISOString(),
                konversation_id: keyInfos.conversation
            })

            await updateTimestampInConversation({
                zeitpunkt_letzte_nachricht: new Date().toISOString(),
                id: keyInfos.conversation,
            })

            return res.status(200).send({
                newestMessage: keyInfos.newestMessage,
                PlaceList: [],
                conversationId: keyInfos.conversation,
                context
            });
        }



        const response = await openai.chat.completions.create({
            model: 'gpt-4.1-mini',
            messages: context,
            max_tokens: 150,
            tools: gatherKeyInformation,
            tool_choice: "auto"
        });

        const reply = response.choices[0];

        console.log("Inserted Bot Message")

        const tokenUsage = response.usage.total_tokens;

        if (tokenUsage > 1500) {
            console.log('Tokenlimit erreicht')

            const tokenMessage = 'Das Nachrichtenlimit wurde erreicht. Bitte laden Sie die Seite neu, um eine neue Konversation zu starten'

            keyInfos.newestMessage = tokenMessage

            context.push({
                role: 'assistant',
                content: tokenMessage
            });

            await insertMessage({
                typ: context[context.length - 1].role,
                reihenfolge: context.length,
                inhalt: context[context.length - 1].content,
                zeitstempel: new Date().toISOString(),
                konversation_id: keyInfos.conversation
            })

            await updateTimestampInConversation({
                zeitpunkt_letzte_nachricht: new Date().toISOString(),
                id: keyInfos.conversation,
            })

            return res.status(200).send({
                newestMessage: keyInfos.newestMessage,
                PlaceList: [],
                context,
                conversationId: keyInfos.conversation,
                disable: true
            })
        }

        if (reply.message.tool_calls && reply.message.tool_calls.length > 0) {
            for (const toolCall of reply.message.tool_calls) {
                if (toolCall.function.name === "speichere_nutzerdaten") {
                    const args = JSON.parse(toolCall.function.arguments);

                    if (!isValidGermanZip(args.postleitzahl)) {
                        const messageText = `"${args.postleitzahl}" ist keine gültige Postleitzahl in Deutschland. Bitte gib eine gültige 5-stellige PLZ ein.`;


                        context.push({
                            role: 'assistant',
                            content: messageText
                        });

                        await insertMessage({
                            typ: context[context.length - 1].role,
                            reihenfolge: context.length,
                            inhalt: context[context.length - 1].content,
                            zeitstempel: new Date().toISOString(),
                            konversation_id: keyInfos.conversation
                        })

                        keyInfos.newestMessage = messageText;

                        return res.status(200).send({
                            newestMessage: keyInfos.newestMessage,
                            PlaceList: [],
                            conversationId: keyInfos.conversation,
                            context
                        });
                    }
                    keyInfos.PlaceList = await createDoctorList(args);
                    if (!keyInfos.PlaceList || keyInfos.PlaceList.length === 0) {
                        const messageText = "Es konnten keine Fachärzte in der Umgebung gefunden werden. Versuche es mit einem höheren Suchradius.";

                        context.push({
                            role: 'assistant',
                            content: messageText
                        });

                        keyInfos.newestMessage = messageText;

                        await insertMessage({
                            typ: context[context.length - 1].role,
                            reihenfolge: context.length,
                            inhalt: context[context.length - 1].content,
                            zeitstempel: new Date().toISOString(),
                            konversation_id: keyInfos.conversation
                        })

                        await updateTimestampInConversation({
                            zeitpunkt_letzte_nachricht: new Date().toISOString(),
                            id: keyInfos.conversation,
                        })

                        return res.status(200).send({
                            newestMessage: keyInfos.newestMessage,
                            PlaceList: [],
                            conversationId: keyInfos.conversation,
                            context
                        });
                    }
                    context.push(reply.message);

                    await insertMessage({
                        typ: context[context.length - 1].role,
                        reihenfolge: context.length ,
                        inhalt: context[context.length - 1].content || 'Speichere Daten',
                        zeitstempel: new Date().toISOString(),
                        konversation_id: keyInfos.conversation
                    })

                    context.push({
                        role: 'tool',
                        tool_call_id: toolCall.id,
                        content: "Daten wurden gespeichert"
                    });

                    await insertMessage({
                        typ: context[context.length - 1].role,
                        reihenfolge: context.length,
                        inhalt: context[context.length - 1].content,
                        zeitstempel: new Date().toISOString(),
                        konversation_id: keyInfos.conversation
                    })

                    await updateTimestampInConversation({
                        zeitpunkt_letzte_nachricht: new Date().toISOString(),
                        id: keyInfos.conversation,
                    })
                    console.log("Inserted Tool Message")

                    const generateNewReply = await openai.chat.completions.create({
                        model: 'gpt-4.1-mini',
                        messages: context,
                        tools: gatherKeyInformation,
                        tool_choice: "auto"
                    });
                    const generateNewReplyText = generateNewReply.choices[0].message.content;
                    context.push({role: 'assistant', content: generateNewReplyText});

                    keyInfos.newestMessage = generateNewReplyText;

                    await insertMessage({
                        typ: context[context.length - 1].role,
                        reihenfolge: context.length,
                        inhalt: context[context.length - 1].content,
                        zeitstempel: new Date().toISOString(),
                        tokenanzahl: generateNewReply.usage.total_tokens,
                        tokendollar: (await calcTokenUsage(generateNewReply)).costInUSD,
                        konversation_id: keyInfos.conversation
                    })




                    await updateTimestampInConversation({
                        zeitpunkt_letzte_nachricht: new Date().toISOString(),
                        id: keyInfos.conversation,
                    })

                    console.log("Inserted Bot Message")

                    await updateConversation({
                        id: keyInfos.conversation,
                        fachrichtung: args.fachrichtung,
                        postleitzahl: args.postleitzahl,
                        suchradius_km: args.suchradius_km,
                        zeitpunkt_letzte_nachricht: new Date().toISOString()
                    })

                    await Promise.all(keyInfos.PlaceList.map((place) => {
                        return insertSearchResult({
                            name: place.name,
                            formatierte_adresse: place.formatted_address,
                            formatierte_telefonnummer: place.formatted_phone_number,
                            konversation_id: keyInfos.conversation
                        }).then(() => {
                            console.log('Inserted Place');
                        });
                    }));



                    return res.status(200).send({
                        newestMessage: keyInfos.newestMessage,
                        PlaceList: keyInfos.PlaceList,
                        conversationId: keyInfos.conversation,
                        context: context,
                    });
                }
            }
        }

        if (reply.message.content?.includes("[functions.speichere_nutzerdaten]")) {
            const match = reply.message.content.match(/\[functions\.speichere_nutzerdaten]\((.*?)\)/);

            if (match) {
                const jsonString = match[1];
                const parsed = JSON.parse(jsonString);

                keyInfos.PlaceList = [await createDoctorList(parsed)];
            }

            return res.status(200).send({
                newestMessage: keyInfos.newestMessage,
                PlaceList: keyInfos.PlaceList,
                conversationId: keyInfos.conversation,
                context: context,
            });
        }


        const replyText = reply.message.content;

        context.push({ role: 'assistant', content: replyText });

        await insertMessage({
            typ: context[context.length - 1].role,
            reihenfolge: context.length,
            inhalt: context[context.length - 1].content,
            zeitstempel: new Date().toISOString(),
            tokenanzahl: response.usage.total_tokens,
            tokendollar: (await calcTokenUsage(response)).costInUSD,
            konversation_id: keyInfos.conversation
        })



        keyInfos.newestMessage = [replyText];
        res.status(200).send({
            newestMessage: keyInfos.newestMessage,
            PlaceList: keyInfos.PlaceList,
            conversationId: keyInfos.conversation,
            context: context,
        });

    } catch (error) {
        console.error("Fehler beim Verarbeiten der Nachricht");
        console.error("Fehlermeldung:", error.message);
        console.error("Stacktrace:", error.stack);
        res.status(500).send({ error: error.message });
    }
});

// -----------------------------------------------------------------------------------------------

async function calcTokenUsage(response) {
    const prompt_tokens = response.usage.prompt_tokens;
    const completion_tokens = response.usage.completion_tokens;
    const price1mPromptTokens = 0.15;
    const price1mCompletionTokens = 0.6;

    const total_tokens = prompt_tokens + completion_tokens;

    const costPromptTokens = (prompt_tokens / 1000000) * price1mPromptTokens;
    const costCompletionTokens = (completion_tokens / 1000000) * price1mCompletionTokens;
    const totalTokenCost = costPromptTokens + costCompletionTokens;
    console.log('Cost :' + totalTokenCost);

    return {
        totalTokens: total_tokens,
        costInUSD: totalTokenCost,
    };
}

async function getLatLngByZip(postleitzahl) {
    const response = await axios.get(`https://maps.googleapis.com/maps/api/geocode/json?components=postal_code:${postleitzahl}|country:DE&key=${GOOGLE_MAPS_API_KEY}`);
    return response.data.results[0].geometry.location;
}


async function getNearbyPlaces({ fachrichtung, location, radius, limit = 10 }) {
    const response = await axios.get(`https://maps.googleapis.com/maps/api/place/nearbysearch/json`, {
        params: {
            location: `${location.lat},${location.lng}`,
            radius: radius,
            type: 'doctor',
            keyword: fachrichtung,
            key: GOOGLE_MAPS_API_KEY
        }
    });
    const results = response.data.results;
    return results.slice(0, limit);
}

async function getPlaceDetails(place_id) {
    const response = await axios.get(`https://maps.googleapis.com/maps/api/place/details/json`, {
        params: {
            place_id,
            fields: 'name,formatted_address,formatted_phone_number,rating,place_id',
            key: GOOGLE_MAPS_API_KEY
        }
    });
    return response.data.result;
}

app.listen(port, '0.0.0.0', () => {
    console.log(`Backend läuft auf Port ${port} (intern erreichbar unter http://backend:${port})`);
});