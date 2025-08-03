const express = require('express');
const app = express();
const db=require('./db');
const PORT = 3000;
const bodyParser = require('body-parser');
app.use(bodyParser.json());

// Routes
app.use('/person', require('./routes/personRoutes'));
app.use('/menu', require('./routes/menuItemRoutes'));

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

