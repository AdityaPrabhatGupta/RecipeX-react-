# 🍽️ RecipeX

> *"Discover the world, one recipe at a time"*

A modern recipe discovery web app built with React.js — explore thousands of meals from around the world, save your favorites, and cook something amazing today.

🔗 **Live Demo:** [recipex.netlify.app](https://recipex.netlify.app)

---

## ✨ Features

- 🔍 **Smart Search** — Debounced API calls for smooth, instant results
- 🔐 **Auth System** — Login/logout with LocalStorage persistence
- ❤️ **Favorites** — Save & remove your favorite recipes anytime
- 🛡️ **Protected Routes** — Only logged-in users can access favorites
- 💀 **Skeleton Loaders** — Smooth loading experience
- 🌍 **World Cuisine** — Thousands of recipes from TheMealDB API
- 🎨 **Glassmorphism UI** — Modern frosted-glass design

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React.js | UI with functional components & hooks |
| React Router DOM | Page navigation & protected routes |
| CSS (Glassmorphism) | Modern frosted-glass styling |
| LocalStorage | User auth & favorites persistence |
| TheMealDB API | Free public recipe database |

---

## 📁 Folder Structure

```
recipex/
├── src/
│   ├── components/       # Reusable UI components
│   ├── pages/            # Home, Search, Favorites, Login
│   ├── context/          # Auth & Favorites context
│   └── App.jsx           # Routes setup
├── public/
└── package.json
```

---

## 🚀 Getting Started

```bash
# Clone the repo
git clone https://github.com/your-username/recipex.git

cd recipex

# Install dependencies
npm install

# Start dev server
npm run dev
```

App runs on: `http://localhost:5173`

> No API key needed — TheMealDB is free & open!

---

## 🌐 API Used

**TheMealDB** — [themealdb.com/api.php](https://www.themealdb.com/api.php)

```
Search:   https://www.themealdb.com/api/json/v1/1/search.php?s={query}
By ID:    https://www.themealdb.com/api/json/v1/1/lookup.php?i={id}
Random:   https://www.themealdb.com/api/json/v1/1/random.php
```

---

## 👨‍💻 Author

**Aditya Prabhat Gupta** — B.Tech CSE  
Built with ❤️ using React.js

---

⭐ Star this repo if you liked it!
