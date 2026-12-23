/* Native fragment links preserve history, keyboard focus and reduced-motion settings. */

/* Physical cart is separate from the VE marketplace. A failed load leaves normal navigation available. */
if (document.querySelector('.site-header')) import('./cart.js?v=20261216a').catch(() => {});

/* Collapse the mobile menu after choosing a destination. */
document.querySelectorAll('.mobile-menu').forEach(menu=>{
 menu.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{menu.open=false;}));
 menu.addEventListener('keydown',event=>{if(event.key==='Escape'){menu.open=false;menu.querySelector('summary').focus();}});
});

/* Skip motion when content should be visible immediately. */
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
if (!reduced.matches && 'IntersectionObserver' in window) {
  document.querySelectorAll(
    '.statement,.section-heading,.product-card,.feature-grid,.steps,.about-panel,.safety-grid,.faq,.cta,.spec-table,.use-section,.product-intro'
  ).forEach((el)=>el.classList.add('reveal'));

  document.querySelectorAll('.feature-grid,.steps,.safety-grid,.spec-grid').forEach((el)=>el.classList.add('reveal-stagger'));

  const motionTargets=document.querySelectorAll(
    '.prototype-gallery-heading,.prototype-media-grid figure,.stage-grid,.editorial-list article,.process-grid>div,.proof-grid,.editorial-cta,.about-mission,.chief-card,.contact-primary,.contact-location,.support-link-grid>a,.support-section,.support-callout,.brand-values article,.brand-section-heading,.brand-product-card,.brand-purpose>h2,.journey-list>li'
  );
  const observer=new IntersectionObserver(entries=>{
    for (const {target,isIntersecting} of entries) {
      if (!isIntersecting) continue;
      target.classList.add('is-visible');
      observer.unobserve(target);
    }
  }, {threshold:.06,rootMargin:'0px 0px -20px 0px'});
  motionTargets.forEach(el=>el.classList.add('store-reveal'));
  const animated=document.querySelectorAll('.reveal,.reveal-stagger,.store-reveal');
  animated.forEach(el=>observer.observe(el));
  reduced.addEventListener('change',()=>{
    observer.disconnect();
    animated.forEach(el=>el.classList.add('is-visible'));
  },{once:true});
}
