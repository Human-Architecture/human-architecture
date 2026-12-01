# DEEP REST · Freigabe für Direktbuchung

Stand: 1. Dezember 2026  
Dieses Dokument ist eine technische und operative Checkliste. Es ist keine Rechtsberatung und keine Freigabe durch eine Rechtsanwältin oder einen Rechtsanwalt.

## Was technisch umgesetzt ist

- Die Buchung verlangt nur Name, E-Mail und Ticketwahl; es werden keine Gesundheits- oder sonstigen sensiblen Angaben abgefragt.
- Ein Einzelplatz kostet 28,00 EUR; zwei Plätze kosten 50,00 EUR.
- Vor dem Button werden Leistung, Termin, Zeit, Ort, Preis, Ticketumfang und PayPal als Zahlungsmethode gezeigt.
- Der Button lautet „Zahlungspflichtig bestellen“.
- Ein Platz wird für maximal 20 Minuten für einen gestarteten Checkout reserviert.
- Die Kapazität von 18 wird bei Reservierung und bei Zahlungsbestätigung erneut atomar geprüft.
- Eine Bestätigung entsteht erst nach PayPal-Zahlungsprüfung; anschließend wird eine E-Mail-Bestätigung versendet.
- Der PayPal-Webhook verarbeitet auch Fälle, in denen eine Person nach der Zahlung nicht zur Website zurückkehrt.

## Vor der Aktivierung zwingend bestätigen

1. Der tatsächliche Veranstalter, die Rechnungs-/Umsatzsteuerbehandlung, Termin, Uhrzeit, Venue, Kapazität und Kontaktweg sind durch die verantwortliche Person bestätigt.
2. Die anwaltlich geprüften Regelungen für Teilnahme, Absage/Verlegung, Umbuchung, Erstattung und das im Einzelfall anwendbare Widerrufsrecht sind final und öffentlich verlinkt.
3. Die Datenschutzerklärung deckt Datenbank, PayPal und E-Mail-Versand für diesen Checkout ab.
4. In Vercel sind eine produktive Datenbank, PayPal-Live-Zugang, PayPal-Webhook und Resend korrekt verbunden.
5. Ein Testkauf mit Einzelplatz und zwei Plätzen wurde vollständig dokumentiert: Platzreservierung, Zahlung, Rückkehr, Webhook, Bestätigung, Kapazitätsgrenze, Stornierung/Widerruf und Supportfall.
6. Erst dann darf die technische Freigabe gesetzt werden:

```text
LEGAL_PAYMENT_RELEASED=true
LEGAL_RELEASE_EVENTS=true
DEEP_REST_BOOKING_ENABLED=true
```

## Nicht durch Code ersetzbar

Die Freigabe muss vor allem die korrekten tatsächlichen Angaben, die vertragliche Rolle, steuerliche Darstellung, das Event-/Sicherheitskonzept und die verbindlichen Rechtsinformationen betreffen. Diese Punkte können nicht allein technisch entschieden werden.
