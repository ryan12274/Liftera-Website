(() => {
 const panel=document.getElementById('reviews-panel');
 if(!panel)return;
 const summary=document.getElementById('reviews-summary'),list=document.getElementById('reviews-list'),more=document.getElementById('reviews-more');
 let page=0,loaded=false,busy=false;
 const showReview=review=>{
  const article=document.createElement('article'),rating=document.createElement('p'),heading=document.createElement('h3'),context=document.createElement('p'),body=document.createElement('p');
  rating.className='review-stars';rating.textContent='★'.repeat(review.rating)+'☆'.repeat(5-review.rating);rating.setAttribute('aria-label',review.rating+' out of 5 stars');
  heading.textContent=review.display_name;
  context.className='review-context';context.textContent=(review.experience==='prototype'?'Prototype / prelaunch experience':'Physical product experience')+(review.provided_sample?' · Free sample provided by LIFTERA':'');
  body.className='review-body';body.textContent=review.body;
  article.append(rating,heading,context,body);list.append(article);
 };
 const load=async()=>{
  if(busy)return;busy=true;more.disabled=true;summary.textContent='Loading reviews…';
  try{
   const response=await fetch('/api/reviews?page='+page,{signal:AbortSignal.timeout(15000)}),data=await response.json();
   if(!response.ok)throw Error('Reviews are temporarily unavailable. Please try again or email liftera.mn@mystma.org.');
   if(page===0)list.replaceChildren();
   data.reviews.forEach(showReview);loaded=true;
   document.getElementById('reviews-count').textContent=data.count?'('+data.count+')':'';
   summary.textContent=data.count?Number(data.average).toFixed(1)+' out of 5 · '+data.count+' '+(data.count===1?'review':'reviews'):'No reviews yet. Tried Drop Chain? Be the first to share your experience.';
   more.hidden=!data.hasMore;more.textContent='Load more reviews';page++;
  }catch(error){summary.textContent=error.name==='TimeoutError'?'Reviews took too long to load. Please try again.':error.message;more.hidden=false;more.textContent='Try loading reviews again';}
  finally{busy=false;more.disabled=false;}
 };
 panel.addEventListener('toggle',()=>{if(panel.open&&!loaded)load();});more.addEventListener('click',load);
 const reveal=()=>{if(location.hash==='#product-reviews'){panel.open=true;if(!loaded)load();}};
 window.addEventListener('hashchange',reveal);reveal();
})();
