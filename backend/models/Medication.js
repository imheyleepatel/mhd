const mongoose = require('mongoose');

const medicationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  name: { type: String, required: true },
  dosage: { type: String, default: '' },
  timings: [{ type: String }],          // ["Morning", "Night"]
  reminderTime: { type: String, default: '' }, // "08:00"
  notes: { type: String, default: '' },
  active: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Medication', medicationSchema);
