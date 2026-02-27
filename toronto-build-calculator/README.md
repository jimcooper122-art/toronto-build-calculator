# Toronto Build Calculator

A web tool that helps property owners understand what they can build **as-of-right** on their Toronto lot under three bylaws:

- **Multiplex Bylaw** — By-law 1082-2023 (in force September 18, 2023) — up to 4 units
- **Laneway Suite Bylaw** — By-law 810-2018 (as amended) — 1 additional unit
- **Garden Suite Bylaw** — By-law 575-2022 (in force June 2022) — 1 additional unit

Enter your lot dimensions, and the tool instantly calculates maximum units, floor area, setbacks, and the optimal development strategy — all without needing rezoning or committee of adjustment approval.

---

## Features

- **Live calculations** — results update as you type, no submit button needed
- **Maximum density recommendation** — scores and ranks all possible build strategies
- **Strategy comparison table** — shows eligible and ineligible options with reasons
- **Three bylaw detail cards** — full envelope, setback, coverage, and GFA outputs
- **Anonymous usage logging** — each calculation is stored to Supabase for analytics
- **Fully responsive** — works on desktop and mobile

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Database | Supabase (Postgres) |
| Deployment | Vercel |

---

## Deploy This App (No Coding Experience Needed)

Follow these steps exactly. You don't need to understand how to code — just follow each step in order.

---

### Step 1 — Create a GitHub Account and Repository

1. Go to [github.com](https://github.com) and click **Sign up**. Create a free account.
2. Once logged in, click the **+** button (top right) → **New repository**.
3. Name it: `toronto-build-calculator`
4. Leave all settings as default. Click **Create repository**.
5. Keep this browser tab open — you'll need the repository URL in the next step.

---

### Step 2 — Upload the Code to GitHub

The easiest way for non-developers is to use **GitHub Desktop**, a free visual app.

**Install GitHub Desktop:**
1. Download it from [desktop.github.com](https://desktop.github.com)
2. Install and sign in with your GitHub account

**Push the code:**
1. Open GitHub Desktop → **File** → **Add Local Repository**
2. Click **Choose…** and navigate to the `toronto-build-calculator` folder (the one containing `package.json`)
3. Click **Add Repository**
4. GitHub Desktop will show a list of files. In the bottom-left, type a message like `Initial commit` and click **Commit to main**
5. Click **Publish repository** (top right). Make sure the repository name matches what you created in Step 1.
6. Click **Publish Repository** to push it to GitHub.

✅ Your code is now on GitHub.

---

### Step 3 — Deploy on Vercel

Vercel is a free hosting platform that works directly with GitHub.

1. Go to [vercel.com](https://vercel.com) and click **Sign Up** → choose **Continue with GitHub**
2. Authorize Vercel to access your GitHub account
3. Click **Add New…** → **Project**
4. Under **Import Git Repository**, find `toronto-build-calculator` and click **Import**
5. Leave all settings exactly as they are — Vercel automatically detects Next.js
6. Click **Deploy**

Vercel will build and deploy your app. This takes about 1–2 minutes. When it's done, you'll see a green **Congratulations!** screen with a live URL.

> **Note:** The app will work immediately, but it won't save calculations to the database until you add Supabase credentials in Step 4.

---

### Step 4 — Set Up Supabase (Anonymous Analytics Database)

Supabase is a free database service. You'll create a table to log anonymous calculations.

#### 4a — Create a Supabase Account and Project

1. Go to [supabase.com](https://supabase.com) → **Start your project**
2. Sign up with GitHub or email
3. Click **New project**
4. Choose your organization, give the project any name (e.g. `toronto-build-calc`), set a database password, and pick a region (choose **Canada (Central)** if available, or **US East**)
5. Click **Create new project** — wait about 2 minutes for it to provision

#### 4b — Create the `calculations` Table

Once your project is ready:

1. In the left sidebar, click **Table Editor**
2. Click **Create a new table**
3. Name the table: `calculations`
4. Make sure **Enable Row Level Security (RLS)** is **OFF** (we want public anonymous inserts)
5. Add the following columns (the `id` and `created_at` columns are added automatically):

| Column Name | Type | Default |
|---|---|---|
| `lot_frontage` | `float8` | *(none)* |
| `lot_depth` | `float8` | *(none)* |
| `front_setback` | `float8` | *(none)* |
| `has_laneway` | `bool` | `false` |
| `is_corner` | `bool` | `false` |

6. Click **Save** to create the table.

#### 4c — Allow Anonymous Inserts

Since RLS is off, anonymous inserts are allowed by default. To confirm:
1. Go to **Authentication** → **Policies** in the left sidebar
2. If you see the `calculations` table with no policies, that's correct — public access is enabled.

Alternatively, you can run this SQL in the **SQL Editor**:

```sql
CREATE TABLE IF NOT EXISTS calculations (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at timestamptz DEFAULT now(),
  lot_frontage float8,
  lot_depth float8,
  front_setback float8,
  has_laneway boolean DEFAULT false,
  is_corner boolean DEFAULT false
);
```

#### 4d — Get Your Supabase API Credentials

1. In your Supabase project, go to **Project Settings** (gear icon, bottom left)
2. Click **API** in the left menu
3. You'll see two values you need:
   - **Project URL** — looks like `https://abcdefgh.supabase.co`
   - **anon / public key** — a long string starting with `eyJ...`
4. Copy both values — keep this tab open

---

### Step 5 — Add Environment Variables to Vercel

1. Go back to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Click on your `toronto-build-calculator` project
3. Click **Settings** (top menu)
4. Click **Environment Variables** (left sidebar)
5. Add the first variable:
   - **Name:** `NEXT_PUBLIC_SUPABASE_URL`
   - **Value:** paste your Supabase Project URL
   - Make sure all three environments are checked (Production, Preview, Development)
   - Click **Save**
6. Add the second variable:
   - **Name:** `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **Value:** paste your Supabase anon/public key
   - Check all three environments
   - Click **Save**

---

### Step 6 — Redeploy to Apply the Environment Variables

Environment variables only take effect after a new deployment.

1. In your Vercel project, click **Deployments** (top menu)
2. Find the most recent deployment and click the three-dot menu (⋯) on the right
3. Click **Redeploy** → confirm
4. Wait ~1 minute for the build to complete

✅ Your app is now fully deployed with database logging enabled.

---

## Running Locally (for developers)

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/toronto-build-calculator.git
cd toronto-build-calculator

# Install dependencies
npm install

# Create your local environment file
cp .env.local.example .env.local
# Edit .env.local and add your Supabase credentials

# Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Project Structure

```
toronto-build-calculator/
├── app/
│   ├── globals.css         # Global styles, design tokens, fonts
│   ├── layout.tsx          # Root HTML layout + metadata
│   └── page.tsx            # Main page — input state, live calculation, layout
├── components/
│   ├── InputForm.tsx        # Lot dimension inputs and toggles
│   ├── StrategySection.tsx  # Hero card + strategy comparison table
│   ├── MultiplexCard.tsx    # Multiplex bylaw detail card
│   ├── LanewayCard.tsx      # Laneway suite bylaw detail card
│   └── GardenCard.tsx       # Garden suite bylaw detail card
├── lib/
│   ├── calculations.ts     # All bylaw calculation logic
│   └── supabase.ts         # Supabase client and logging function
├── types/
│   └── index.ts            # TypeScript types
├── .env.local.example       # Environment variable template
├── next.config.js
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

---

## Calculation Methodology

### Lot Area
`lot_area = lot_frontage × lot_depth`

### Multiplex Bylaw (By-law 1082-2023)
- **Eligible if:** lot area ≥ 200 sqm AND frontage ≥ 6 m
- **Front setback:** `max(3 m, user_entered_setback)` (prevailing setback rule)
- **Buildable depth:** `lot_depth − front_setback − 7.5 m`
- **Max lot coverage:** 45% of lot area
- **Max GFA estimate:** `coverage_sqm × 4 storeys` (illustrative only)

### Laneway Suite Bylaw (By-law 810-2018)
- **Eligible if:** lot abuts a laneway AND lot depth ≥ 16 m
- **Est. max GFA:** lesser of 60 sqm or estimated rear yard area
- **Est. rear yard:** `frontage × (lot_depth × 0.35)` (placeholder — actual depends on building depth)
- **Est. available depth:** `lot_depth − front_setback − 10 m − 7.5 m − 0.6 m`

### Garden Suite Bylaw (By-law 575-2022)
- **Eligible if:** lot area ≥ 300 sqm AND frontage ≥ 6 m
- **Max GFA:** lesser of 60 sqm or 16% of lot area
- **Est. available depth:** `lot_depth − front_setback − 10 m − 1.5 m`

### Strategies
| Strategy | Conditions | Max Units |
|---|---|---|
| A — Multiplex Only | Multiplex eligible | 4 |
| B — Multiplex + Laneway | Multiplex + laneway eligible | 5 |
| C — Multiplex + Garden | Multiplex + garden eligible | 5 |
| D — Multiplex + Laneway + Garden | All three eligible | 6 |

Strategies are ranked by unit count first, then by estimated GFA. Ineligible strategies are shown with a reason.

---

## Disclaimer

This tool provides estimates based on as-of-right zoning rules only. It does not account for site-specific constraints, easements, heritage overlays, Ontario Building Code requirements, or required inspections. Always consult the City of Toronto and a licensed professional before proceeding.

---

## Relevant Toronto Resources

- [Zoning map](https://www.toronto.ca/city-government/data-research-maps/maps/map-toronto-zoning-bylaw/)
- [Multiplex information](https://www.toronto.ca/city-government/planning-development/planning-studies-initiatives/multiplex-housing/)
- [Laneway suites](https://www.toronto.ca/community-people/housing-shelter/laneway-suites/)
- [Garden suites](https://www.toronto.ca/community-people/housing-shelter/garden-suites/)
