
const express = require('express');

//  Express app
const app = express();


const PORT = 3000;


app.get('/', (req, res) => {
  res.send('Welcome to Express.js Basics!');
});


app.get('/about', (req, res) => {
  res.send('This is the About page of our Express app.');
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
