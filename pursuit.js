/* Load the small, silent film only when its scene is in view or explicitly played. */
(() => {
 const scene=document.getElementById('mission'),video=document.getElementById('pursuit-video');
 if(!scene||!video)return;
 const button=scene.querySelector('.pursuit-motion-toggle'),label=button.querySelector('.pursuit-motion-label'),icon=button.querySelector('.pursuit-motion-icon');
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)'),connection=navigator.connection;
 let visible=false,manuallyPaused=false,playingRequest=false;
 const autoAllowed=()=>!reduced.matches&&!connection?.saveData&&!['slow-2g','2g'].includes(connection?.effectiveType);
 const update=()=>{label.textContent=video.paused?'Play film':'Pause film';icon.textContent=video.paused?'▶':'Ⅱ';scene.classList.toggle('pursuit-playing',!video.paused);};
 const play=async()=>{
  if(playingRequest||document.hidden)return;
  playingRequest=true;
  try{
   if(!video.getAttribute('src'))video.src=video.dataset.src;
   video.muted=true;
   await video.play();
   if(!visible||document.hidden)video.pause();
  }catch{update();}
  finally{playingRequest=false;}
 };
 video.controls=false;button.hidden=false;
 video.addEventListener('play',update);video.addEventListener('pause',update);video.addEventListener('error',()=>{label.textContent='Retry film';icon.textContent='▶';});
 button.addEventListener('click',()=>{
  if(!video.paused){manuallyPaused=true;video.pause();}
  else{manuallyPaused=false;play();}
 });
 const sync=()=>{
  if(visible&&!document.hidden&&!manuallyPaused&&autoAllowed())play();
  else video.pause();
 };
 if('IntersectionObserver' in window){
  if(!reduced.matches)scene.classList.add('pursuit-enhanced');
  const reveal=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting)){scene.classList.add('pursuit-active');reveal.disconnect();}
  },{threshold:.08});
  reveal.observe(scene);
  const playback=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();},{threshold:.35});
  playback.observe(video);
 }else{
  scene.classList.add('pursuit-active');visible=true;
 }
 reduced.addEventListener('change',()=>{if(reduced.matches)scene.classList.add('pursuit-active');sync();});
 connection?.addEventListener?.('change',sync);
 document.addEventListener('visibilitychange',sync);
 update();
})();
