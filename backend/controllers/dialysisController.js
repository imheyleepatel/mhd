const Dialysis = require('../models/Dialysis');

exports.list = async (req, res) => {
  const { q, from, to } = req.query;
  const filter = { user: req.user._id };
  if (from || to) filter.dialysisDate = {};
  if (from) filter.dialysisDate.$gte = new Date(from);
  if (to) filter.dialysisDate.$lte = new Date(to);
  if (q) filter.$or = [
    { hospitalName: new RegExp(q, 'i') },
    { notes: new RegExp(q, 'i') }
  ];
  const items = await Dialysis.find(filter).sort({ dialysisDate: -1 });
  res.json(items);
};

exports.create = async (req, res) => {
  const item = await Dialysis.create({ ...req.body, user: req.user._id });
  res.status(201).json(item);
};

exports.update = async (req, res) => {
  const item = await Dialysis.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id }, req.body, { new: true }
  );
  if (!item) return res.status(404).json({ message: 'Not found' });
  res.json(item);
};

exports.remove = async (req, res) => {
  const item = await Dialysis.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!item) return res.status(404).json({ message: 'Not found' });
  res.json({ message: 'Deleted' });
};

exports.get = async (req, res) => {
  const item = await Dialysis.findOne({ _id: req.params.id, user: req.user._id });
  if (!item) return res.status(404).json({ message: 'Not found' });
  res.json(item);
};
