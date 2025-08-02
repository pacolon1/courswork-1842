const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const TestResultSchema = new Schema({
  user: { type: String }, // hoặc ID nếu có hệ thống user
  correctAnswers: { type: Number, required: true },
  totalQuestions: { type: Number, required: true },
  score: { type: Number }, // phần trăm hoặc điểm
  languageTested: { type: String }, // eg: 'english', 'german', 'vietnamese'
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('TestResult', TestResultSchema);
