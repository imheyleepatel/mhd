const User = require('../models/User');
const { signToken, cookieOpts } = require('../utils/token');

exports.register = async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) return res.status(400).json({ message: 'All fields required' });
  if (password.length < 6) return res.status(400).json({ message: 'Password must be at least 6 chars' });
  const exists = await User.findOne({ email: email.toLowerCase() });
  if (exists) return res.status(409).json({ message: 'Email already registered' });
  const user = await User.create({ name, email, password });
  const token = signToken(user._id);
  res.cookie('token', token, cookieOpts);
  res.status(201).json({ token, user: sanitize(user) });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email: (email || '').toLowerCase() });
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });
  const ok = await user.compare(password);
  if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
  const token = signToken(user._id);
  res.cookie('token', token, cookieOpts);
  res.json({ token, user: sanitize(user) });
};

exports.logout = async (_req, res) => {
  res.clearCookie('token');
  res.json({ message: 'Logged out' });
};

exports.me = async (req, res) => res.json({ user: sanitize(req.user) });

exports.forgot = async (req, res) => {
  // Stubbed: in production, generate reset token + email link.
  const { email } = req.body;
  const user = await User.findOne({ email: (email || '').toLowerCase() });
  // Always 200 to avoid user enumeration
  res.json({ message: user ? 'Reset instructions sent' : 'If the account exists, instructions were sent' });
};

function sanitize(u) {
  return {
    id: u._id, name: u.name, email: u.email,
    ckdStage: u.ckdStage, emergencyContact: u.emergencyContact,
    photo: u.photo, dob: u.dob
  };
}
