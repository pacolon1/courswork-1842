module.exports = (app) => {
  const testResultCtrl = require('../controllers/testResultController');

  app.route('/test-results')
    .get(testResultCtrl.list_all_results)
    .post(testResultCtrl.create_result);
};
