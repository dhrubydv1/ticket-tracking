const express = require('express');
const mongoose = require('mongoose');
const Ticket = require('../models/Ticket');
const router = express.Router();
const fields = ['title', 'description', 'createdBy', 'status', 'priority'];

router.get('/', async (req, res, next) => {
  try { res.json(await Ticket.find().sort({ createdAt: -1 })); } catch (error) { next(error); }
});

router.post('/', async (req, res, next) => {
  try {
    const data = Object.fromEntries(fields.filter((key) => req.body[key] !== undefined).map((key) => [key, req.body[key]]));
    res.status(201).json(await Ticket.create(data));
  } catch (error) { next(error); }
});

router.patch('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid ticket ID' });
    const data = Object.fromEntries(fields.filter((key) => req.body[key] !== undefined).map((key) => [key, req.body[key]]));
    const ticket = await Ticket.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
    if (!ticket) return res.status(404).json({ message: 'Ticket not found' });
    res.json(ticket);
  } catch (error) { next(error); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid ticket ID' });
    const ticket = await Ticket.findByIdAndDelete(req.params.id);
    if (!ticket) return res.status(404).json({ message: 'Ticket not found' });
    res.json({ message: 'Ticket deleted' });
  } catch (error) { next(error); }
});

module.exports = router;
