# Zahlungsfreigaben und Schutzschalter — 1. Dezember 2026

## Purpose

This is an operational safety record, not legal advice and not a legal approval. Until a German lawyer and the named business owner approve the relevant package, the corresponding public route must remain technically blocked. A prepared checkout is not a release.

## Safeguards implemented

| Area | Public behaviour now | Technical safeguard | Required release evidence before reactivation |
| --- | --- | --- | --- |
| Codex written offers | direct checkout technically prepared, default off | `/codex/book/` shows the direct checkout; payment code requires the global hold plus `LEGAL_RELEASE_CODEX=true` and `CODEX_BOOKING_ENABLED=true` | approved Codex terms, privacy/intake flow, checkout test and release decision |
| DEEP REST tickets | direct checkout technically prepared, default off | event-specific release flags, 20-minute seat hold, verified PayPal capture, capacity lock and confirmation email | approved event/ticket package, final event data, purchase and withdrawal test |
| BODY LANGUAGE | enquiry first | booking URLs redirect to enquiry; payment API rejects requests unless the global hold and `LEGAL_RELEASE_BODYWORK=true` are set | approved bodywork/workshop consent, consumer route and data handling test |
| Astrology course | no public registration/payment processing | endpoint rejects submissions unless the global hold and `LEGAL_RELEASE_ASTROLOGY=true` are set; hard-coded payment fallback removed | approved course/digital-content review, data-minimised intake and test purchase |
| Vouchers | enquiry first | voucher payment map is empty; the interface falls back to the voucher enquiry | approved voucher terms, redemption rules and payment route |
| Session deposits | enquiry first | public deposit buttons replaced by appointment-framework enquiries | approved bodywork/session route and test purchase |

## Release controls

1. The lawyer signs the relevant row in `LEGAL-RELEASE-DECISION.md`.
2. The business owner verifies the offer facts, VAT treatment, dates and cancellation rules in `OWNER-VERIFICATION-LOG.md`.
3. The technical owner runs and records the route-specific test purchase.
4. Only then may the technical owner enable `LEGAL_PAYMENT_RELEASED=true` and the relevant product-level flag documented in `RELEASE-CONFIGURATION.md`, deploy, and retain the evidence.

## Do not treat these safeguards as a contract

These changes deliberately avoid publishing a substitute legal text. They do not validate any existing draft, cancellation policy, tax treatment, consent text, processor agreement or external payment configuration.
