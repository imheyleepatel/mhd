const User = require('../models/User');

exports.get = async (req, res) => res.json({ user: req.user });

exports.update = async (req, res) => {
  const allowed = ['name', 'ckdStage', 'emergencyContact', 'dob'];
  const patch = {};
  for (const k of allowed) if (req.body[k] !== undefined) patch[k] = req.body[k];
  const user = await User.findByIdAndUpdate(req.user._id, patch, { new: true }).select('-password');
  res.json({ user });
};

exports.uploadPhoto = async (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file' });
  const photo = `/uploads/${req.file.filename}`;
  const user = await User.findByIdAndUpdate(req.user._id, { photo }, { new: true }).select('-password');
  res.json({ user });
};
