# Late Again? Blame the Universe.

It's 6:30 PM in a Pune office. Your laptop bag is packed. Then Teams pings:
*"Before you log off, can you update the tracker, send the EOD status and join
the 9 PM call with the UK team? Just 10 mins."*

This is a playful, local-only excuse generator for exactly that moment. Pull
the desperation lever, hit **PUNCH**, and a reason for not staying back is
printed onto your **Attendance & Overtime Card**, graded with an HR stamp.

## Features

- **Desperation lever (1–10).** Levels 1–3 are *Genuine* (water tanker,
  passport police verification, PG landlord). 4–7 *Need selling*, 8 is
  *Full drama*, and 9–10 are *Unhinged* (a baraat blocking the road, India
  needing 12 off the last over).
- **Who's asking?** Three managers with their own pings and reactions:
  - Rajesh Iyer, micromanager, on Teams
  - Vikram Bhatia, chill, on WhatsApp
  - Meenakshi Rao, passive-aggressive, on Teams
- **Copy reply** puts the excuse on your clipboard, ready to paste.
- **Muster register:**
  - File each excuse you use; the punch holes count repeat uses.
  - Mark the latest outcome as *Worked* or *Caught*; you can correct it later.
- **Manager's trust.**
  - Each excuse you file costs 8, 18 or 35% trust, depending on how wild it is.
  - At zero you're *relieved*, and you can *Request rejoining* for one more chance.
- **Designations.** Points take you from E1 Fresher to M2 "AVP, Strategic
  Absence".
- **Appraisal stamps.** Seven achievements, such as *Same Tanker Again* and
  *Boomerang Hire*.

Everything is stored in your browser's `localStorage`. There's no backend, no
analytics and nothing external to download.

## Design

The whole app is styled as the punch-clock card you'd feed into the machine by
the office door.

| | |
|---|---|
| Layout | Split pane: dark time clock (left) and attendance card (right). On mobile, the lever and PUNCH button sit in a dock pinned to the bottom. |
| Navigation | Folder tabs on the card: Today, Register, Service record (arrow-key accessible) |
| Type | Condensed uppercase sans for headings, system sans for body, mono for times and numbers |
| Colour | Pale green card stock, navy ink, one violet stamp-ink accent |
| Shape | Square corners, printed 1px rules, double-bordered stamps |
| Motion | Mechanical: stepped die tumble, line-by-line print, stamp thud. All animation is off when reduced motion is on |

## Run it locally

Requires Node.js 18 or newer. There are no dependencies to install.

```sh
npm start
```

Open http://127.0.0.1:5173.
- Set `PORT` to use a different port.
- Run `PORT=0 npm start` to pick a free port automatically; the server prints which one it chose.

The server binds only to your machine and serves the latest `index.html` on
every refresh. You can also open `index.html` directly in a browser.

## Tests

```sh
npm test
```

The tests use Node's built-in test runner with a mocked DOM. They cover:
- excuse tiers
- manager reactions
- storage migration and failures
- clipboard fallback
- rendering of untrusted register content

## Project structure

```
index.html              The entire app: styles, markup and script
server.mjs              Tiny static preview server (no dependencies)
test/prototype.test.mjs Behaviour tests
PRODUCT.md              Product notes: audience, voice and scope
```

## Notes

- Older `excuse-log` / `excuse-state` data migrates to a single
  `excuse-prototype` record on first save.
- Clearing the register keeps your designation and stamps.
- Browser data is tied to the preview URL and port.
- If saving or copying fails, the app tells you how to fix it.
