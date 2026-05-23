const mongoose = require('mongoose');
const waterSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  date: { type: Date, default: Date.now },
  amount: { type: Number, required: true } // ml
}, { timestamps: true });
module.exports = mongoose.model('Water', waterSchema);
