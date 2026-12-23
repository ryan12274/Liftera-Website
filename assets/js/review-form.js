(() => {
 const form=document.getElementById('review-form');
 if(!form)return;
 const fields=document.getElementById('review-fields'),availability=document.getElementById('review-service-status'),status=document.getElementById('review-form-status');
 let widget,securityPromise,busy=false,testMode=false;
 const bodyField=document.getElementById('review-body');
 const confirmation=document.getElementById('review-confirmation');
 const showConfirmation=(designPreview=false)=>{
  form.hidden=true;availability.hidden=true;
  document.body.classList.add('review-submitted');
  document.title='Review received | LIFTERA';
  const intro=document.getElementById('review-intro');
  intro.querySelector('.eyebrow').textContent='LIFTERA / THANK YOU';
  const title=document.getElementById('review-page-title');
  title.replaceChildren();
  for(const line of ['Your feedback.','Our next step.']){const span=document.createElement('span');span.textContent=line;title.append(span);}
  intro.querySelector('p:last-child').textContent='Thanks for taking the time to help us build better.';
  const breadcrumb=document.querySelector('.support-breadcrumb [aria-current="page"]');if(breadcrumb)breadcrumb.textContent='Review received';
  const notice=document.getElementById('review-receipt-environment');
  if(testMode){notice.hidden=false;notice.textContent=designPreview?'Design preview only. No review was submitted or approved by opening this screen.':'Preview test review. This submission stays separate from live customer reviews.';}
  if(designPreview){confirmation.querySelector('.review-receipt-status').lastChild.textContent='Example: saved · awaiting approval';document.title='Thank-you design preview | LIFTERA';}
  confirmation.hidden=false;confirmation.focus({preventScroll:true});
  window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 };
 const security=()=>{
  if(securityPromise)return securityPromise;
  securityPromise=new Promise((resolve,reject)=>{
   const timeout=setTimeout(()=>{securityPromise=null;reject(Error('The security check took too long. Please reload and try again.'));},20000);
   const ready=()=>{
    try{if(widget===undefined)widget=window.turnstile.render('#review-turnstile',{sitekey:'0x4AAAAAAF1OpIwAiZ1GFxTO',action:'review',theme:'dark',size:'compact'});clearTimeout(timeout);resolve();}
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
   if(!response.ok)throw Error('The review form is temporarily unavailable. Please try again later or email liftera.mn@mystma.org.');
   const data=await response.json();testMode=!!data.testMode;
   if(testMode&&/^(preview|[a-f0-9]{8})\.lifterashop\.pages\.dev$/.test(location.hostname)&&new URLSearchParams(location.search).get('preview')==='thanks'){showConfirmation(true);return;}
   availability.textContent=data.testMode?'Preview form: test submissions stay separate from live customer reviews.':'Drop Chain review · No email address required.';
   fields.disabled=false;
  }catch(error){availability.textContent=error.name==='TimeoutError'?'The review form took too long to connect. Please reload or email liftera.mn@mystma.org.':error.message;}
 };
 form.addEventListener('focusin',()=>security().catch(error=>status.textContent=error.message),{once:true});
 form.addEventListener('submit',async event=>{
  event.preventDefault();if(busy||!form.reportValidity())return;
  const length=bodyField.value.trim().length;
  if(length<20){status.textContent='Please write at least 20 characters, excluding spaces at the beginning or end. You have entered '+length+'.';bodyField.focus();return;}
  busy=true;const button=form.querySelector('button[type=submit]');button.disabled=true;status.textContent='Preparing your review…';
  try{
   await security();const token=window.turnstile.getResponse(widget);
   if(!token){status.textContent='Complete the security check, then submit your review.';return;}
   const values=new FormData(form);status.textContent='Submitting your review…';
   const response=await fetch('/api/reviews',{method:'POST',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(20000),body:JSON.stringify({displayName:values.get('displayName'),rating:Number(values.get('rating')),body:values.get('body'),experience:values.get('experience'),providedSample:values.get('providedSample')==='on',consent:values.get('consent')==='on',website:values.get('website'),token})});
   const data=await response.json();
   if(!response.ok)throw Error(data.message||'Your review could not be saved. Please try again.');
   showConfirmation();
  }catch(error){status.textContent=error.name==='TimeoutError'?'The connection timed out. Your review may have arrived. Retrying the same review will not add a duplicate.':error.message||'We could not connect. Please try again.';}
  finally{if(widget!==undefined&&window.turnstile)window.turnstile.reset(widget);button.disabled=false;busy=false;}
 });
 checkService();
})();
