const Mood = require('../models/Mood');

exports.list = async (req, res) => {
  const since = new Date(); since.setDate(since.getDate() - 30);
  const items = await Mood.find({ user: req.user._id, date: { $gte: since } }).sort({ date: 1 });
  res.json(items);
};
exports.add = async (req, res) => {
  const item = await Mood.create({ user: req.user._id, mood: req.body.mood, note: req.body.note, date: req.body.date || new Date() });
  res.status(201).json(item);
};
