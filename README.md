# DZAYAR

![DZAYAR homepage](dzayar-home.png)

**Discover Algeria. Experience Its Culture. Live Its Beauty.**

DZAYAR is a multilingual, responsive tourism discovery and AI-assisted trip planning web application for exploring Algeria. Built with React, TypeScript, Vite, and Tailwind CSS, it connects international travelers and Algerian visitors with authentic destinations, regional cuisine, traditional crafts, sample local guides, and DZD budget-aware travel itineraries.

## Key Features

- **Five Core Pages:**
  - **Homepage:** Hero showcase of Constantine, destination search and category filtering across 6 featured Algerian cities (Constantine, Algiers, Tlemcen, Oran, Ghardaïa, Djanet), 3-step planning overview, and cultural/culinary highlights.
  - **Destination Exploration:** Detailed dossier for Constantine (12 attractions across Historical & Traditional, Modern & Urban, and Natural categories) plus curated introductory guides for Algiers, Tlemcen, Oran, Ghardaïa, and Djanet. Includes filters, search, Favourites saving, detail modal, and a schematic district map view.
  - **Personalized Trip Planner:** 4-step questionnaire supporting exact manual DZD budget entry, multi-select interests, independent guide language selection, transport, and accommodation preferences. Generates an editable Morning / Lunch / Afternoon / Evening itinerary with itemized DZD budget control and one-click budget-saving adjustments.
  - **Local Tourist Guides:** Filterable directory of clearly labeled sample demonstration profiles across spoken languages (Arabic, English, French, Tamazight, Spanish, German) and specializations, with a simulated guide request modal.
  - **Stay, Eat & Cultural Events:** Filterable indicative accommodation categories, 7 authentic Algerian dishes (Chakhchoukha, Rechta, Couscous, Trida, Chorba Frik, Mhadjeb, Makroudh), artisan workshop discovery with simulated inquiry modal, and cultural heritage seasons without invented calendar dates.
- **Groq AI Travel Companion (`/api/travel-assistant`):** Server-side Groq integration with transparent connection status (`Groq AI Connected` vs `Local Dataset Mode`) and a dataset-grounded local fallback responder.
- **Full EN / FR / AR Localization + Arabic RTL:** Switching to Arabic updates all UI copy and flips layout direction (`dir="rtl"`).

## Technology Stack

- React 19 + TypeScript
- Vite 6
- Tailwind CSS v4
- Lucide React icons
- Server-side `/api/travel-assistant` endpoint (Vercel Serverless Function + Vite dev server middleware)

## Local Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a local `.env` file from `.env.example` to enable live Groq AI responses (optional; without it, DZAYAR runs cleanly in Local Dataset Mode):

   ```env
   GROQ_API_KEY=your_actual_groq_api_key
   GROQ_MODEL=qwen/qwen3-32b
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Build for production:

   ```bash
   npm run build
   ```

## Environment Variables

- `GROQ_API_KEY`: Server-side Groq API secret key. Never prefix with `VITE_` or expose in frontend code.
- `GROQ_MODEL`: Groq chat completion model identifier (defaults to `qwen/qwen3-32b`).

## Deployment (Vercel)

1. Push the repository to GitHub/GitLab/Bitbucket and import it into Vercel.
2. Vercel automatically detects Vite (`npm run build`, output directory `dist`) and deploys `api/travel-assistant.ts` as a serverless function at `/api/travel-assistant`.
3. Add `GROQ_API_KEY` and `GROQ_MODEL` in **Project Settings -> Environment Variables**.
4. Deploy.

## Data & Image Attribution Notes

- All destination, attraction, cuisine, and craft photographs are direct Wikimedia Commons assets with individual photographer attributions, licenses (CC BY, CC BY-SA, CC0, or Public Domain), and source links stored in `src/data/dzayarData.ts`.
- Tourism facts draw on UNESCO World Heritage records, Algerian Ministry of Culture / OGEBC heritage inventories, and Wikimedia Commons documentation.
- Where verified opening hours or exact live prices are unavailable, DZAYAR explicitly labels entries as indicative estimates or advises confirming locally rather than fabricating live data.
- Guide profiles, workshop inquiries, stay inquiries, and contact submissions are demonstration simulations; no user accounts, online payments, or live bookings are processed.
