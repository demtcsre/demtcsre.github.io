# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS. One file — `index.html` with CSS and JS inline. No build step, no
framework, no npm, no bundler, no dependencies. Fonts via Google Fonts `<link>` only.
Deployed on GitHub Pages from `main`, repo `demtcsre.github.io`.

## Users

Someone who knows the name "Ahmad Rizki Daffaa" and nothing else, arriving from a search
or a shared link: a CTF teammate, someone met at a competition, a recruiter working from a
referral. They are checking who this person is, once, quickly, often from a phone and often
from a link pasted into a Discord or WhatsApp group.

## Product Purpose

A one-page personal site. Its single job is that someone who searches the name lands here
and comes away with a sense of the person. Explicitly not a résumé — "a person who happens
to do CTF." Success is a visitor who leaves knowing what he's into and how to reach him.

## Positioning

Problem setter, not just a solver. Attack & Defense, network and system security — the
specific end of CTF, not general "cybersecurity interest."

## Operating Context

Discovery is by name search, and sharing is by pasted link. Link previews therefore matter
as much as the page: Open Graph tags with a 1200×630 card are a functional requirement, not
decoration. `<title>` is the bare name, no "| Portfolio" suffix.

## Capabilities and Constraints

- Must work with JavaScript disabled, except the theme toggle.
- Responsive to 360px. Visible keyboard focus. `prefers-reduced-motion` respected.
- Theme toggle writes `light`/`dark` to `localStorage`, set in a blocking `<head>` script
  so there is no flash. ~10 lines of JS; more than that means the approach is wrong.
- Spotify: embed only (compact 152px variant), random track from a hardcoded ID array.
  No Web API, no OAuth, no Playback SDK, no backend — the SDK authenticates the *visitor*,
  so a hand-rolled player works for one person and errors for everyone else.
- Not to be built: router, SPA, CMS, blog engine, analytics, cookie banner, contact form
  (the email link is the contact form), animation library, icon library, extra pages,
  `<canvas>`, service worker.

## Brand Commitments

Voice: plain, first person, no corporate register. Written the way he'd introduce himself
at a competition, not like a LinkedIn summary. Specific over impressive.

## Evidence on Hand

Confirmed and citable:

- Computer Science, Universitas Indonesia, 2025–2029.
- 1st place — POLRI CTF 2026, E-Sport Kapolri Cup × SiberLab.id.
- Finalist — Wreck-IT 7.0, Politeknik Siber dan Sandi Negara.
- Finalist — FindIT! 2026, KMTETI UGM.
- Problem setter, COMPFEST CTF. Frontend, COMPFEST CTF platform.
- Member, NetSOS SIG, RISTEK Fasilkom UI.
- Undergraduate Teaching Assistant, Programming Foundation 1 (DDP1), Fasilkom UI. Python.
- S4DFarm fork — multi-target A&D exploit farm, reworked from C4T-BuT-S4D/S4DFarm
  (upstream targets one service) to run exploits across N enemy services.
- Pre-university: OSN-P Mathematics 6th (South Sumatra), ALSA English Competition
  1st 2023 / 3rd 2022, KIHAJAR STEM top 10.

Deliberately absent — must not be fabricated:

- COMPFEST CTF problem-setting categories: undecided, placeholder in markup.
- Hero sentences: user writes these; a marked placeholder ships in their place.
- Spotify track IDs: placeholders with a comment on where to find real ones.
- Custom domain: not registered yet. No `CNAME` file ships; the site serves from
  `demtcsre.github.io` until a domain exists.
- `og:image`: needs a real 1200×630 card produced before the link preview works.

## Product Principles

1. Findability is the feature. Title, description, and OG tags carry as much weight as the
   visible page, because the link preview is what most people see first.
2. Specific beats impressive. Named competitions and real repos, never adjectives.
3. Content carries the page; section headers stay quiet.
4. The page must survive with JS off — every fact is in the markup, never injected.
5. Add nothing the visitor's one job doesn't need.

## Accessibility & Inclusion

Visible keyboard focus, `prefers-reduced-motion` honored, legible to 360px viewport width.
Motion is limited to a load fade at most; no scroll-triggered reveals.
