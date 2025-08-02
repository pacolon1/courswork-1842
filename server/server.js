const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
global.Vocab = require('./api/models/vocabModel');
global.TestResult = require('./api/models/testResultModel');
require('./api/models/testResultModel');
const routes = require('./api/routes/vocabRoutes');
const testResultRoutes = require('./api/routes/testResultRoutes');

//mongoose.Promise = global.Promise;
mongoose.connect('mongodb+srv://Manhne1803:Manh18032004@fgwwed2.yitnwnq.mongodb.net/?retryWrites=true&w=majority&appName=FGWWed2', 
  { useNewUrlParser: true }
);
const port = process.env.PORT || 3000;
const app = express();
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

routes(app);
testResultRoutes(app);
app.use((req, res) => {
  res.status(404).send({ url: `${req.originalUrl} not found` });
});
app.listen(port);

console.log(`Server started on port ${port}`);

