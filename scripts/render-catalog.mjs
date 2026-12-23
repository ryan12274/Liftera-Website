import { products, ProductCard, Features, Header, ProductIntro, ProductGallery, Anatomy, FitFinder, Comparison } from './catalog.mjs';
import { money } from '../assets/js/cart-data.js';

// Read and write UTF-8 through the shell. No server imports or build step on Pages.
const product = products[0];
let html = '';
process.stdin.setEncoding('utf8');
for await (const chunk of process.stdin) html += chunk;
const home = html.includes('class="clean-home refined-home');
function block(name, markup) {
  const start = '<!-- catalog:' + name + ' -->';
  const end = '<!-- /catalog:' + name + ' -->';
  const a = html.indexOf(start), b = html.indexOf(end);
  if (a < 0 || b < a) throw Error('Missing block ' + name);
  html = html.slice(0,a) + start + '\n' + markup + '\n' + html.slice(b);
}
const page = process.argv[2] || (home ? 'index.html' : 'drop-chain.html');
block('header', Header(product,home,page));
if (home) {
  block('showcase', ProductCard(product) + '\n' + Features(product));
  block('anatomy', Anatomy(product));
  block('compare', Comparison(product));
} else if (page === 'size-guide.html') {
  block('finder', FitFinder(product));
} else if (page === 'drop-chain.html') {
  block('gallery', ProductGallery(product));
  block('intro', ProductIntro(product));
  block('price', '<strong>' + money(product.priceCents) + '</strong><span>USD</span>');
}
process.stdout.write(html.trimEnd() + '\n');
