(() => {
 const form=document.getElementById('review-form');
 if(!form)return;
 const fields=document.getElementById('review-fields'),availability=document.getElementById('review-service-status'),status=document.getElementById('review-form-status');
 let widget,securityPromise,busy=false;
 const security=()=>{
  if(securityPromise)return securityPromise;
  securityPromise=new Promise((resolve,reject)=>{
   const timeout=setTimeout(()=>{securityPromise=null;reject(Error('The security check took too long. Please reload and try again.'));},20000);
   const ready=()=>{
    try{if(widget===undefined)widget=window.turnstile.render('#review-turnstile',{sitekey:'0x4AAAAAAF1OpIwAiZ1GFxTO',action:'review',theme:'dark',size:'flexible'});clearTimeout(timeout);resolve();}
    catch{clearTimeout(timeout);securityPromise=null;reject(Error('The security check could not start. Please reload and try again.'));}
   };
   if(window.turnstile){ready();return;}
   const script=document.createElement('script');script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';script.async=true;
   script.onload=ready;script.onerror=()=>{clearTimeout(timeout);script.remove();securityPromise=null;reject(Error('The security check could not load. Please reload and try again.'));};document.head.append(script);
  });return securityPromise;
 };
 const checkService=async()=>{
  try{
   const response=await fetch('/api/reviews',{signal:AbortSignal.timeout(15000)});
   if(!response.ok)throw Error('The review form is temporarily unavailable. Please try again later or email Liftera.mn@yahoo.com.');
   const data=await response.json();
   availability.textContent=data.testMode?'Preview form: test submissions stay separate from live customer reviews.':'Drop Chain review · No email address required.';
   fields.disabled=false;
  }catch(error){availability.textContent=error.name==='TimeoutError'?'The review form took too long to connect. Please reload or email Liftera.mn@yahoo.com.':error.message;}
 };
 form.addEventListener('focusin',()=>security().catch(error=>status.textContent=error.message),{once:true});
 form.addEventListener('submit',async event=>{
  event.preventDefault();if(busy||!form.reportValidity())return;
  busy=true;const button=form.querySelector('button[type=submit]');button.disabled=true;status.textContent='Preparing your review…';
  try{
   await security();const token=window.turnstile.getResponse(widget);
   if(!token){status.textContent='Complete the security check, then submit your review.';return;}
   const values=new FormData(form);status.textContent='Submitting your review…';
   const response=await fetch('/api/reviews',{method:'POST',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(20000),body:JSON.stringify({displayName:values.get('displayName'),rating:Number(values.get('rating')),body:values.get('body'),experience:values.get('experience'),providedSample:values.get('providedSample')==='on',consent:values.get('consent')==='on',website:values.get('website'),token})});
   const data=await response.json();
   if(!response.ok)throw Error(data.message||'Your review could not be saved. Please try again.');
   form.hidden=true;availability.hidden=true;const confirmation=document.getElementById('review-confirmation');confirmation.hidden=false;confirmation.focus();
  }catch(error){status.textContent=error.name==='TimeoutError'?'The connection timed out. Your review may have arrived. Retrying the same review will not add a duplicate.':error.message||'We could not connect. Please try again.';}
  finally{if(widget!==undefined&&window.turnstile)window.turnstile.reset(widget);button.disabled=false;busy=false;}
 });
 checkService();
})();
