# ⚡ Vyro Athletics — Health & Sports Tracker

A modern, dark-athletic Sports & Fitness web application built with **React 18**, **Tailwind CSS v3.4**, **Framer Motion**, **Recharts**, and **Supabase**. Users log daily sport sessions (with sport-specific positions/roles) and nutrition, and receive instant client-side calorie, macronutrient, hydration, and meal plan recommendations tailored to their workout and athletic goal.

---

## ✨ Features

- **Athletic Landing Page**: Dark radial-glow hero section, floating glass navbar, animated stat counters, horizontal services carousel, interactive FAQ & preferences accordions, and video modal.
- **Zero-Backend Architecture**: Runs 100% in the browser using `@supabase/supabase-js` for Auth & PostgreSQL storage (with Row Level Security).
- **Automatic Demo Mode**: Works immediately out of the box without any Supabase keys! Falls back to `localStorage` with a pre-seeded 30-day realistic dataset (`demo@ffl.com` / `demo123`) and a `"Demo Mode"` navbar badge.
- **15 Sports & Dynamic Positions**: Select from Football, Cricket, Basketball, Badminton, Tennis, Volleyball, Swimming, Running, Cycling, Hockey, Kabaddi, Gym/Weight Training, Yoga, Athletics, and Table Tennis—each dynamically populating sport-specific roles.
- **Smart Client-Side Suggestion Engine**: Live calculations for MET-based calories burned, Mifflin-St Jeor BMR, TDEE, goal-adjusted calories, protein/carb/fat targets, hydration needs, Indian-friendly Veg/Non-veg/Vegan/Eggetarian meal plans, pre/post-workout tips, and a 0–100 Fitness Score.
- **Interactive Analytics Dashboard**: Animated calorie ring, macro progress bars, 5 Recharts visualizations (Weekly Minutes, 30-Day Burned vs Consumed, Weight Progress, Sport Distribution, 7-Day Protein vs Target), streaks, and unlockable achievement badges.
- **Filterable History & Profile**: Search/filter past logs by sport and date range, responsive mobile card view, BMI gauge, and profile editor.

---

## 🛠 Tech Stack

- **Frontend**: Vite + React 18 (JavaScript)
- **Styling**: Tailwind CSS v3.4 (`Montserrat` + `Urbanist`)
- **Routing**: React Router DOM v6
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Icons**: Lucide React
- **Backend-as-a-Service**: Supabase (Auth + Postgres + RLS)
- **Deployment**: Vercel

---

## 🚀 1. Running Locally

```bash
cd fitness-tracker
npm install
npm run dev
```

Open `http://localhost:5173` in your browser. Without a `.env` file, the app runs automatically in **Demo Mode**.

---

## 🗄 2. Setting Up Supabase

1. Go to [supabase.com](https://supabase.com) and create a new project.
2. Open **SQL Editor** in your Supabase dashboard, copy the entire contents of `supabase/schema.sql`, and click **Run**.
   - This creates `profiles`, `activity_logs`, `diet_logs`, `weight_logs`, enables Row Level Security (RLS), and sets up the new-user profile trigger.
3. For easier college/testing demos, go to **Authentication → Providers → Email** and toggle **Confirm email** to **OFF** (so new signups log in immediately without waiting for an email link).
4. Go to **Project Settings → API** and copy your **Project URL** and **anon public key**.
5. Create a `.env` file in `fitness-tracker/` (copy `.env.example`):

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key-here
```

6. Restart `npm run dev`. Once logged in, you can click **"Load demo data into my account"** on the Dashboard to populate 30 days of sample workout, diet, and weight logs into your Supabase account.

---

## 📦 3. Pushing to GitHub

```bash
git init
git add .
git commit -m "Initial commit: FFL Fitness Tracker"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/ffl-fitness-tracker.git
git push -u origin main
```

---

## ▲ 4. Deploying on Vercel

1. Sign in to [vercel.com](https://vercel.com) and click **Add New → Project**.
2. Import your GitHub repository (`ffl-fitness-tracker`).
3. Configure build settings (Vercel auto-detects Vite):
   - **Framework Preset**: `Vite`
   - **Root Directory**: `fitness-tracker` (if the repo wraps the folder) or `.`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Under **Environment Variables**, add:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   *(Optional: omit them to deploy in Demo Mode.)*
5. Click **Deploy**. `vercel.json` ensures all client-side routes rewrite cleanly to `/index.html`.

---

## 🔗 5. Configure Supabase Redirect URLs

After Vercel gives you a production URL (e.g. `https://ffl-fitness.vercel.app`):
1. Open Supabase **Authentication → URL Configuration**.
2. Set **Site URL** to `https://ffl-fitness.vercel.app`.
3. Add `https://ffl-fitness.vercel.app/**` to **Redirect URLs**.

---

## 🧪 6. How Demo Mode Works

If either `VITE_SUPABASE_URL` or `VITE_SUPABASE_ANON_KEY` is missing or empty, `src/lib/supabaseClient.js` exports `isDemoMode = true`:
- Authentication uses `localStorage` with a pre-filled demo user (`demo@ffl.com` / `demo123`) and a one-click **"Try Demo Account"** button on `/login`.
- `src/services/dataService.js` reads/writes to `localStorage` keys prefixed with `ffl_demo_`, pre-populated with 30 days of realistic multi-sport activity, diet, and weight progression data (`78 kg → 75.5 kg`).
- A **"Demo Mode"** indicator badge is shown in the navigation bar.

---

## 🧮 7. Fitness & Nutrition Formulas (Viva Explanation)

1. **Calories Burned (MET Formula)**:
   $$\text{Calories Burned} = \text{MET}_{\text{sport, intensity}} \times \text{Weight (kg)} \times \frac{\text{Duration (min)}}{60}$$
2. **BMR (Mifflin-St Jeor Equation)**:
   - Male: $10 \times \text{weight(kg)} + 6.25 \times \text{height(cm)} - 5 \times \text{age} + 5$
   - Female: $10 \times \text{weight(kg)} + 6.25 \times \text{height(cm)} - 5 \times \text{age} - 161$
3. **TDEE (Total Daily Energy Expenditure)**:
   $$\text{TDEE} = \text{BMR} \times \text{Activity Multiplier (1.2 to 1.9)}$$
4. **Daily Calorie Target**:
   $$(\text{TDEE} + \text{Exercise Burn}) \times (1 + \text{Goal Adjustment})$$
   - Lose weight: $-15\%$, Maintain: $0\%$, Improve endurance: $+5\%$, Build muscle: $+10\%$.
5. **Protein Target**:
   - Base by goal (`1.4–2.0 g/kg`) plus `+0.1 g/kg` on High / Very High intensity training days.
6. **Carbs & Fats**:
   - Endurance sports (Running, Cycling, Swimming, Football, Hockey) prioritize carbohydrates (`55%` carbs / `20%` fat of remaining non-protein energy, balanced dynamically); strength/power sports use `45%` carbs / `25%` fat splits.
7. **Hydration Target**:
   $$35\text{ ml} \times \text{Weight (kg)} + 500\text{ ml} \times \text{Exercise Hours}$$
8. **Fitness Score (0–100)**:
   Weighted composite of 7-day workout consistency (30 pts), calorie adherence (25 pts), protein adherence (20 pts), hydration (15 pts), and sleep quality (10 pts).

---

## 📸 Screenshots

> _Add your project screenshots here after deployment:_
> - Landing Page Hero & Services Carousel
> - Analytics Dashboard & Progress Charts
> - Activity & Diet Logger with Live Smart Suggestions

---

© 2026 Vyro Athletics — College Project
