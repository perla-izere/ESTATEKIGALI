# 🏠 EstateKigali — Premium Real Estate Platform

A full-featured real estate web app built with Vue 3 + JSON Server.

## Live URL
[Add your Netlify URL here]

## Features
- 🏘 Property listings with advanced filters
- 🔍 Search by location, type, price, bedrooms
- 👤 User authentication (signup/login)
- 📊 Seller dashboard (add, edit, delete listings)
- 💌 Contact form for buyers to message sellers
- ❤️ Save/favorite properties
- 🗺 Google Maps integration
- 💱 USD / RWF currency toggle
- 📱 Fully responsive design

## Run Locally

**Terminal 1 — Backend:**
```bash
cd server
json-server --watch db.json --port 3001 --host 0.0.0.0
```

**Terminal 2 — Frontend:**
```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173

## Demo Login
- Email: `alice@example.com`
- Password: `password123`

## Deploy

### Backend (Render)
- Root Directory: `server`
- Build Command: `npm install -g json-server`
- Start Command: `json-server --watch db.json --port 3001 --host 0.0.0.0`

### Frontend (Netlify)
- Base Directory: `client`
- Build Command: `npm run build`
- Publish Directory: `client/dist`
- Environment Variable: `VITE_API_URL=https://your-render-url.onrender.com`

## Folder Structure
```
/client         Vue 3 frontend
  /src
    /api        Axios API calls
    /assets     Global CSS
    /components AppNav, AppFooter, PropertyCard
    /router     Vue Router
    /stores     Pinia stores (auth, properties, favorites)
    /views      All pages
/server         JSON Server backend
  db.json       Database with seed data
```
