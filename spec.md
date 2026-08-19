# Personal site — build spec

Build a personal website. One page. Static. Deployed on GitHub Pages.

## Constraints

- **One file**: `index.html`, with CSS and JS inline. No build step, no framework, no npm, no bundler.
  (Plus a one-line `CNAME` file for the custom domain — see Deploy.)
- No dependencies. Fonts via Google Fonts `<link>` only.
- Must work with JS disabled except the theme toggle.
- Responsive to 360px. Visible keyboard focus. `prefers-reduced-motion` respected.

## Who this is

Ahmad Rizki Daffaa — Computer Science, Universitas Indonesia (2025–2029).
CTF player. Attack & Defense, network and system security. Problem setter, not just a solver.

The page has one job: someone who knows my name and nothing else — a teammate, someone from a
CTF, a recruiter given a referral — searches it, lands here, and comes away with a sense of who
I am. Not a résumé. A person who happens to do CTF.

Tone: plain, first person, no corporate voice. Write like I'd introduce myself to someone at a
competition, not like a LinkedIn summary.

## Content

Sections in this order. Section headers are quiet; content carries the page.

**Hero**
Name, large. Then two or three sentences in my own voice: what I'm into, what I'm doing right
now, why CTF. Specific over impressive — "I play attack & defense CTF and write challenges for
COMPFEST" beats "passionate cybersecurity enthusiast." Email, GitHub, LinkedIn as inline links.
No hero image, no scroll-down arrow, no "Hi, I'm."

**Findability** (not a section — head tags)
The whole point is that searching my name lands here, so:
- `<title>Ahmad Rizki Daffaa</title>` — name first, no "| Portfolio" suffix.
- `<meta name="description">` — one sentence, the same voice as the hero.
- Open Graph tags (`og:title`, `og:description`, `og:image`) so the link previews properly when
  someone drops it in a Discord or WhatsApp group. That's how people actually share this.
- One `og:image` — a simple 1200×630 card with name and one line is fine.

**CTF**
- Problem setter — COMPFEST CTF (categories: TBD, leave a clear placeholder)
- 1st place — POLRI CTF 2026, E-Sport Kapolri Cup × SiberLab.id
- Finalist — Wreck-IT 7.0, Politeknik Siber dan Sandi Negara
- Finalist — FindIT! 2026, KMTETI UGM
- Frontend — COMPFEST CTF platform
- Member — NetSOS SIG, RISTEK Fasilkom UI

**Projects**
- S4DFarm fork — multi-target A&D exploit farm. Upstream (C4T-BuT-S4D/S4DFarm) targets one
  service; reworked to run exploits across N enemy services. Link to repo.
- Leave the markup so a second and third project drop in without restructuring.

**Teaching**
Undergraduate Teaching Assistant — Programming Foundation 1 (DDP1), Fasilkom UI. Python.

**Earlier**
One line, small, muted, no list markup:
`Before university: OSN-P Mathematics (6th, South Sumatra) · ALSA English Competition (1st 2023, 3rd 2022) · KIHAJAR STEM top 10`

**Listening**
A Spotify embed, compact variant (152px height), not the 380px one. Nothing above it but a small
label. This is a footnote, not a feature — it sits near the footer.

Pick a random track on each page load, from a hardcoded array of track IDs:

```js
const tracks = ["TRACK_ID_1", "TRACK_ID_2", "TRACK_ID_3"]; // replace with real IDs
iframe.src = "https://open.spotify.com/embed/track/" + tracks[Math.random() * tracks.length | 0];
```

Leave the array with clear placeholder IDs and a comment on where to get them (Spotify → Share →
Copy Song Link → the ID is the path segment after `/track/`). Set the iframe `src` in the same
inline script; give it a `loading="lazy"` and a static fallback `src` in the markup so it still
renders with JS off.

Do **not** build a real player. No Spotify Web API, no OAuth, no Web Playback SDK, no backend.
The SDK authenticates the *visitor*, not the site owner — so a hand-rolled player would work for
one person and error for everyone else. The embed handles auth by itself: Premium visitors get
full playback, everyone else gets a 30-second preview, and neither case needs code from us.

**Footer**
Email, GitHub, LinkedIn. Nothing else.

## Design

Clean and modern. Blue, white, black. Precision minimal — the restraint has to look deliberate,
so spacing and type need to be exact.

Tokens (adjust hexes if you can justify it, keep the structure):

```
--bg        light #FFFFFF   dark #0B0F14
--surface   light #F4F6F9   dark #121820
--text      light #0B0F14   dark #E6EAF0
--muted     light #5A6672   dark #8A94A3
--accent    light #1D4ED8   dark #60A5FA
--line      light #E3E8EF   dark #1E2733
```

Use CSS `light-dark()` with `color-scheme: light dark` so the palette is one declaration per token.

Type: a characterful sans for the name and section headers, a quiet sans for body, and a
monospace for anything CTF — placements, competition names, repo names. Don't use Inter for
everything. Set a real scale; the name should be genuinely large.

**Signature element**: the monospace treatment on the CTF section is the one distinctive move —
it should read as terminal-adjacent without becoming a fake terminal window. No ASCII art, no
blinking cursor, no green-on-black, no typewriter animation, no matrix rain. Everything outside
that section stays quiet.

Layout: single column, max ~680px, generous vertical rhythm. Sections separated by whitespace
and a hairline `--line` rule, not cards or boxes.

Motion: fade-in on load at most. No scroll-triggered reveals.

## Theme toggle

Default to `prefers-color-scheme`. A small toggle in the top corner writes `light` or `dark` to
`localStorage` and sets `color-scheme` on `<html>`. Roughly ten lines of JS — if it grows past
that, the approach is wrong. Set the stored value in a blocking inline script in `<head>` so
there's no flash on load.

## Deploy

GitHub Pages, repo `demtcsre.github.io`, served from `main`. Custom domain is a free `.dev` from
the GitHub Student Developer Pack (Name.com offer).

- Add a `CNAME` file at repo root containing only the bare domain, e.g. `ahmadrizki.dev`.
- DNS: `CNAME` record `www` → `demtcsre.github.io`, plus GitHub's four apex `A` records if the
  bare domain should resolve too.
- Settings → Pages → set the custom domain, then tick **Enforce HTTPS**.
- `.dev` is HSTS-preloaded, so HTTPS is mandatory, not optional. GitHub Pages provisions the
  certificate automatically — no config needed, but the site is broken over plain HTTP by design.

Free for the first year, then renews at the registrar's normal `.dev` rate.

## Do not build

No router, no SPA, no CMS, no blog engine, no analytics, no cookie banner, no contact form
(the email link is the contact form), no animation library, no icon library (inline the two or
three SVGs needed), no separate pages, no `<canvas>`, no service worker.