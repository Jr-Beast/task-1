# Deploy a Full Stack MERN App

A small notes app built with **MongoDB, Express, React and Node.js**, set up to deploy online:

- **Database** – MongoDB Atlas (free cluster)
- **Backend** – Express API on Render (Web Service)
- **Frontend** – React (Vite) on Render (Static Site)

## Features

- Create, read, update (mark done) and delete notes
- REST API with Express and Mongoose
- CORS restricted to your frontend URL
- Environment variables for all secrets and URLs

## Project structure

```
mern-deploy-project/
├── backend/
│   ├── config/
│   │   ├── corsOptions.js   # Allowed frontend origins
│   │   └── dbConn.js        # MongoDB connection
│   ├── models/Note.js       # Mongoose schema
│   ├── routes/noteRoutes.js # CRUD routes
│   ├── server.js            # Express app entry point
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api.js           # fetch calls to the API
│   │   ├── App.jsx          # Notes UI
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── .env.example
│   └── package.json
├── .gitignore
└── README.md
```

## API endpoints

| Method | Route | Action |
|--------|-------|--------|
| GET | `/notes` | Get all notes |
| POST | `/notes` | Create a note (`title`, `text`) |
| PATCH | `/notes/:id` | Update a note |
| DELETE | `/notes/:id` | Delete a note |

## Run locally

Requires Node.js 18 or newer.

```bash
# 1. Backend
cd backend
cp .env.example .env      # then add your MongoDB Atlas connection string
npm install
npm run dev               # http://localhost:3500

# 2. Frontend (new terminal)
cd frontend
cp .env.example .env
npm install
npm run dev               # http://localhost:5173
```

## Deployment

### Step 1 – Set up MongoDB Atlas

1. Create a free account at mongodb.com/atlas and create a free (M0) cluster.
2. Under **Database Access**, add a database user with a password.
3. Under **Network Access**, add `0.0.0.0/0` so Render can connect.
4. Click **Connect → Drivers** and copy the connection string. Replace `<password>` and add a database name, e.g. `/notesDB`.

### Step 2 – Push the code to GitHub

```bash
git init
git add .
git commit -m "MERN notes app"
git branch -M main
git remote add origin https://github.com/<your-username>/mern-deploy-project.git
git push -u origin main
```

`.gitignore` keeps `node_modules` and `.env` (your passwords) out of GitHub.

### Step 3 – Deploy the backend (Render Web Service)

1. On render.com, click **New → Web Service** and connect your GitHub repo.
2. Settings:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
3. Add environment variables:
   - `DATABASE_URI` = your Atlas connection string
   - `CLIENT_URL` = your frontend URL (add after Step 4, then redeploy)
4. Deploy. Visiting the service URL should show `{"message":"Notes API is running"}`.

Render sets `PORT` automatically.

### Step 4 – Deploy the frontend (Render Static Site)

1. Click **New → Static Site** and pick the same repo.
2. Settings:
   - **Root Directory:** `frontend`
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
3. Add environment variable:
   - `VITE_API_URL` = your backend URL from Step 3 (no trailing slash)
4. Under **Redirects/Rewrites**, add a rewrite: source `/*`, destination `/index.html`.
5. Deploy.

### Step 5 – Connect them

Copy the frontend URL into the backend's `CLIENT_URL` variable and redeploy the backend so CORS allows requests from it. Open the frontend URL and add a note to test the full stack.

## Troubleshooting

- **CORS error in the browser** – `CLIENT_URL` doesn't exactly match the frontend URL (check `https://` and no trailing slash).
- **Backend fails to start** – check `DATABASE_URI` and that Atlas Network Access allows `0.0.0.0/0`.
- **First request is slow** – Render's free tier sleeps after inactivity and takes up to a minute to wake.
- **Frontend still calls localhost** – `VITE_API_URL` is read at build time; set it, then redeploy the static site.

## Technologies used

MongoDB Atlas, Mongoose, Express, Node.js, React, Vite, Render, Git and GitHub.

## Reference

Based on the tutorial "Deploy a Full Stack App - React, Node.js, Express, Mongo | MERN Tutorial" by Dave Gray on YouTube.
