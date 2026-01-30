# Doctomo

## Inhaltsverzeichnis

- [Beschreibung](#beschreibung)
- [Organisatorischer Aufbau](#organisatorischer-aufbau)
    - [Sprints](#-sprints)
    - [Dailys](#-dailys)
- [Commit- und Branching-Regeln](#-commit--und-branching-regeln)
    - [Commits](#commits)
    - [Branches](#branches)
    - [Allgemeine Regeln](#-allgemeine-regeln)
- [Projekt lokal aufsetzen](#-projekt-lokal-aufsetzen)
- [Deployment](#-deployment)
- [Datenbank](#-datenbank)

---

## Beschreibung

**Doctomo** ist ein Projekt, das Patient*innen basierend auf ihren Symptomen und Standort ermöglicht, passende Ärzt*innen in der Nähe zu finden.

---

## Organisatorischer Aufbau

### 🏃 Sprints

Alle zwei Wochen findet ein Sprint-Meeting statt. Folgende Punkte werden dabei besprochen:

- Aktueller Stand im Vergleich zum letzten Sprint
- Überprüfung der Dokumentation aus dem letzten Sprint
- Zielsetzung für den nächsten Sprint
- Formulierung neuer Tickets
- Wechsel der Sprint-Leitung (in jedem Sprint wird eine neue Person bestimmt)

### 📅 Dailys

Tägliches Daily-Meeting mit folgenden Themen:

- Was habe ich gestern gemacht?
- Was steht heute an?
- Welche Herausforderungen gibt es aktuell?

---

## 🔀 Commit- und Branching-Regeln

### Commits

- **Format:**  
  `Gitmoji + Commit-Beschreibung`

- **Beispiel:**  
  `🐛 fixed bug in for loop`

### Branches

- **Format:**  
  `#Ticketnummer-kurze-beschreibung`

- **Beispiel:**  
  `#1234-erstelle-eine-for-loop`

### ✏️ Allgemeine Regeln

- Keine Umlaute im Code oder in Branch-Namen:
    - ä → ae
    - ö → oe
    - ü → ue

---

## 💚 Projekt lokal aufsetzen

> ⚠️ Warnung:  
> Alle Befehle wo es keine Zusatzinfos gibt werden im Projekt Root ausgeführt

1. Repository klonen:
   ```bash
   git clone url

2. Projekt in einer IDE öffnen

3. Abhängigkeiten installieren:
   ```bash
   npm install
   ```
   
4. Anwendung lokal starten:
   ```bash
   docker compose up
   ```

5. Zugriff auf die Anwendung:
    - **Frontend:** http://localhost:80
    - **Backend:** http://localhost:5000

---

## 🚀 Deployment

1. Build erstellen:  
   Im Ordner `.devOps` folgenden Befehl ausführen:
   ```bash
   docker compose up
   ```

2. Deployment durchführen:  
   Über Azure Pipelines in DevOps.

---

## 🗄️ Datenbank

- **Typ:** PostgreSQL
- **Version:** postgres:16.2
- **URL lokal:** http://localhost:5432
- **Passwort lokal:** Im onePassword

3. NGINX einloggen:
- User: `romeis`
- Password: `123456`




