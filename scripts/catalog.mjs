import { VARIANTS, money } from '../cart-data.js';

// Static presentation only. Checkout eligibility and prices remain server controlled.
export const products = [{
  slug: 'drop-chain', name: 'Drop Chain', category: 'Lifting belt attachment',
  variants: VARIANTS, priceCents: VARIANTS[0].priceCents,
  badges: ['Prototype shown'],
  tagline: 'Add weight. Keep your belt.',
  description: 'Turn your compatible lifting belt into a dip belt for weighted dips and pull-ups.',
  specs: {
    materials: 'Polypropylene webbing, chain, carabiners, and D-rings.',
    contents: 'Attachment only. Belt and weight plates not included.',
    fit: 'Tested with lever and standard belts. Fit varies by belt design.'
  },
  // Percent coordinates refer to the uncropped studio photograph.
  anatomy: [
    { id: 'webbing', title: 'Belt loop', x: 72, y: 24,
      copy: 'The black polypropylene strap wraps around your lifting belt. Check the fit against your buckle and belt shape.',
      href: '/size-guide#belt-fit', action: 'See the belt connection' },
    { id: 'clips', title: 'Carabiners', x: 46, y: 35,
      copy: 'The silver clips connect the chain to the D-rings at each end of the strap. Look for the two connection points on the prototype.',
      href: '/drop-chain#product-specifications', action: 'View materials and testing' },
    { id: 'chain', title: 'Chain', x: 41, y: 75,
      copy: 'The chain carries the plate below your belt during dips and pull-ups. The listed length includes the strap and hardware, too.',
      href: '/size-guide', action: 'Compare lengths' }
  ],
  images: [
    { src: 'media/prototype-studio.jpg', alt: 'Drop Chain attachment with black webbing and metal chain', label: 'Full attachment' },
    { src: 'media/belt-connection-800.webp', alt: 'Webbing looped around a lifting belt', label: 'Belt connection' },
    { src: 'media/prototype-detail.jpg', alt: 'Close view of the prototype hardware', label: 'Hardware' }
  ]
}];

const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const arrow = '<span aria-hidden="true">&rarr;</span>';
const price = p => '<b class="gear-price">' + money(p.priceCents) + '</b>';
const link = p => '/' + p.slug + '#physical-product';

// Compact cards have no IDs, forms, or shared gallery state.
export function ProductCard(p, featured = false) {
  const photo = p.images[0];
  if (!featured) return `<article class="gear-tile"><a href="/${p.slug}">
    <img src="${photo.src}" alt="${escape(photo.alt)}" width="1400" height="933" loading="lazy">
    <h3>${escape(p.name)}</h3>${price(p)}</a></article>`;
  return `<section class="showcase" id="products" aria-labelledby="brand-title">
  <div class="launch-copy">
    <p class="tech-label">${escape(p.category)}</p>
    <h1 id="brand-title">${escape(p.name).replace(' ', ' <br>')}<i>.</i></h1>
    <p class="launch-lead">${escape(p.tagline)}</p>
    <p class="launch-description">${escape(p.description)}</p>
    <div class="launch-actions"><a class="launch-buy" href="${link(p)}">Buy now ${price(p)} ${arrow}</a>
    <a class="film-link" href="#mission"><span aria-hidden="true"></span>See it in action</a></div>
  </div>
  <figure class="studio">
    <img id="drop-photo" src="${photo.src}" alt="${escape(photo.alt)}" width="1400" height="933" fetchpriority="high">
    <figcaption><div class="drop-thumbnails" aria-label="Product photos" hidden>
    ${p.images.map((img,i) => `<button type="button" aria-pressed="${i===0}" aria-label="${escape(img.label)}" data-photo="${img.src}" data-alt="${escape(img.alt)}"><img src="${img.src}" width="72" height="52" alt=""></button>`).join('\n    ')}
    </div><small>${p.badges.map(escape).join(' / ')}. Final design may change.</small></figcaption>
  </figure>
</section>`;
}

export function Features(p) {
  const [full, belt, detail] = p.images;
  return `<section id="features" class="engineering" aria-labelledby="feature-title">
  <h2 id="feature-title">Built for weighted reps<i>.</i></h2>
  <div class="parts">
    <article><img src="${belt.src}" alt="${escape(belt.alt)}" loading="lazy" width="800" height="1067">
      <div><span>01 / Compatibility</span><h3>Keep your belt</h3><p>${escape(p.specs.fit)}</p><a href="/size-guide#belt-fit">Check belt fit ${arrow}</a></div></article>
    <article id="specs"><div><span>02 / Overall length</span><h3>${p.variants.map(v => escape(v.length.replace(' overall',''))).join(' <i>/</i> ')}</h3>
      <p>Includes chain and hardware. Choose by attachment length, not waist size.</p><a href="/size-guide#find-size">Find your size ${arrow}</a></div></article>
    <article><img src="${detail.src}" alt="${escape(detail.alt)}" loading="lazy" width="600" height="400">
      <div><span>03 / Materials</span><h3>Hardware</h3><p>${escape(p.specs.materials)}</p><a href="#anatomy">Explore the hardware ${arrow}</a></div></article>
  </div>
  <p class="kit-note">${escape(p.specs.contents)}</p>
</section>`;
}

export function Header(p, home, page = '') {
  const secondary = !home && page !== 'drop-chain.html';
  const nav = [['Features',home?'#features':'/index.html#features'],['Specs',home?'#specs':(secondary?'/drop-chain':'')+'#product-specifications'],['FAQ',home?'#faq':(secondary?'/drop-chain':'')+'#product-faq'],['About us','about.html'],['Contact','contact.html']]
    .map(([name,url]) => `<a href="${url}"${url===page?' aria-current="page"':''}>${name}</a>`).join('');
  const target = home || secondary ? link(p) : '#physical-product';
  return `<header class="site-header editorial-header">
  <a class="brand" href="index.html"><img src="lifteralogo.svg?v=5" width="1260" height="390" alt="LIFTERA home"></a>
  <nav aria-label="Main navigation">${nav}</nav>
  <a class="launch-buy top-buy" href="${target}">Buy now ${arrow}</a>
  <details class="mobile-menu"><summary>Menu</summary><nav aria-label="Mobile navigation">${nav}</nav></details>
</header>
${secondary ? '' : `<aside class="mobile-buy" aria-label="Purchase options"><strong>${escape(p.name)}</strong>${price(p)}<a class="launch-buy" href="${target}">Buy now ${arrow}</a></aside>`} `;
}

export function ProductIntro(p) {
  return `<p class="eyebrow">${escape(p.category)}</p>
<h1 id="drop-title">${escape(p.name)}<i>.</i></h1>
<p class="trade-tagline">${escape(p.tagline)}</p>
<p class="drop-description">${escape(p.description)}</p><p class="drop-included">${escape(p.specs.contents)}</p>
<noscript><p class="drop-included">${p.variants.map(v => escape(v.name + ': ' + v.length)).join('. ')}. <a href="/size-guide">Size &amp; fit guide</a>.</p></noscript>`;
}


// Reuses the existing photo handler. Keep a single full gallery per page.
export function ProductGallery(p) {
  const first = p.images[0];
  return `<figure class="drop-main-photo">
<img id="drop-photo" src="${first.src}" width="1400" height="933" fetchpriority="high" decoding="async" alt="${escape(first.alt)}">
<figcaption><strong>${p.badges.map(escape).join(' / ')}.</strong> Final design may change.</figcaption>
</figure>
<div class="drop-thumbnails" aria-label="Product photos" hidden>
${p.images.slice(0,2).map((img,i) => `<button type="button" aria-pressed="${i===0}" data-photo="${img.src}" data-alt="${escape(img.alt)}"><img src="${img.src}" alt="" width="100" height="75"><span>${escape(img.label)}</span></button>`).join('\n')}
</div>`;
}

// Native anchors keep every detail reachable without scripts or motion.
export function Anatomy(p) {
  if (!p.anatomy?.length) return '';
  const photo = p.images[0];
  const number = i => String(i+1).padStart(2,'0');
  return `<section id="anatomy" aria-labelledby="anatomy-heading">
  <div class="anatomy-frame">
    <p class="tech-label">${escape(p.name)} / Prototype</p>
    <h2 id="anatomy-heading">Inside the build<i>.</i></h2>
    <div class="anatomy-map">
      <img src="${photo.src}" alt="${escape(photo.alt)}" width="1400" height="933" loading="lazy">
      ${p.anatomy.map((part,i)=>`<a class="part-pin" style="left:${part.x}%;top:${part.y}%" href="#part-${part.id}" aria-label="${number(i)}. ${escape(part.title)}">${number(i)}</a>`).join('\n      ')}
    </div>
  </div>
  <div class="anatomy-notes">
    ${p.anatomy.map((part,i)=>`<article tabindex="-1" id="part-${part.id}">
      <span>${number(i)} / ${number(p.anatomy.length-1)}</span>
      <h3>${escape(part.title)}</h3><p>${escape(part.copy)}</p>
      <a href="${part.href}">${escape(part.action)} ${arrow}</a>
    </article>`).join('\n    ')}
  </div>
</section>`;
}

// Build static fit guidance from the same variant labels and lengths as the buy box.
export function FitFinder(p) {
  const format = v => escape(v.name + ' · ' + v.length);
  const heights = Array.from({length:24}, (_,i) =>
    `<option value="${60+i}">${5+Math.floor(i/12)}′${i%12}″</option>`);
  return `<section class="fit-panel" id="find-size" aria-labelledby="fit-title">
  <div><p class="eyebrow">SIZE FINDER</p><h2 id="fit-title">Find your length.</h2>
    <p>Use your height as a starting point. Overall length includes the strap, hardware and chain. Your proportions and belt design also affect fit.</p>
    <a href="#belt-fit">Check the belt connection ${arrow}</a>
  </div>
  <div hidden data-fit-finder data-short="${format(p.variants[0])}" data-long="${format(p.variants[1])}"
    data-pending="Choose your height and belt fit above."
    data-needs-belt="You’ll need a compatible lifting belt. The attachment does not include one."
    data-check="Check with our team before choosing a size. Include your height and belt model.">
    <label for="fit-height">Your height</label>
    <select id="fit-height"><option value="">Select height</option><option value="other">Under 5′0″ or between sizes</option>${heights.join('')}<option value="84">7′0″ or taller</option></select>
    <label for="fit-belt">Have you checked your belt?</label>
    <select id="fit-belt"><option value="">Select belt fit</option><option value="confirmed">Yes, my belt is compatible</option><option value="unknown">I’m unsure about fit</option><option value="none">I don’t have a lifting belt</option></select>
    <output for="fit-height fit-belt" aria-live="polite"></output>
    <div><a href="/${p.slug}#physical-product">View sizes ${arrow}</a><a href="mailto:liftera.mn@mystma.org?subject=Drop%20Chain%20size%20and%20fit">Ask about fit</a></div>
  </div>
  <noscript><a href="#compare-sizes">See the height chart below</a></noscript>
</section>`;
}

export function Comparison(p) {
  return `<section class="belt-compare" id="compare" aria-labelledby="compare-heading">
  <p class="tech-label">Equipment guide</p>
  <h2 id="compare-heading">Which setup fits you<i>?</i></h2>
  <table aria-labelledby="compare-heading">
    <thead><tr><td></td><th scope="col">${escape(p.name)}</th><th scope="col">Traditional dip belt</th></tr></thead>
    <tbody>
      <tr><th scope="row">Belt</th><td>Uses your compatible lifting belt</td><td>Has its own waist belt</td></tr>
      <tr><th scope="row">In your bag</th><td>Add the attachment to your existing kit</td><td>Pack a separate belt for weighted reps</td></tr>
      <tr><th scope="row">Fit</th><td>Check the connection and choose a length</td><td>Check the belt and chain sizing for that model</td></tr>
    </tbody>
  </table>
  <a class="launch-buy" href="/size-guide#find-size">Find your size ${arrow}</a>
</section>`;
}
