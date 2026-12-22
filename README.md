# Ticketly — MERN Ticket Tracker

A ticket-raising platform inspired by the GeeksforGeeks MERN project. Create, edit, delete, search, and filter tickets by status and priority. Tickets are stored in MongoDB.

## Requirements

- Node.js 18 or newer and npm
- A running MongoDB server (local or MongoDB Atlas)

## Run locally

1. Start your MongoDB server and keep it running. The default connection is `mongodb://127.0.0.1:27017/ticket_tracker`.
2. Open a terminal in this project folder and install the dependencies:

   ```bash
   npm install
   ```

3. If your MongoDB connection is different, copy `.env.example` to `.env` and update `MONGODB_URI`. A `.env` file is optional when using the default local connection.
4. Start the React frontend and Express backend:

   ```bash
   npm run dev
   ```

5. Keep the terminal open and visit the Local URL printed by Vite, normally http://localhost:5173. The API runs on http://localhost:5001.

If the browser says the connection was refused, check that `npm run dev` is still running and use the exact Local URL shown in the terminal. Port 5501 may show a directory listing from a separate static server; it does not run this React application. If the app cannot load tickets, check that MongoDB is running and that the backend has connected successfully. Press `Ctrl+C` in the terminal to stop the app.

For a production build, run `npm run build` followed by `npm start`; Express serves the React build on port 5001. Set `PORT` to use another server port. If changing the port during development, update the Vite proxy in `client/vite.config.js` too.

## Project structure

- `client/src` — React interface and styles
- `server/models/Ticket.js` — Mongoose ticket schema
- `server/routes/tickets.js` — Express CRUD routes
- `server/index.js` — database connection and server

The API supports `GET /api/tickets`, `POST /api/tickets`, `PATCH /api/tickets/:id`, and `DELETE /api/tickets/:id`. This classroom example has no login; anyone with access to the server can change tickets.
