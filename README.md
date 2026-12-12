# Late Again? Blame the Universe.

A playful, local-only excuse generator set in an Indian office at 6:30 PM,
when the manager pings for "just 10 mins" of overtime. Pull the desperation
lever from 1–10, hit PUNCH, and the reason for not staying back prints onto
your Attendance & Overtime Card. Pick who's asking: Rajesh (micromanager),
Vikram (chill) or Meenakshi (passive-aggressive).

## Live preview

Requires Node.js 18 or newer; no dependencies or install step.

```sh
npm start
```

Open http://127.0.0.1:5173. Set `PORT` to use another port, or use `PORT=0 npm start`
to choose an available port (printed in the server output). The server binds
only to your computer and reads the latest `index.html` on every refresh.

## How it works

- Levels 1–3 are genuine, 4–7 need selling, 8 is full drama and 9–10 are
  unhinged. Every excuse is stamped with its grade.
- Copy the reply or file it in the register. In the Register tab, mark its
  latest outcome as Worked or Caught; outcomes can be corrected.
- Filing earns 10, 25, or 50 points and reduces manager trust by 8, 18, or 35.
  At zero trust you are relieved; Request rejoining for one more chance.
- Climb designations from E1 Fresher to M2 "AVP, Strategic Absence" and
  collect seven appraisal stamps in the Service record tab.
- The register, points, trust, and stamps persist in this browser.
  Existing `excuse-log` and `excuse-state` data are restored and migrated
  to one atomic `excuse-prototype` record on the first saved action.
  Clearing the register leaves your designation and stamps intact.

No backend, external assets, analytics, or public deployment. Browser data
is specific to the preview URL and port. Storage and clipboard failures
show explicit recovery instructions. Reduced-motion settings are respected.

## Checks

```sh
npm test
```
