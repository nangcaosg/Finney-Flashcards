# Finney Flashcards (v4 — Khan Academy Kids UI)

Interactive bilingual (English–Vietnamese) flashcard web app for children aged 3–6 and parents, featuring **Teacher Finney** (synced with *Finney Piano*).

## Structure
- `index.html` — Complete single-file frontend (local Tailwind CSS, vanilla JS, 3D flip cards, Play games, Smart Quick Quiz, Parents Corner, SM-2 spaced repetition, Mom's 3s voice recorder).
- `assets/finney/` — 6 Teacher Finney sprites (transparent WebP: idle, think, clap, celebrate, mommy portrait, coca portrait).
- `assets/cards/` — 203 Pixar 3D CGI vocabulary illustrations (WebP).
- `assets/audio/` — 505 studio TTS MP3 clips (English words, cheers, Vietnamese audio).
- `assets/css/`, `assets/fonts/` — Local Tailwind CSS, phone styles and Baloo 2 / Nunito fonts (no CDN).
- `assets/video/` — Intro videos (Coca, Mommy).

## Run Locally / Deploy
- Open via any static server (e.g., `npx serve .`, `python3 -m http.server`) or deploy directly to **GitHub Pages** / **Cloudflare Pages** — no build step required.
- Android packaging with Capacitor: see `README-CAPACITOR.md`.
