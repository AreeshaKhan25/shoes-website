const express = require('express');
const { getAllShoes } = require('../data/shoes');

const router = express.Router();

// Landing page
router.get('/', (req, res) => {
  const shoes = getAllShoes();
  res.render('landing', {
    title: 'STRIDELAB — Modern Footwear Collection',
    shoes
  });
});

// Redirect common entry aliases to the landing page
router.get(['/landing', '/home', '/index'], (req, res) => {
  res.redirect('/');
});

module.exports = router;
