const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const TestResultSchema = new Schema({
  correctAnswers: Number,
  totalQuestions: Number,
  score: Number,
  languageTested: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('TestResult', TestResultSchema);
