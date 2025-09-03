const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const port = 3000;

// Example route
app.get('/', (req, res) => {
  res.send('Hello from Node.js app running on Kubernetes with Docker 🚀');
});

// Example with persistence (write/read from mounted volume)
const dataFile = path.join('/usr/src/app/data', 'counter.txt');

app.get('/count', (req, res) => {
  let count = 0;
  if (fs.existsSync(dataFile)) {
    count = parseInt(fs.readFileSync(dataFile, 'utf-8')) || 0;
  }
  count++;
  fs.writeFileSync(dataFile, count.toString());
  res.send(`This page has been visited ${count} times`);
});

app.listen(port, () => {
  console.log(`Node app listening at http://localhost:${port}`);
});
