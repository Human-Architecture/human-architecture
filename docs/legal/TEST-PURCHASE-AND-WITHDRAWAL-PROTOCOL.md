# Testprotokoll: Kauf, Bestätigung, Widerruf und Datenverarbeitung

**Status:** Für die reale Abnahme. Nicht als erledigt markieren, bevor pro Angebotsweg ein Test mit echten Produktions- oder freigegebenen Testkonten dokumentiert ist.

| Angebotsart | Test-URL | Tester:in | Datum / Uhrzeit | Ergebnis | Evidenz-Link / Ablage |
| --- | --- | --- | --- | --- | --- |
| Event / Ticket | | | | | |
| Körperarbeit / Workshop | | | | | |
| Codex / digitale Ausarbeitung | | | | | |
| Mentoring | | | | | |
| B2B-Angebot | | | | | |
| Gutschein | | | | | |

## Pflichtschritte

1. Angebot vor Bestellung prüfen: Leistung, Termin bzw. Lieferzeit, Ort/Online-Form, Gesamtpreis, Steuerhinweis, Zahlungsarten und Ansprechpartner.
2. Bestellschritt prüfen: korrigierbare Eingaben, verbindliche Button-Beschriftung, alle freigegebenen Bedingungen und Widerrufsinformationen.
3. Zahlung mit Testkarte/Testkonto durchführen oder bei Anfragewegen bestätigen, dass noch kein Vertrag/keine Zahlung ausgelöst wird.
4. Bestätigungs-E-Mail prüfen: Inhalt, Zeitstempel, Vertragsversion, Preis, Leistung, Widerrufs-/Stornowege und Kontakt.
5. Widerruf auslösen: Online-Formular, E-Mail-Bestätigung, verschlüsselter Empfangsnachweis, Empfang beim Team und zeitnahe Bearbeitung protokollieren.
6. Datenverarbeitung prüfen: Daten in Vercel, Resend, Zahlungsanbieter und Datenbank; berechtigten Zugriff und Lösch-/Auskunftstest festhalten.
7. Nur bei bestandenem Test die Freigabeentscheidung in `LEGAL-RELEASE-DECISION.md` unterschreiben.

## Widerrufs-Nachweis

Für jede Testübermittlung dokumentieren: Receipt-ID, UTC-Eingangszeit, Hash-/Protokollnachweis aus `withdrawal_receipts`, Provider-IDs der Team- und Bestätigungs-E-Mail sowie Ergebnis des Löschtests nach der freigegebenen Frist.

Die konkrete Aufbewahrungsfrist und Zugriffsberechtigung muss die Rechtsberatung mit der Datenschutzverantwortung festlegen.
