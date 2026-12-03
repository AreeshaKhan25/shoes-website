const express = require('express');
const { getShoeBySlug, getAllShoes } = require('../data/shoes');

const router = express.Router();

// Individual shoe detail page
router.get('/:slug', (req, res) => {
  const shoe = getShoeBySlug(req.params.slug);
  if (!shoe) {
    return res.redirect('/');
  }

  const relatedShoes = getAllShoes().filter((item) => item.slug !== shoe.slug);

  return res.render('shoe-detail', {
    title: `${shoe.name} — STRIDELAB`,
    shoe,
    relatedShoes
  });
});

module.exports = router;
