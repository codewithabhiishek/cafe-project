Here is a comprehensive `README.md` tailored specifically for this project. You can save this directly into the root of your `review-qr` folder.

```markdown
# ReviewQR ☕️

A reputation management tool that helps local businesses capture honest customer feedback while protecting their public ratings. 

Customers scan a QR code at their table and rate their experience:
- **4-5 Stars:** Funneled directly to Google Reviews to boost public SEO.
- **1-3 Stars:** Intercepted privately. The business owner receives the detailed complaint in an admin dashboard, allowing them to fix issues without damaging their public star rating.

> ⚠️ **Note on Google TOS:** To remain compliant with Google's review gating policies, users who leave private negative feedback are still offered an optional secondary link to leave a public review after submitting their private complaint.

## 🛠 Tech Stack

- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS (Custom "Cafe" theme: Fraunces + Plus Jakarta Sans)
- **Database & Auth:** Supabase (PostgreSQL + RLS)
- **QR Generation:** qrcode.react

## 📂 Project Structure

```text
review-qr/
├── app/                  # Next.js App Router pages
│   ├── r/[slug]/         # Public customer-facing QR landing page
│   ├── dashboard/        # Protected admin area for business owners
│   └── login/            # Owner authentication
├── components/
│   ├── customer/         # StarRating, KeywordChips, ReviewCard
│   └── admin/            # FeedbackTable, KeywordManager, QRCodeGenerator
├── lib/                  # Supabase clients & Server Actions
└── supabase/             # schema.sql & seed.sql
```

## 🚀 Getting Started

### 1. Prerequisites
- Node.js 18+ installed
- A free [Supabase](https://supabase.com) account

### 2. Database Setup
1. Create a new project in Supabase.
2. Go to **SQL Editor** in your Supabase dashboard.
3. Copy the contents of `supabase/schema.sql` and run it. This creates the `businesses`, `keywords`, and `feedback` tables along with all Row Level Security (RLS) policies.
4. *(Optional)* Run `supabase/seed.sql` to populate dummy data for testing.

### 3. Environment Variables
Create a `.env.local` file in the root directory and add your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

> 🔒 **Security Note:** Never commit `.env.local` to version control. The service role key bypasses RLS and should only be used in server-side code (`lib/supabase-server.ts`).

### 4. Install & Run

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🧪 Testing the Flow

1. **Customer View:** Navigate to `http://localhost:3000/r/cafe-mocha` (or whatever slug you seeded). Test both the 5-star Google redirect path and the 1-3 star private feedback path. Check your browser console for simulated API logs.
2. **Admin View:** Navigate to `http://localhost:3000/login`. After authenticating via Supabase Auth, visit `/dashboard/feedback` to see the private complaints submitted from the customer view.

## 🗺 Roadmap

- [x] Customer-facing UI prototype (Vanilla JS)
- [x] Supabase Schema + RLS Policies
- [ ] Next.js App Router setup + Supabase integration
- [ ] Dynamic `/r/[slug]` route with real DB fetching
- [ ] Admin Dashboard (Auth + Feedback Table)
- [ ] Keyword management UI for owners
- [ ] QR Code download functionality
- [ ] Optional post-feedback Google Review link (TOS compliance)
```

### 💡 Tips for using this README
- **For AI Coding Assistants:** If you use Cursor, Windsurf, or Copilot, this README acts as a persistent context anchor. When you start a new chat session, the AI will read this file and immediately understand the architecture, tech stack, and current roadmap without you having to re-explain it.
- **For Yourself:** As the project grows, update the Roadmap checkboxes so you always know exactly where you left off.

Let me know once you've got the folders created and the README saved, and we can dive straight into wiring up Supabase!
