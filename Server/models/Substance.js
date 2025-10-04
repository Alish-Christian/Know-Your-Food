const mongoose = require('mongoose');

const substanceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  aliases: [{
    type: String,
    trim: true
  }],
  impact_level: {
    type: String,
    required: true,
    enum: ['High', 'Medium', 'Low'],
  },
  penalty_points: {
    type: Number,
    required: true,
    min: 0,
  },
});

const Substance = mongoose.model('Substance', substanceSchema);
module.exports = Substance;