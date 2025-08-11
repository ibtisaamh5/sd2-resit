require('dotenv').config();
const express = require('express');
const mysql = require('mysql2/promise');
const path = require('path');

const app = express();
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || 'password',
  database: process.env.DB_NAME || 'sd2_example',
  waitForConnections: true,
  connectionLimit: 10,
});

app.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM students');
    res.render('index', { rows });
  } catch (err) {
    console.error(err);
    res.status(500).send('DB error');
  }
});

app.get('/students', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM students');
    res.render('index', { rows });
  } catch (err) {
    console.error(err);
    res.status(500).send('DB error');
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`App listening on ${port}`));
