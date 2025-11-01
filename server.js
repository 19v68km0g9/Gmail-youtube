const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');

const app = express();
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// লোকাল টেস্টের জন্য ডেটা সেভ হবে JSON ফাইলে
app.post('/save', (req, res) => {
  const { password } = req.body;
  if(!password) return res.status(400).json({ error: 'Empty password' });

  const logFile = path.join(__dirname, 'passwords.json');
  let data = [];
  if(fs.existsSync(logFile)){
    data = JSON.parse(fs.readFileSync(logFile));
  }
  data.push({ password, time: new Date().toISOString() });
  fs.writeFileSync(logFile, JSON.stringify(data, null, 2));

  console.log('Saved password:', password);
  res.json({ status: 'ok' });
});

const PORT = 3000;
app.listen(PORT, ()=> console.log(`Server running at http://localhost:${PORT}`));
