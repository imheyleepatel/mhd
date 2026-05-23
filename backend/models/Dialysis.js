const mongoose = require('mongoose');

const dialysisSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  dialysisDate: { type: Date, required: true },
  hospitalName: { type: String, default: '' },
  preWeight: { type: Number, required: true },
  postWeight: { type: Number, required: true },
  preBP: { type: String, default: '' },   // e.g. "140/90"
  postBP: { type: String, default: '' },
  fluidRemoved: { type: Number, default: 0 }, // liters
  duration: { type: Number, default: 0 },     // hours
  dialysisType: { type: String, enum: ['Hemodialysis', 'Peritoneal', 'Other'], default: 'Hemodialysis' },
  notes: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Dialysis', dialysisSchema);
