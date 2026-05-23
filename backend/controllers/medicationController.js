const Medication = require('../models/Medication');

exports.list = async (req, res) => {
  const items = await Medication.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(items);
};
exports.create = async (req, res) => {
  const item = await Medication.create({ ...req.body, user: req.user._id });
  res.status(201).json(item);
};
exports.update = async (req, res) => {
  const item = await Medication.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id }, req.body, { new: true }
  );
  if (!item) return res.status(404).json({ message: 'Not found' });
  res.json(item);
};
exports.remove = async (req, res) => {
  const item = await Medication.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!item) return res.status(404).json({ message: 'Not found' });
  res.json({ message: 'Deleted' });
};
