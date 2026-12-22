require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');
const tickets = require('./routes/tickets');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/tickets', tickets);
app.use((error, req, res, next) => {
  if (error.name === 'ValidationError' || error.name === 'CastError') return res.status(400).json({ message: error.message });
  if (error instanceof SyntaxError && error.status === 400) return res.status(400).json({ message: 'Invalid JSON' });
  console.error(error);
  res.status(500).json({ message: 'Something went wrong on the server.' });
});
app.use(express.static(path.join(__dirname, '../client/dist')));

const port = process.env.PORT || 5001;
mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ticket_tracker', { serverSelectionTimeoutMS: 5001 })
  .then(() => app.listen(port, () => console.log(`Server running at http://localhost:${port}`)))
  .catch((error) => { console.error('Could not connect to MongoDB:', error.message); process.exit(1); });
