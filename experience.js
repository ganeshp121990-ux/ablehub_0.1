(() => {
 const root=document.documentElement;
 const reduced=()=>root.classList.contains('reduced-motion')||matchMedia('(prefers-reduced-motion: reduce)').matches;
 // Animate entering sections once; no hidden starting state, parallax or endlessly moving elements.
 const elements=[...document.querySelectorAll('.hero-copy,.hero-visual,.section-head,.explorer,.community-photo,.community-copy,.opportunity,.inclusive-inner>div,.support-intro,.faq,.get-app,.appear,.help-card,.quick-card')];
 if('IntersectionObserver' in window){
   const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){if(!reduced())e.target.classList.add('reveal-in');observer.unobserve(e.target)}})},{threshold:.08});
   elements.forEach(el=>observer.observe(el));
 }
 document.querySelectorAll('[data-mode]').forEach(b=>b.addEventListener('click',()=>{
   const quick=b.dataset.mode==='quick', q=document.getElementById('quick-policy'),f=document.getElementById('full-policy');
   if(!q||!f)return;
   q.hidden=!quick;f.hidden=quick;
   document.querySelectorAll('.mode-btn').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.mode===b.dataset.mode)));
   if(!b.classList.contains('mode-btn'))document.querySelector('.mode-btn[data-mode="full"]').focus();
 }));
 document.querySelectorAll('[data-print]').forEach(b=>b.addEventListener('click',()=>window.print()));
 const sections=[...document.querySelectorAll('.policy-section')], links=[...document.querySelectorAll('.policy-sidebar nav a')];
 if(sections.length&&'IntersectionObserver' in window){
   const navObserve=new IntersectionObserver(entries=>{
     entries.filter(e=>e.isIntersecting).forEach(e=>{links.forEach(a=>{const current=a.hash==='#'+e.target.id;a.classList.toggle('active',current);if(current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})})
   },{rootMargin:'-135px 0px -65% 0px',threshold:0});
   sections.forEach(s=>navObserve.observe(s));
 }
 const search=document.getElementById('help-search');
 if(search){
   const articles=[...document.querySelectorAll('.help-article')], filters=[...document.querySelectorAll('.filter-pill')], cards=[...document.querySelectorAll('.help-card')], status=document.getElementById('search-status'), empty=document.getElementById('no-results'), expand=document.getElementById('expand-help');
   let category='All';
   function render(){
     const query=search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
     let count=0;
     articles.forEach(a=>{
       const show=(category==='All'||a.dataset.category===category)&&query.every(word=>a.textContent.toLowerCase().includes(word));
       a.hidden=!show;if(show)count++;
     });
     filters.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===category)));
     cards.forEach(b=>b.classList.toggle('active',b.dataset.topic===category));
     empty.hidden=count!==0;expand.disabled=count===0;expand.textContent='Expand visible answers';
     status.textContent='Showing '+count+' of '+articles.length+' help article'+(articles.length===1?'':'s')+(category==='All'?'':' in '+category);
   }
   search.addEventListener('input',render);
   document.getElementById('clear-search').addEventListener('click',()=>{search.value='';category='All';render();search.focus()});
   filters.forEach(b=>b.addEventListener('click',()=>{category=b.dataset.filter;render()}));
   cards.forEach(b=>b.addEventListener('click',()=>{category=b.dataset.topic;search.value='';render();document.getElementById('help-articles').scrollIntoView({behavior:reduced()?'auto':'smooth',block:'start'})}));
   expand.addEventListener('click',()=>{const visible=articles.filter(a=>!a.hidden), allOpen=visible.every(a=>a.open);visible.forEach(a=>a.open=!allOpen);expand.textContent=allOpen?'Expand visible answers':'Collapse visible answers'});
   articles.forEach(a=>a.addEventListener('toggle',()=>{const v=articles.filter(x=>!x.hidden);expand.textContent=v.length&&v.every(x=>x.open)?'Collapse visible answers':'Expand visible answers'}));
   function openHash(){const id=location.hash.slice(1);const match=articles.find(a=>a.id===id);if(match){category='All';search.value='';render();match.open=true;match.scrollIntoView({behavior:'auto',block:'start'})}}
   render();openHash();window.addEventListener('hashchange',openHash);
 }
 const topic=document.getElementById('request-topic');
 if(topic){
   const choices={
     support:['support@ablehub.com.au','Include a brief explanation and your preferred way to be contacted once the channel is operational.','Account or technical help'],
     events:['support@ablehub.com.au','Describe the event name and your question. Contact the event organiser for independent event cancellation or refunds.','Events and registrations'],
     provider:['support@ablehub.com.au','Describe the directory listing or provider registration question without sending identity documents.','Provider directory'],
     privacy:['privacy@ablehub.com.au','Describe whether the enquiry is about access, correction, deletion or privacy. Do not include private information in this preview.','Privacy or account deletion'],
     safety:['safety@ablehub.com.au','For emergencies call 000. Use app reporting when available; do not copy private conversations into this preview.','Safety or report a concern'],
     complaints:['complaints@ablehub.com.au','Explain the general issue and preferred outcome using fictional example details only.','Complaint or feedback']
   };
   let example='';
   const status=document.getElementById('contact-status'), fallback=document.getElementById('copy-fallback');
   function update(){
     const [address,guidance,title]=choices[topic.value];
     document.getElementById('request-address').textContent=address;
     document.getElementById('request-guidance').textContent=guidance;
     example='Subject: '+title+' — example only\n\nHello AbleHub team,\nI would like help with '+title.toLowerCase()+'.\n[Describe your question using non-sensitive details.]\nThank you.';
     status.textContent='A sample only. Nothing is submitted.';fallback.hidden=true;
   }
   topic.addEventListener('change',update);update();
   document.getElementById('copy-example').addEventListener('click',async()=>{
     try{if(!navigator.clipboard)throw Error();await navigator.clipboard.writeText(example);status.textContent='Sample enquiry copied. Nothing was sent.'}
     catch{fallback.value=example;fallback.hidden=false;fallback.focus();fallback.select();status.textContent='Select and copy the sample enquiry below. Nothing was sent.'}
   });
 }
})();
