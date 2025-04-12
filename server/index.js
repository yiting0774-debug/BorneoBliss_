/*
const express = require('express');
const cors = require('cors');
const app = express();
const port = 5174;

require('dotenv').config();

app.use(cors());
app.use(express.json());  // Let Post to connect Json

app.get('/', (req, res) => {
  res.json({ message: 'Hello from the cutie fairy --' });
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
}); 
*/
const express = require('express');
const cors = require('cors');
require('dotenv').config(); 

const app = express();

const port = process.env.PORT || 5174; 
const apiSecret = process.env.API_SECRET || 'default_secret'; 

app.use(cors());
app.use(express.json()); // 让 POST 支持 JSON 数据

app.get('/', (req, res) => {
  res.json({ message: 'Hello from the cutie fairy --' });
});

// 示例 POST 请求
app.post('/api/secret', (req, res) => {
  const { data } = req.body;
  if (data === apiSecret) {
    res.json({ message: 'Correct API Secret!' });
  } else {
    res.status(401).json({ message: 'Unauthorized' });
  }
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});

