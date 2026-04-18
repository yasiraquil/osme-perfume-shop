# Osmé — Maison de Parfum

A luxury perfume shop built for the Olcademy Full-Stack Web Development internship assignment.

**Stack:** React (Vite) · Node.js · Express · MongoDB

---

## Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [MongoDB Community](https://www.mongodb.com/try/download/community) installed and running locally

**macOS (Homebrew):**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb/brew/mongodb-community
```

---

## Getting started

### 1. Clone the repo
```bash
git clone <your-repo-url>
cd osme
```

### 2. Set up the backend
```bash
cd server
npm install
cp .env.example .env
```

### 3. Seed the database
This populates MongoDB with 5 products, 50 reviews, hero banner, scent families, and journal posts.
```bash
node seed.js
```

### 4. Start the backend
```bash
node index.js
```
Server runs on `http://localhost:5001`

### 5. Start the frontend (new terminal)
```bash
cd ../client
npm install
npm run dev -- --port 3000
```
App runs on `http://localhost:3000`

---

## Project structure

```
osme/
├── server/
│   ├── models/          # Mongoose schemas
│   ├── routes/          # Express API routes
│   ├── seed.js          # Database seeder
│   ├── index.js         # Entry point
│   └── .env.example     # Environment variable template
└── client/
    └── src/
        ├── components/  # Navbar, Footer, ProductCard, ShareModal, etc.
        └── pages/       # HomePage, ProductPage
```

## API endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/hero-banner` | Active hero banner content |
| GET | `/api/products?limit=4` | All products (filterable by `?family=`) |
| GET | `/api/products/:slug` | Single product detail |
| GET | `/api/products/:slug/related` | Related products (same family) |
| GET | `/api/products/:slug/reviews` | Paginated approved reviews |
| POST | `/api/products/:slug/reviews` | Submit a review (pending approval) |
| GET | `/api/families` | Scent family tiles |
| GET | `/api/journal` | Journal posts |
| POST | `/api/newsletter` | Subscribe email |
