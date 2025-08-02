const mongoose = require('mongoose');
const TestResult = mongoose.model('TestResult');

exports.list_all_results = async (req, res) => {
  const results = await TestResult.find().sort({ createdAt: -1 });
  res.json(results);
};

exports.create_result = async (req, res) => {
  const newResult = new TestResult(req.body);
  const saved = await newResult.save();
  res.json(saved);
};
