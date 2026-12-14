# AGENTS.md — Developer & AI Agent Architecture Guide

## Overview

This repository hosts **Sahi Music Record**, a music distribution and rights administration web application developed in partnership with **ASUPX Technologies**.

- **Founders:** Sonu Kumar (Founder) & Karan Kumar (Co-Founder)
- **Key Entity:** Sahi Music Record
- **Technology Partner:** ASUPX Technologies
- **Primary Domain:** Independent music publishing, global DSP delivery (Spotify, JioSaavn, Wynk, Apple Music, YouTube Music, etc.), ISRC/UPC generation, YouTube Content ID whitelist, and royalty accounting.

---

## Directory Structure

```
/opt/build/repo/
├── index.html         # Single-page application structure, layouts for 7 tabs, modals, player
├── app.js             # Client-side state (LocalStorage), audio synthesizer, event handlers, tab router
├── styles.css         # Glassmorphism design system, audio visualizer canvas styles, custom animations
├── netlify.toml       # Netlify deployment configuration (publish = ".")
├── README.md          # User & developer documentation
├── AGENTS.md          # Architectural guide for AI agents & contributors
└── .netlify/
    └── results.md     # Deployment & change summary
```

---

## Architectural & Design Conventions

### 1. Zero Build-Step Static Architecture
- The application is intentionally structured with pure HTML5, CSS3, and ES6+ JavaScript.
- No compilation (Webpack/Vite/Babel) is necessary, ensuring instant load times, zero dependency vulnerabilities, and flawless deployment on Netlify.
- Do NOT run `npm run build`, `vite build`, or `tsc`.

### 2. Tab Navigation & Hash Routing
- Tabs are toggled via the global function `switchTab(tabId)`.
- Valid `tabId` values:
  - `dashboard` -> Dashboard & Analytics
  - `upload` -> Distribute Music (5-step release wizard)
  - `catalog` -> My Catalog & ISRCs
  - `royalties` -> Royalties & Revenue Splits
  - `rights` -> Content ID & Whitelist Management
  - `promo` -> Smart Links & Editorial Pitch Assistant
  - `admin` -> Label Admin Panel (Sonu Kumar & Karan Kumar executive controls)
- Hash changes in the URL (`#catalog`, `#royalties`, etc.) automatically trigger the corresponding tab view.

### 3. State Management & Persistence (`MusicPlatformState`)
- All catalog releases, approval queue items, payout transactions, and whitelisted YouTube channels are managed through the `MusicPlatformState` class in `app.js`.
- State persists in the browser via `localStorage` keys:
  - `sm_catalog`: Array of tracks with metadata, ISRC, UPC, stream counts, store links, and splits.
  - `sm_admin_queue`: Pending submissions awaiting executive approval.
  - `sm_payouts`: Payout withdrawal transactions.
  - `sm_whitelist`: YouTube channels whitelisted against automated Content ID claims.
  - `sm_currency`: `INR` (default) or `USD`.

### 4. In-Browser Audio Engine (`WebAudioEngine`)
- Rather than relying on external MP3/WAV URLs that could trigger CORS or 404 errors, `WebAudioEngine` generates real melodic music in real-time using the native HTML5 Web Audio API (`AudioContext`, `OscillatorNode`, `GainNode`, and `AnalyserNode`).
- Distinct scale modes are implemented:
  - `punjabi`: Bhairavi / D Minor pentatonic sequence with kick and hi-hat percussion.
  - `devotional`: Shiv Bhopali / Shivaranjani meditative frequencies.
  - `hiphop`: Minor drill basslines.
- A `<canvas id="audio-visualizer">` renders real-time FFT frequency bars synchronized with the audio context.

### 5. ISRC and UPC Generation Standard
- ISRCs are generated following the international format: `INSMR26XXXXX` (`IN` = India, `SMR` = Sahi Music Record, `26` = 2026, 5 digits).
- UPCs follow the EAN-13 Indian barcode prefix standard `890456XXXXXX`.

### 6. Branding & Attribution Requirements
- Always maintain prominent attribution to:
  - **Founder:** Sonu Kumar
  - **Co-Founder:** Karan Kumar
  - **Technology & Distribution Partner:** ASUPX Technologies
- Maintain the dark obsidian glassmorphism theme with amber (`#f59e0b`), pink (`#ec4899`), and purple (`#8b5cf6`) accents.
