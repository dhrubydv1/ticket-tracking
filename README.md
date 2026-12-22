# Ticketly — MERN Ticket Tracker

A ticket-raising platform inspired by the GeeksforGeeks MERN project. Create, edit, delete, search, and filter tickets by status and priority. Tickets are stored in MongoDB.

## Requirements

- Node.js 18 or newer and npm
- A running MongoDB server (local or MongoDB Atlas)

## Run locally

1. Install packages: `npm install`
2. Copy `.env.example` to `.env`. Set `MONGODB_URI` if your MongoDB server uses a different address.
3. Start MongoDB, then run `npm run dev`.
4. Open the local URL printed by Vite (normally http://localhost:5173). The API runs on http://localhost:5001.

For a production build, run `npm run build` followed by `npm start`; Express serves the React build on port 5001. Set `PORT` to use another server port. If changing the port during development, update the Vite proxy in `client/vite.config.js` too.

## Project structure

- `client/src` — React interface and styles
- `server/models/Ticket.js` — Mongoose ticket schema
- `server/routes/tickets.js` — Express CRUD routes
- `server/index.js` — database connection and server

The API supports `GET /api/tickets`, `POST /api/tickets`, `PATCH /api/tickets/:id`, and `DELETE /api/tickets/:id`. This classroom example has no login; anyone with access to the server can change tickets.
