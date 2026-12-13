# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Salaried employees in Indian offices (IT services, startups, back-office and corporate teams) whose manager routinely asks for "just one small thing" after hours, weekend work, late calls with onsite clients, and unpaid overtime. They open the app in the moment a request lands, usually on a phone, and need a reply they can actually send.

## Product Purpose
A playful excuse generator that hands you a believable, sendable reason to decline extra work or explain being late, tuned to how desperate you are. Success is a message the user is willing to copy into a real chat with their manager, plus the fun of tracking which excuses worked.

## Positioning
Excuses are genuine to the Indian office context (traffic, society water tanker, family functions, power cuts, bank KYC, landlord visits, bad Wi-Fi on the ACT/Jio line) rather than generic Western jokes. Higher desperation becomes more dramatic but stays sendable-sounding.

## Operating Context
Requests arrive over WhatsApp or Teams, often late evening or Saturday. Users reply from a phone, sometimes on a commute. The manager has a recognizable personality: micromanager, chill, or passive-aggressive.

## Capabilities and Constraints
- Desperation scale 1–10: 1–3 believable, 4–7 needs some selling, 8–10 absurd.
- Animated dice roll generates an excuse; no back-to-back repeats.
- Reactive boss with three personalities: micromanager, chill, passive-aggressive.
- Copy to clipboard with a fallback and honest blocked feedback.
- Tracker in localStorage (key `excuse-prototype`, migrating legacy `excuse-log` / `excuse-state`): uses per excuse and won/lost outcomes that can be corrected.
- XP, ranks, achievements, boss trust that drops with each logged excuse, getting fired at zero trust, and a recovery action.
- Single static `index.html`, no dependencies; `npm start` serves it locally and `npm test` runs behavior tests.

## Brand Commitments
Name: "Late Again? Blame the Universe." Voice: playful, office-insider humour, never mean to the user.

## Evidence on Hand
No real user data, testimonials or photography. Names and numbers in the UI are illustrative.

## Product Principles
- The excuse must be something a real person could send.
- Fun comes from recognition of the office ritual, not from decoration.
