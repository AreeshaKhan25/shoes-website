const shoes = [
  {
    id: 1,
    slug: 'aero-pulse-x1',
    name: 'Aero Pulse X1',
    category: 'Performance Running',
    tagline: 'Engineered propulsion with featherlight nitrogen cushioning.',
    price: 165,
    rating: 4.9,
    reviews: 214,
    badge: 'Best Seller',
    accent: '#ff5a36',
    image: '/images/shoe-aero-pulse.jpg',
    slideHeadline: 'Run Beyond Weight.',
    slideSubtext:
      'Dual-density nitrogen foam meets breathable kinetic knit for effortless daily miles and race-day speed.',
    description:
      'The Aero Pulse X1 is built for runners chasing responsive energy return without sacrificing plush impact protection. Its sculpted rocker geometry propels every stride forward while the seamless engineered mesh upper locks in cool airflow.',
    colors: ['Obsidian / Electric Coral', 'Midnight / Ice', 'Graphite / Volt'],
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    specs: [
      { label: 'Weight', value: '228 g (Men’s 9)' },
      { label: 'Heel-to-Toe Drop', value: '8 mm' },
      { label: 'Midsole', value: 'NitroCore™ Dual-Foam' },
      { label: 'Upper', value: '3D AeroWeave Mesh' }
    ]
  },
  {
    id: 2,
    slug: 'urban-drift-low',
    name: 'Urban Drift Low',
    category: 'Everyday Court',
    tagline: 'Minimalist full-grain leather crafted for all-day city movement.',
    price: 140,
    rating: 4.8,
    reviews: 178,
    badge: 'New Arrival',
    accent: '#4a7c59',
    image: '/images/shoe-urban-drift.jpg',
    slideHeadline: 'Tailored For The Street.',
    slideSubtext:
      'Supple chalk leather, muted sage suede accents, and a natural gum sole designed to elevate every outfit.',
    description:
      'Clean court heritage reimagined with modern ergonomic comfort. The Urban Drift Low pairs tumbled full-grain leather with a contoured memory-foam footbed and durable stitched cupsole construction so your feet stay fresh from morning coffee to late evening.',
    colors: ['Chalk / Sage / Gum', 'Triple Ivory', 'Bone / Espresso'],
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    specs: [
      { label: 'Upper', value: 'Italian Full-Grain Leather & Suede' },
      { label: 'Outsole', value: 'Natural Gum Rubber Cupsole' },
      { label: 'Lining', value: 'Breathable Micro-Pique' },
      { label: 'Footbed', value: 'Contoured Cloud-Gel Insole' }
    ]
  },
  {
    id: 3,
    slug: 'apex-trail-gtx',
    name: 'Apex Trail GTX',
    category: 'All-Terrain Trail',
    tagline: 'Waterproof grip and armored stability for rugged elevation.',
    price: 185,
    rating: 4.9,
    reviews: 142,
    badge: 'Trail Ready',
    accent: '#d97706',
    image: '/images/shoe-apex-trail.jpg',
    slideHeadline: 'Conquer Every Surface.',
    slideSubtext:
      'High-traction 5mm multi-directional lugs and ripstop weather shielding keep you planted on wet stone and steep switchbacks.',
    description:
      'Built for unpredictable weather and technical terrain, the Apex Trail GTX wraps your foot in abrasion-resistant ripstop mesh with a waterproof membrane. Beneath, an integrated rock plate and deep multi-directional lugs deliver unshakeable confidence on mud, gravel, and slick granite.',
    colors: ['Slate Navy / Sand / Amber', 'Charcoal / Olive', 'Clay / Obsidian'],
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    specs: [
      { label: 'Weight', value: '295 g (Men’s 9)' },
      { label: 'Lug Depth', value: '5 mm All-Terrain Grip' },
      { label: 'Protection', value: 'Waterproof Ripstop & Rock Plate' },
      { label: 'Drop', value: '6 mm' }
    ]
  }
];

function getAllShoes() {
  return shoes;
}

function getShoeBySlug(slug) {
  return shoes.find((shoe) => shoe.slug === slug) || null;
}

module.exports = {
  getAllShoes,
  getShoeBySlug
};
