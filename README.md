# Vande Digital Academy

A responsive React and Express website for Vande Digital Academy. The project uses a Vite client, an Express API, and MongoDB for workshop and enquiry submissions.

## Run locally

1. Install Node.js 20 or newer and Docker Desktop.
2. Run `docker compose up -d mongodb` to start the local MongoDB service.
3. Copy `.env.example` to `server/.env`; it uses the local MongoDB URI by default. For deployment, set `MONGODB_URI` to your managed MongoDB connection string.
4. Run `npm install` from the project root.
5. Run `npm run dev` and open `http://localhost:5173`.

The client proxies `/api` requests to the Express server on port 5001. Production runs the server with `npm start`; build the client first with `npm run build`. The server serves `client/dist` when `NODE_ENV=production`.

## API

- `GET /api/health` — server and database status
- `GET /api/courses` — course catalog
- `POST /api/leads/workshop` — validated workshop registration
- `POST /api/leads/enquiry` — validated course or contact enquiry

Lead submissions are stored in MongoDB. The forms return a clear availability message if the database is not connected; set a valid `MONGODB_URI` before accepting registrations.

## Content and media

Course details, classroom photographs, and the three student showcase items are based on information published by Vande Digital Academy. Photos are served from the academy's existing WordPress media library. Update the catalog and social URLs in `client/src/data/siteData.js` when academy information changes.
# vande-digital-academy
