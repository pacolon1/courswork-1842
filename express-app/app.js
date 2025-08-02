const express = require('express');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

app.post('/submit-name', (req, res) => {
  let name = req.body.firstName + ' ' + req.body.lastName;
  res.send(name + ' Submitted Successfully!');
});

app.listen(3000, () => {
  console.log('Node server is running...');
});
