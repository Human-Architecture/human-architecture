# Technische Freigabesperre für zahlungspflichtige Angebote

Stand: 1. Dezember 2026  
Dies ist eine technische Kontrollbeschreibung, keine Rechtsberatung und keine Freigabe zur Veröffentlichung.

## Grundsatz

Eine allgemeine Umgebungsvariable darf **nie** genügen, um mehrere zahlungspflichtige Angebote freizuschalten. Jede Angebotsart bleibt gesperrt, bis ihre eigene Rechtsfreigabe, ihr tatsächlicher Datenfluss und ihr Testkauf dokumentiert sind.

| Angebotsart | Öffentlicher Zustand | Erforderliche technische Schalter | Zusätzlich zwingend vor Aktivierung |
| --- | --- | --- | --- |
| Codex / digitale schriftliche Arbeit | Direkter Checkout technisch vorbereitet, standardmäßig gesperrt | `LEGAL_PAYMENT_RELEASED=true`, `LEGAL_RELEASE_CODEX=true`, `CODEX_BOOKING_ENABLED=true` | Signierte Codex-Freigabe, getesteter PayPal-Checkout, verschlüsselter Intake nach Zahlung, E-Mail-Bestätigung, Widerruf/Leistungsbeginn geprüft |
| Bodywork / BODY LANGUAGE | Anfrage | `LEGAL_PAYMENT_RELEASED=true`, `LEGAL_RELEASE_BODYWORK=true` | Signierte Bodywork-/Workshop-Freigabe, gesicherte Verarbeitung besonderer Daten, Einwilligung, Testkauf und Bestätigung |
| Astrologie-Kurs | keine öffentliche Registrierung | `LEGAL_PAYMENT_RELEASED=true`, `LEGAL_RELEASE_ASTROLOGY=true` | Signierte Kurs-/Digitalfreigabe, Datenminimierung für Geburtsdaten, Testkauf, Widerruf/Streaming- und Inhaltszugang geprüft |
| Events / Tickets | Technisch vorbereitet, standardmäßig gesperrt | `LEGAL_PAYMENT_RELEASED=true`, `LEGAL_RELEASE_EVENTS=true`, `DEEP_REST_BOOKING_ENABLED=true` | Signierte Event-Freigabe, geprüfte Veranstaltungsinformationen, PayPal-Webhook, Datenbank, E-Mail-Bestätigung und dokumentierter Testkauf |
| Mentoring / Sessions | Anfrage | Kein aktiver öffentlicher Zahlungsschalter | Signierte Angebotsfreigabe und geprüfter Vertragsweg |
| B2B / Kooperationen | Anfrage | Kein öffentlicher Zahlungsschalter | Unterzeichneter B2B-Vertrag und Datenverarbeitungsprüfung |
| Gutscheine | Anfrage | Kein aktiver öffentlicher Zahlungsschalter | Signierte Gutscheinbedingungen, Laufzeit-/Einlösungslogik und geprüfter Bestellweg |

## Reihenfolge der Freigabe

1. Rechtsberatung und geschäftliche Verantwortliche unterzeichnen die konkrete Angebotsversion in `LEGAL-RELEASE-DECISION.md`.
2. Der technische Verantwortliche bestätigt den dokumentierten Testkauf in `TEST-PURCHASE-AND-WITHDRAWAL-PROTOCOL.md`.
3. Erst dann werden **nur** die zum Angebot gehörenden Schalter gesetzt und die Änderung erneut getestet.
4. Bei Änderung von Preis, Steuer, Laufzeit, Datenfluss, Widerruf oder Zahlungsanbieter werden die Schalter wieder entfernt, bis eine neue Freigabe vorliegt.

## Schutz besonderer Daten

Gesundheits-, Geburts- und vergleichbar sensible Angaben gehören nicht in allgemeine Team- oder Support-E-Mails. Vor einer späteren Reaktivierung muss die Rechtsberatung die Speicherform, Zugriffskontrolle, Verschlüsselung, Löschfrist und das Bearbeitungsverfahren für Betroffenenanfragen bestätigen. Bis dahin bleibt BODY LANGUAGE öffentlich im Anfrage-Modus.
