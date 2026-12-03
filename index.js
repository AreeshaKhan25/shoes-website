const express = require('express');
const path = require('path');
const session = require('express-session');

const indexRoutes = require('./routes/index');
const authRoutes = require('./routes/auth');
const shoesRoutes = require('./routes/shoes');

const app = express();
const PORT = process.env.PORT || 3000;

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'stridelab-local-dev-secret-key',
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      maxAge: 1000 * 60 * 60 * 24 // 24 hours
    }
  })
);

// Expose user session & one-time flash messages to all EJS templates
app.use((req, res, next) => {
  res.locals.currentUser = req.session.user || null;
  res.locals.flash = req.session.flash || null;
  delete req.session.flash;
  res.locals.currentPath = req.path;
  next();
});

// Routes
app.use('/', indexRoutes);
app.use('/', authRoutes);
app.use('/shoes', shoesRoutes);

// Redirect any unknown route back to the landing page
app.use((req, res) => {
  res.redirect('/');
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`STRIDELAB server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
