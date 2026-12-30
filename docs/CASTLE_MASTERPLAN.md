# The World Within — masterplan
Status: proposed implementation specification, December 31 2026. PR #101 is a draft; do not merge until release gates pass.

## Product contract
Classic homepage remains default. /castle/ is an optional bilingual experience, not a replacement. DE/EN independent of experience. Shared canonical offers, prices, bookings, payments and legal pages. No new checkout or client database. Clarity creates capacity. There is a door for every human. Fictional metaphor, not diagnosis; distinguish scientific education from symbolic traditions. No forced quiz, scoring, account, autoplay, or personal data collection.

## World
Great Gates: orientation; Grand Library: human functioning; Hall of Mirrors: perception and identity; Keymaker's Atelier: Codex; Private Chambers: Mihira Ceremonia; Sanctuary: body and rest; Observatory: symbolic cycles and meaning; Chronicles: Mihira Graphia; Courtyard: comics and shared learning; Return: everyday application. Mel is Architect and Keeper of Questions; visitor is Explorer. Keys are questions, knowledge, practices or resources, not guaranteed solutions. Visitor owns decisions.
Entrances: Curious, Explorer, Founder, Parent, Lover, Athlete, Exhausted, Becoming, Undecided. Each is a temporary interest, not a type. Each room: arrival, recognition, discovery, useful key, optional next step, return. Free exploration, paid services clearly marked.

## Implementation order and acceptance
1. Audit existing PR, main, navigation, language behavior, route availability, canonical offer links, package scripts and CI. Resolve conflicts without overwriting unrelated changes.
2. Build isolated castle shell, responsive header with classic return and language controls; homepage opt-in link; preserve current default. Preserve language in links and browser history. Direct URLs and keyboard access. No global CSS leakage.
3. Move room and entrance content into bilingual structured data; render semantic links/buttons; support deep links and browser back. No sensitive answers stored. Optional non-sensitive local preferences only after review.
4. Create original art: gate, map, lock, key, keyring, library, mirrors, atelier, chambers, sanctuary, observatory, chronicles, courtyard. Midnight ocean #142332, ivory #F5F0E7, gold #C4A574, oxblood #652B39. No embedded text. Responsive WebP/AVIF, mobile crops, alt text where meaningful, lazy load below fold. Reduced motion; sound off by default.
5. Launch initial content: gates, library, atelier, private chambers, sanctuary and return; remaining rooms only when useful content exists. Every room includes DE/EN copy, one useful reflection, clear next step and classic return. No dead ends.
6. Connect Codex and mentorship to verified existing service routes and booking flows. Preserve language, show price and terms on canonical offer pages. No new payment code. Verify all existing links and legal footer.
7. Test desktop/mobile, DE/EN, keyboard/focus, screen reader semantics, contrast, reduced motion, back/forward, direct links, no-JS fallback, asset sizes, no console errors, privacy and existing classic booking regressions. Run repository CI and preview. Target WCAG 2.2 AA; do not claim compliance without audit.
8. Review preview with Mel; merge only after approval and passing checks. Verify production, retain rollback commit. Keep prototype noindex until content and SEO review.
9. Expand comics, rooms and optional journal after launch; avoid collecting private reflections. Review aggregate entrance clicks, offer clicks, qualified enquiries and sales only through approved privacy-respecting analytics.

## January priorities
Week 1: positioning and two offers, audit and shell. Week 2: booking/CRM/financial tracking remain shared, art and initial rooms. Week 3: warm lead reconnection, comics, preview testing. Week 4: release if ready, review sales and feedback. Sales continue throughout; castle does not block revenue. No additional product launches.

## Definition of done
Classic site unchanged except opt-in navigation; castle bilingual, accessible, usable on mobile, original artwork optimized, meaningful rooms and keys, verified offer routes, legal access, no diagnostic claims, tests passing, owner preview approval, production verification and rollback plan.
