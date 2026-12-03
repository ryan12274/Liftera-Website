/* Native fragment links preserve history, keyboard focus and reduced-motion settings. */

/* Physical cart is separate from the VE marketplace. A failed load leaves normal navigation available. */
if (document.querySelector('.site-header')) import('./cart.js?v=20261203b').catch(() => {});

/* Scroll reveal + small interaction layer */
const revealTargets=document.querySelectorAll(
  '.statement,.section-heading,.product-card,.feature-grid,.steps,.about-panel,.safety-grid,.faq,.cta,.spec-table,.use-section,.product-intro'
);
revealTargets.forEach((el)=>el.classList.add('reveal'));

const staggerTargets=document.querySelectorAll('.feature-grid,.steps,.safety-grid,.spec-grid');
staggerTargets.forEach((el)=>el.classList.add('reveal-stagger'));

if('IntersectionObserver' in window){
  const revealObserver=new IntersectionObserver((entries,observer)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },{threshold:.12,rootMargin:'0px 0px -50px 0px'});
  document.querySelectorAll('.reveal,.reveal-stagger').forEach(el=>revealObserver.observe(el));
}else{
  document.querySelectorAll('.reveal,.reveal-stagger').forEach(el=>el.classList.add('is-visible'));
}

/* Collapse the mobile menu after choosing a destination. */
document.querySelectorAll('.mobile-menu').forEach(menu=>{
 menu.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{menu.open=false;}));
 menu.addEventListener('keydown',event=>{if(event.key==='Escape'){menu.open=false;menu.querySelector('summary').focus();}});
});


/* Progressive scroll motion. Content remains visible without JavaScript. */
(() => {
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 const targets=document.querySelectorAll('.prototype-gallery-heading,.prototype-media-grid figure,.stage-grid,.editorial-list article,.process-grid>div,.proof-grid,.editorial-cta,.about-mission,.chief-card,.contact-primary,.contact-location,.support-link-grid>a,.support-section,.support-callout,.brand-values article,.brand-section-heading,.brand-product-card,.brand-purpose>h2,.journey-list>li');
 if(reduced.matches||!('IntersectionObserver' in window))return;
 const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}});
 },{threshold:.06,rootMargin:'0px 0px -20px 0px'});
 targets.forEach(el=>{el.classList.add('store-reveal');observer.observe(el);});
 reduced.addEventListener('change',event=>{if(event.matches){observer.disconnect();targets.forEach(el=>el.classList.add('is-visible'));}});
})();
