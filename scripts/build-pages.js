const ejs = require('ejs');
const fs = require('fs');
const path = require('path');
const { getAllShoes } = require('../data/shoes');

const ROOT = path.resolve(__dirname, '..');
const VIEWS_DIR = path.join(ROOT, 'views');
const PUBLIC_DIR = path.join(ROOT, 'public');
const DIST_DIR = path.join(ROOT, 'dist-pages');

function copyDirRecursive(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function rewriteForStatic(html, basePrefix) {
  let out = html
    // Rewrite CSS, JS, and images
    .replace(/(href|src)="\/(css|js|images)\//g, `$1="${basePrefix}$2/`)
    // Rewrite internal links
    .replace(/href="\/"/g, `href="${basePrefix}index.html"`)
    .replace(/href="\/#([^"]+)"/g, `href="${basePrefix}index.html#$1"`)
    .replace(/href="\/login"/g, `href="${basePrefix}login.html"`)
    .replace(/href="\/signup"/g, `href="${basePrefix}signup.html"`)
    .replace(/href="\/shoes\/([a-z0-9-]+)"/g, `href="${basePrefix}shoes/$1.html"`);

  // Inject static mode config and static-auth.js right before </body>
  const staticBootstrap =
    `<script>window.STRIDELAB_STATIC = true; window.STRIDELAB_BASE = "${basePrefix}";</script>\n` +
    `  <script src="${basePrefix}js/static-auth.js"></script>\n</body>`;

  out = out.replace('</body>', staticBootstrap);
  return out;
}

async function renderPage(templateName, locals, outFilePath, basePrefix) {
  const templatePath = path.join(VIEWS_DIR, `${templateName}.ejs`);
  const html = await ejs.renderFile(templatePath, {
    currentUser: null,
    flash: null,
    errors: {},
    values: {},
    ...locals
  });
  const staticHtml = rewriteForStatic(html, basePrefix);
  fs.mkdirSync(path.dirname(outFilePath), { recursive: true });
  fs.writeFileSync(outFilePath, staticHtml, 'utf8');
}

async function build() {
  fs.rmSync(DIST_DIR, { recursive: true, force: true });
  fs.mkdirSync(DIST_DIR, { recursive: true });

  // Copy static assets (css, js, images)
  copyDirRecursive(PUBLIC_DIR, DIST_DIR);

  // Prevent GitHub Pages Jekyll from ignoring files/folders
  fs.writeFileSync(path.join(DIST_DIR, '.nojekyll'), '', 'utf8');

  const shoes = getAllShoes();

  // Root-level pages
  await renderPage(
    'landing',
    { title: 'STRIDELAB — Modern Footwear Collection', shoes, currentPath: '/' },
    path.join(DIST_DIR, 'index.html'),
    './'
  );
  await renderPage(
    'login',
    { title: 'Log In — STRIDELAB', currentPath: '/login' },
    path.join(DIST_DIR, 'login.html'),
    './'
  );
  await renderPage(
    'signup',
    { title: 'Sign Up — STRIDELAB', currentPath: '/signup' },
    path.join(DIST_DIR, 'signup.html'),
    './'
  );

  // Shoe detail pages
  for (const shoe of shoes) {
    const relatedShoes = shoes.filter((item) => item.slug !== shoe.slug);
    await renderPage(
      'shoe-detail',
      {
        title: `${shoe.name} — STRIDELAB`,
        shoe,
        relatedShoes,
        currentPath: `/shoes/${shoe.slug}`
      },
      path.join(DIST_DIR, 'shoes', `${shoe.slug}.html`),
      '../'
    );
  }

  // Fallback 404.html redirecting back to landing page
  const fallbackHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta http-equiv="refresh" content="0; url=/shoes-website/" />
  <title>Redirecting — STRIDELAB</title>
</head>
<body>
  <p>Redirecting to <a href="/shoes-website/">STRIDELAB Landing Page</a>...</p>
  <script>window.location.replace('/shoes-website/');</script>
</body>
</html>`;
  fs.writeFileSync(path.join(DIST_DIR, '404.html'), fallbackHtml, 'utf8');

  console.log(`Static GitHub Pages build generated in ${DIST_DIR}`);
}

build().catch((err) => {
  console.error(err);
  process.exit(1);
});
