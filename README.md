# ☕ ReviewQR — AI-Powered Google Review Assistant

> Scan a QR code → Rate your visit → Get an AI-written review → Paste it into Google in seconds.

A premium review management system for cafes and restaurants. ReviewQR intelligently routes customer feedback: happy customers are guided to leave a Google review with the help of AI-generated text; unhappy customers submit private feedback directly to the owner — protecting your public rating while surfacing real issues.

---

## ✨ Features

### Customer Flow
- **QR Scan → Instant Review Page** — Zero friction, no sign-up required
- **Animated 5-star rating** — Spring-bounce stars with color-coded levels, ripple burst on selection, and rating labels (Poor → Excellent!)
- **Smart routing** — 4–5 stars goes to the positive flow; 1–3 stars goes to private feedback
- **AI Review Generator** — Produces a natural, human-sounding Google review in ~1 second based on the customer's selected keywords and notes
- **One-click Copy** — Copies the review to clipboard, then opens Google Reviews in a new tab so the customer can paste and submit
- **Private Feedback** — Low-rating customers are captured internally, never routed to Google
- **Fully Google ToS Compliant** — No auto-submission, no API injection, no browser automation

### Owner Dashboard
- **KPI Cards** — Today's Reviews, Avg Rating, Positive Reviews, Private Feedback, This Week, Conversion Rate, Google Redirects
- **Weekly Trend Chart** — Bar chart of daily review volume over the last 7 days
- **Category Analysis** — Top Positive Categories & Top Complaint Categories with animated bars
- **Recent Feedback** — Timeline of all submissions with star ratings, keyword tags, and timestamps
- **Private Feedback Page** — Isolated view of all 1–3 star submissions
- **Settings & QR Code** — Live QR code (powered by `qrcode.react`) for printing and display

### Design & Animation
- **View Transitions API** — Seamless step-to-step card morphing (no jarring cuts)
- **Staggered entrances** — Card sections pour in sequentially, not all at once
- **AI typing dots** — Live "thinking" indicator while the review generates
- **Animated SVG checkmark** — Drawn with `stroke-dashoffset` on the success screen
- **Button shimmer sweep** — Diagonal light sweep on hover
- **Atmospheric background** — Warm radial glow + CSS noise grain texture
- **Prefers-reduced-motion** respected throughout

---

## 🏗 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 + custom CSS (globals.css) |
| Fonts | Fraunces (display serif) + Plus Jakarta Sans (body) |
| QR Codes | `qrcode.react` |
| AI (current) | Mock generator (swappable to Gemini / OpenAI) |
| Database (current) | `localStorage` (local-only mode) |
| Database (planned) | Supabase (schema in `/supabase/schema.sql`) |
| Auth (planned) | Supabase Auth |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash
git clone https://github.com/codewithabhiishek/cafe-project.git
cd cafe-project
npm install
```

### Running Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you'll be redirected straight to the Cafe Mocha review page.

| URL | Description |
|-----|-------------|
| `http://localhost:3000` | Redirects to `/r/cafe-mocha` |
| `http://localhost:3000/r/cafe-mocha` | Customer review flow |
| `http://localhost:3000/dashboard` | Owner dashboard |
| `http://localhost:3000/dashboard/feedback` | Private feedback (1–3 star) |
| `http://localhost:3000/dashboard/settings` | QR code + business info |

---

## 📁 Project Structure

```
cafe-project/
├── app/
│   ├── api/
│   │   └── generate-review/
│   │       └── route.ts          # AI review generation endpoint
│   ├── dashboard/
│   │   ├── feedback/page.tsx     # Private feedback view
│   │   ├── settings/page.tsx     # QR code + settings
│   │   ├── layout.tsx            # Sidebar layout
│   │   └── page.tsx              # Dashboard overview
│   ├── r/
│   │   └── [slug]/page.tsx       # Customer-facing review page
│   ├── globals.css               # Design tokens, keyframes, component styles
│   ├── layout.tsx                # Root layout (fonts, metadata)
│   └── page.tsx                  # Root → redirects to /r/cafe-mocha
├── components/
│   └── customer/
│       ├── ReviewCard.tsx        # Multi-step review flow state machine
│       ├── StarRating.tsx        # Animated star rating with ripple
│       └── KeywordChips.tsx      # Tappable keyword chips
├── lib/
│   ├── supabase-client.ts        # Supabase browser client
│   └── supabase-server.ts        # Supabase server client
└── supabase/
    └── schema.sql                # Full DB schema + RLS policies
```

---

## 🤖 AI Review Generation

The current implementation uses a **mock AI generator** in `app/api/generate-review/route.ts`. It produces natural-sounding reviews based on selected keywords and custom text.

To swap to a real AI provider, replace the `generateWithMock()` function with a call to your preferred API:

```ts
// Current (mock)
const review = generateWithMock({ businessName, rating, keywords, customText })

// Future (example with Google Gemini)
const review = await generateWithGemini({ businessName, rating, keywords, customText })
```

The endpoint signature stays the same — no other changes needed.

---

## 🗄 Database (Future: Supabase)

The full Supabase schema is ready in `/supabase/schema.sql`. It includes:

- `businesses` table — one row per cafe/restaurant
- `keywords` table — customizable per business
- `feedback` table — all rating submissions
- Row-Level Security (RLS) policies
- `get_public_business(slug)` function for the customer-facing page

To enable Supabase:
1. Create a project at [supabase.com](https://supabase.com)
2. Run the schema SQL in the Supabase SQL editor
3. Add your keys to `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
   ```

---

## ⚠️ Google Review Policy

This application is **fully compliant** with Google's Terms of Service:

- ❌ Does **not** auto-submit Google Reviews
- ❌ Does **not** use unofficial Google APIs
- ❌ Does **not** simulate browser input
- ❌ Does **not** inject text into Google Maps
- ✅ Copies review to clipboard and opens the official Google write-review URL
- ✅ Customer manually pastes and submits

---

## 📄 License

MIT — feel free to fork and adapt for your own cafe or restaurant.

---

*Built with ☕ and Next.js*
