const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const app = express();
const port = process.env.PORT || 3000;

// Set the view engine, tell express to use ejs
app.set('view engine', 'ejs');

// serve static files like CSS/Images from "public" folder
app.use(express.static('public'));

// Homepage route
app.get('/', (req, res) => {
  res.render('index'); // Load views/index.ejs
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
