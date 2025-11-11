
const express = require('express');
const app = express();


app.use(express.json());

// Set port
const PORT = 3000;


app.get('/', (req, res) => {
  res.send('This is a GET request - Welcome to Express Request & Response Demo!');
});


app.get('/user', (req, res) => {
  const name = req.query.name || 'Guest';
  res.send(`Hello ${name}, this is your profile page.`);
});


app.post('/register', (req, res) => {
  const { username, email } = req.body;
  res.json({
    message: 'User registered successfully!',
    data: { username, email },
  });
});


app.put('/update', (req, res) => {
  const { username, email } = req.body;
  res.json({
    message: 'User information updated!',
    data: { username, email },
  });
});


app.delete('/delete', (req, res) => {
  const { username } = req.body;
  res.json({
    message: `User ${username} deleted successfully!`,
  });
});


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
