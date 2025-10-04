const mongoose = require('mongoose');

const substanceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  // Alternative names or common misspellings to search for
  aliases: [{
    type: String,
    trim: true
  }],
  // 'High', 'Medium', 'Low'
  impact_level: {
    type: String,
    required: true,
    enum: ['High', 'Medium', 'Low'],
  },
  // The number of points to deduct from the base score
  penalty_points: {
    type: Number,
    required: true,
    min: 0,
  },
});

const Substance = mongoose.model('Substance', substanceSchema);
module.exports = Substance;