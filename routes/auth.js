const express = require('express');
const { findUserByEmail, createUser, verifyPassword } = require('../data/users');

const router = express.Router();

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NAME_REGEX = /^[a-zA-Z\s'-]{2,60}$/;
const PHONE_ALLOWED_REGEX = /^[+\d\s()-]{7,20}$/;

function validateSignupInput(body) {
  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim();
  const password = String(body.password || '');
  const confirmPassword = String(body.confirmPassword || '');
  const phone = String(body.phone || '').trim();

  const errors = {};

  if (!name) {
    errors.name = 'Full name is required.';
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters long.';
  } else if (!NAME_REGEX.test(name)) {
    errors.name = 'Name can only contain letters, spaces, hyphens, or apostrophes.';
  }

  if (!email) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  } else if (findUserByEmail(email)) {
    errors.email = 'An account with this email already exists.';
  }

  if (!password) {
    errors.password = 'Password is required.';
  } else if (password.length < 8) {
    errors.password = 'Password must be at least 8 characters.';
  } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
    errors.password = 'Password must include uppercase, lowercase, and a number.';
  }

  if (!confirmPassword) {
    errors.confirmPassword = 'Please confirm your password.';
  } else if (password !== confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  const digitsOnly = phone.replace(/\D/g, '');
  if (!phone) {
    errors.phone = 'Phone number is required.';
  } else if (!PHONE_ALLOWED_REGEX.test(phone) || digitsOnly.length < 10 || digitsOnly.length > 15) {
    errors.phone = 'Enter a valid phone number (10 to 15 digits).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    values: { name, email, phone }
  };
}

function validateLoginInput(body) {
  const email = String(body.email || '').trim();
  const password = String(body.password || '');
  const errors = {};

  if (!email) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!password) {
    errors.password = 'Password is required.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    values: { email }
  };
}

router.get('/login', (req, res) => {
  res.render('login', {
    title: 'Log In — STRIDELAB',
    errors: {},
    values: { email: '' }
  });
});

router.post('/login', (req, res) => {
  const { isValid, errors, values } = validateLoginInput(req.body);

  if (!isValid) {
    return res.status(400).render('login', {
      title: 'Log In — STRIDELAB',
      errors,
      values
    });
  }

  const user = findUserByEmail(values.email);
  if (!user || !verifyPassword(req.body.password, user.passwordHash)) {
    return res.status(401).render('login', {
      title: 'Log In — STRIDELAB',
      errors: { form: 'Invalid email or password. Try demo@stridelab.com / Stride123 or sign up.' },
      values
    });
  }

  req.session.user = {
    id: user.id,
    name: user.name,
    email: user.email
  };
  req.session.flash = {
    type: 'success',
    message: `Welcome back, ${user.name}! You are now logged in.`
  };

  return res.redirect('/');
});

router.get('/signup', (req, res) => {
  res.render('signup', {
    title: 'Sign Up — STRIDELAB',
    errors: {},
    values: { name: '', email: '', phone: '' }
  });
});

router.post('/signup', (req, res) => {
  const { isValid, errors, values } = validateSignupInput(req.body);

  if (!isValid) {
    return res.status(400).render('signup', {
      title: 'Sign Up — STRIDELAB',
      errors,
      values
    });
  }

  const newUser = createUser({
    name: values.name,
    email: values.email,
    phone: values.phone,
    password: req.body.password
  });

  req.session.user = {
    id: newUser.id,
    name: newUser.name,
    email: newUser.email
  };
  req.session.flash = {
    type: 'success',
    message: `Account created! Welcome to STRIDELAB, ${newUser.name}.`
  };

  return res.redirect('/');
});

router.post('/logout', (req, res) => {
  req.session.destroy(() => {
    res.redirect('/');
  });
});

module.exports = router;
