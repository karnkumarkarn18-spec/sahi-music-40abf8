# Sahi Music Record | Global Music Distribution Platform

Official technology & distribution portal for **Sahi Music Record**, powered in partnership with **ASUPX Technologies**.

- **Founder:** Sonu Kumar
- **Co-Founder:** Karan Kumar
- **Official Technology & Distribution Partner:** ASUPX Technologies
- **Delivery Supply Chain:** DDEX ERN 4.3 Automated Feeds to 150+ Digital Service Providers (DSPs) worldwide.

---

## 🚀 Overview

Sahi Music Record is an end-to-end digital music distribution and rights management platform specifically engineered for Indian independent artists, record labels, and global digital music networks. The platform enables musicians and producers to distribute master audio recordings to Spotify, Apple Music, YouTube Music, JioSaavn, Wynk, Gaana, Amazon Music, TikTok, and Instagram Reels with automated ISRC and UPC generation, YouTube Content ID acoustic fingerprinting, 100% net artist royalty accounting, split sheets, smart bio links, and executive label governance.

---

## 🌟 Key Features

1. **Executive Dashboard & Real-Time Analytics:**
   - Real-time streaming counters across 150+ DSPs (Spotify, JioSaavn, Wynk, YouTube, Apple Music, etc.).
   - Available balance tracking with instant currency toggling (INR ₹ / USD $).
   - Global territory demographic analysis (India, USA, UK, UAE, Canada).
   - Live activity logs and DDEX ERN 4.3 ingestion feeds.

2. **5-Step Music Distribution Wizard:**
   - Step 1: Release & Track Metadata (genre, subgenre, language, explicit warning, copyright lines).
   - Step 2: Master Audio (24-bit/48kHz WAV & FLAC verification) and Cover Artwork (3000x3000px validation).
   - Step 3: Global DSP Selector with 1-click select/deselect for 150+ stores.
   - Step 4: Monetization (YouTube Content ID, Caller Ring Back Tunes for Jio/Airtel/Vi, Meta sound sync).
   - Step 5: Review & Ingest with automated ISRC (`INSMR26...`) and UPC allocation.

3. **Master Catalog & ISRC Registry:**
   - Searchable catalog filterable by release status (Live, Processing, In Review).
   - 1-click ISRC / UPC clipboard copy.
   - Interactive Digital Rights Ownership Certificate with cryptographic timestamping and executive signatures.
   - Direct store links to live platforms.

4. **Royalties & Split Sheets Engine:**
   - 100% Artist Share Plan with automated collaborator percentage splits.
   - Instant withdrawal requests via UPI (Google Pay, PhonePe, Paytm), IMPS/NEFT, or PayPal.
   - Historical audit records and downloadable Monthly CSV Statement.

5. **YouTube Content ID & Rights Management:**
   - Acoustic fingerprinting revenue monitor.
   - YouTube Channel Whitelist manager to protect official artist channels and promoter networks from copyright claims.
   - Video URL claim dispute resolution tool.

6. **Smart Links & Spotify Editorial Pitch Assistant:**
   - High-converting pre-save and bio link page generator with interactive mobile smartphone mockup.
   - AI-assisted Spotify for Artists editorial playlist pitch letter generator.

7. **Label Admin Panel:**
   - Executive control center for Sonu Kumar and Karan Kumar.
   - ASUPX Technologies API Cluster Health & Latency Monitor (DDEX stream ping test).
   - Release approval queue for affiliated artists.
   - Bulk ISRC and UPC batch generator.

8. **In-Browser Web Audio Synthesizer & Global Player:**
   - Interactive audio player playing synthesized melodic music (Bhairavi / Punjabi Pop, Devotional Shiv Fusion, and Urban Hip-Hop Drill).
   - Real-time Canvas audio visualizer connected to Web Audio API analyzer node.

---

## 🛠️ Technology Stack

- **Frontend:** Semantic HTML5, CSS3, Vanilla JavaScript (ES6+), Web Audio API
- **Styling:** Tailwind CSS (via CDN) with custom dark obsidian glassmorphism theme (`styles.css`)
- **Iconography:** Font Awesome 6.5.1
- **Typography:** Plus Jakarta Sans & Space Grotesk via Google Fonts
- **Storage:** LocalStorage state management with mock persistence across tabs and sessions
- **Deployment:** Netlify static publishing configuration (`netlify.toml`)

---

## 💻 Local Development

No build step or package installation is required. You can serve the project using any local HTTP server:

```bash
# Using Python 3
python3 -m http.server 8080

# Using Node.js npx
npx serve .

# Using Netlify CLI
netlify dev --port 8889
```

Open `http://localhost:8080` (or the respective port) in your browser.
