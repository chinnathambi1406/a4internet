# A4 Internet: Website + Shop Admin (React + Node + MongoDB)

## What you get
- **Public website** (customers see this first): sliding service showcase (one slide for each service on your banner: Aadhaar, PAN, certificates, Patta/Chitta, ration card, driving licence, passport, voter ID, payments, education, tickets, print), animated service cards, footer with your Google Maps location image and a live map.
- **Admin panel** at `/admin` (secure login with Admin Setup Key):
  - **Overview**: cash in hand, Kotak / KVB / Indian / Airtel balances, platform balances (Raja Tech Multicharge, PAN platform), today's income, expense, profit, borrowers pending.
  - **Daily entries**: cash received, cash to bank, bank to cash, bank to platform, platform used, income, expense.
  - **Banks and platforms**: add or edit accounts and opening balances.
  - **Borrowers**: add, update (edit) and delete with smooth pop-up forms, part payments, payment history, search, pending and cleared.
  - **Reports**: monthly totals, chart, category tables, day by day, print or save as PDF.

## Run it (needs Node.js 18+ and MongoDB)
1. Backend
   ```
   cd backend
   cp .env.example .env     # edit JWT_SECRET and ADMIN_SETUP_KEY, MONGO_URI
   npm install
   npm run dev
   ```
2. Frontend (new terminal)
   ```
   cd frontend
   npm install
   npm run dev
   ```
3. Open http://localhost:5173
4. Go to http://localhost:5173/admin. First time it asks for your **Admin setup key** (the value in `.env`). Create username and password. After that, login with username and password. Forgot password? Use "Forgot password" with the setup key.

## Edit your shop details
- `frontend/src/config.js`: phone, WhatsApp number, address, map search text.
- Footer image is your Google Maps screenshot at `frontend/public/location.png`; banner is `frontend/public/banner.png`. Replace them any time with new images of the same name.
- Service slides: `SLIDES` in `frontend/src/pages/Home.jsx`.

## How the money rules work
| Entry | Effect |
|---|---|
| Cash received | Cash in hand goes up |
| Cash to Bank | Cash down, that bank up |
| Bank to Cash | Bank down, cash up |
| Bank to Platform | Bank down, platform up |
| Platform used | Platform down |
| Income | Profit up (empty account = cash, else that bank) |
| Expense | Profit down (empty account = cash, else that bank) |

Profit = Income minus Expense. Set opening balances for each bank and platform once in "Banks and platforms".

## Deploy
Use MongoDB Atlas for `MONGO_URI`. Host backend on Render or Railway, frontend on Netlify or Vercel. Set `CLIENT_URL` in backend to your site URL and `VITE_API_URL` in frontend to `https://your-backend/api`. Use a long random `JWT_SECRET` and keep the setup key private.
