const mongoose = require('mongoose');
const moodSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  date: { type: Date, default: Date.now },
  mood: { type: String, enum: ['great','good','okay','low','rough'], required: true },
  note: { type: String, default: '' }
}, { timestamps: true });
module.exports = mongoose.model('Mood', moodSchema);
