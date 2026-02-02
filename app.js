const express = require('express');
const session = require('express-session');
const SQLiteStore = require('connect-sqlite3')(session);
const weatherRoutes = require('./routes/weather');
const authRoutes = require('./routes/auth');
const db = require('./db');
require('dotenv').config();

const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public')); // Serve static files from the "public" directory

app.use(session({
  store: new SQLiteStore,
  secret: 'your-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 * 24 } // 1 day6
}));

app.use((req, res, next) => {
  if (!req.session.userId && !['/login', '/register'].includes(req.path)) {
    return res.redirect('/login');
  }
  next();
});

app.use('/', authRoutes);
app.use('/', weatherRoutes);

app.listen(5000, () => {
  console.log('Server started on http://localhost:5000');
});
