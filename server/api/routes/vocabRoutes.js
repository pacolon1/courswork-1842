const vocabBuilder = require('../controllers/vocabController');
const testResult = require('../controllers/testResultController');

module.exports = app => {
  app
    .route('/words')
    .get(vocabBuilder.list_all_words)
    .post(vocabBuilder.create_a_word);

  app
    .route('/words/:wordId')
    .get(vocabBuilder.read_a_word)
    .put(vocabBuilder.update_a_word)
    .delete(vocabBuilder.delete_a_word);
  app
    .route('/test-results')
    .get(testResult.list_all_results)
    .post(testResult.create_result);
};
