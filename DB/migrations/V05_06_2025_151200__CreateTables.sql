CREATE SCHEMA IF NOT EXISTS doctomo;

CREATE TABLE doctomo.konversation
(
    id            SERIAL PRIMARY KEY,
    startzeit     timestamptz  NOT NULL,
    fachrichtung  TEXT       NULL,
    postleitzahl  VARCHAR(5) NULL,
    suchradius_km INTEGER    NULL
);

CREATE TABLE doctomo.nachricht
(
    id              SERIAL PRIMARY KEY,
    typ             TEXT                     NOT NULL,
    reihenfolge     integer NOT NULL,
    inhalt          TEXT                     NOT NULL,
    zeitstempel     timestamptz NOT NULL,
    tokenAnzahl INTEGER NULL,
    tokenDollar FLOAT NULL,
    konversation_id INTEGER                  NOT NULL REFERENCES doctomo.konversation (id)
);

CREATE TABLE doctomo.suchergebnis
(
    id                        SERIAL PRIMARY KEY,
    name                      TEXT    NOT NULL,
    formatierte_adresse       TEXT    NOT NULL,
    formatierte_telefonnummer TEXT,
    konversation_id           INTEGER NOT NULL REFERENCES doctomo.konversation (id)
);