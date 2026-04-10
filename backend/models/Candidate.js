const mongoose = require('mongoose');

const candidateSchema = new mongoose.Schema({
  name: String,
  party: String,
  image: String,   // ✅ NEW
  election: String, // ✅ NEW (like "College Election 2026")
  votes: { type: Number, default: 0 }
});

module.exports = mongoose.model('Candidate', candidateSchema);