const Water = require('../models/Water');

exports.list = async (req, res) => {
  const since = new Date(); since.setDate(since.getDate() - 14);
  const items = await Water.find({ user: req.user._id, date: { $gte: since } }).sort({ date: 1 });
  res.json(items);
};
exports.add = async (req, res) => {
  const item = await Water.create({ user: req.user._id, amount: req.body.amount, date: req.body.date || new Date() });
  res.status(201).json(item);
};
exports.remove = async (req, res) => {
  await Water.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  res.json({ message: 'Deleted' });
};
