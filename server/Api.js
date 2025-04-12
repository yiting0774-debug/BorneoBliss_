const express = require('express');
const cors = require('cors');
const app = express();
const port = 5174;

app.use(cors());

app.get('/', (req, res) => {
  res.send(`
    <html>
      <head><title>Backend Page</title></head>
      <body>
        <h1>Hello from  YI !</h1>
      </body>
    </html>
  `);
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
