const features={
events:{mark:"▦",title:"Find your next moment.",description:"From community celebrations to activities close to home, find experiences you can look forward to.",items:["Discover inclusive events","Explore free and nearby activities","Find event details in one place"],image:"assets/events.webp",alt:"Example AbleHub events screen showing event listings and filters"},
directory:{mark:"⌂",title:"Find support that fits.",description:"Explore registered NDIS providers and connect with services that may suit your needs. Provider registration is not a guarantee of service quality.",items:["Explore registered provider listings","Find services by your needs","Contact providers with an eligible account"],image:null,alt:"Illustrative directory app design"},
chats:{mark:"◯",title:"A conversation can change everything.",description:"Stay in touch with friends, meet people with shared interests, and make plans together.",items:["Start a conversation","Chat with people in your community","Stay connected at your own pace"],image:"assets/chats.webp",alt:"Example AbleHub chats screen showing a list of conversations"},
profile:{mark:"◎",title:"Make AbleHub yours.",description:"Create a profile that feels like you, find support, and manage the settings that help you use the app comfortably.",items:["Personalise your profile","Find accessibility and notification settings","Access help and privacy options"],image:"assets/profile.webp",alt:"Example AbleHub profile screen with accessibility, notification, help and privacy settings"}
};
const tabs=[...document.querySelectorAll('.tab-list [role=tab][data-feature]')];
function selectTab(tab,focus=false){
 const key=tab.dataset.feature,f=features[key];
 tabs.forEach(t=>{t.setAttribute("aria-selected",String(t===tab));t.tabIndex=t===tab?0:-1;});
 document.querySelector('#feature-panel').setAttribute('aria-labelledby',tab.id);
 document.querySelector('#feature-mark').textContent=f.mark;document.querySelector('#feature-title').textContent=f.title;document.querySelector('#feature-description').textContent=f.description;
 document.querySelector('#feature-list').replaceChildren(...f.items.map(item=>{const el=document.createElement('li');el.textContent=item;return el;}));
 const img=document.querySelector('#feature-image'), phone=document.querySelector('#feature-phone'), sample=document.querySelector('#directory-phone');
 if(phone&&sample){phone.hidden=!f.image;sample.hidden=!!f.image}
 if(f.image){img.src=f.image;img.alt=f.alt}
 const panel=document.querySelector('#feature-panel');panel.classList.remove('feature-switch');void panel.offsetWidth;panel.classList.add('feature-switch');if(focus)tab.focus();
}
tabs.forEach((tab,index)=>{tab.addEventListener('click',()=>selectTab(tab));tab.addEventListener('keydown',e=>{let next;if(e.key==='ArrowRight')next=(index+1)%tabs.length;else if(e.key==='ArrowLeft')next=(index+tabs.length-1)%tabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=tabs.length-1;else return;e.preventDefault();selectTab(tabs[next],true);});});
const dialog=document.querySelector('#accessDialog');let opener;
const defaults={size:100,contrast:false,motion:false,underline:false};let settings={...defaults};
try{const saved=JSON.parse(localStorage.getItem('ablehub-access-v1')||'null');if(saved){settings={...defaults,...saved};if(![100,115,130].includes(settings.size))settings.size=100;}}catch(e){}
function apply(message=false){const root=document.documentElement;root.style.fontSize=settings.size+'%';root.classList.toggle('large-text',settings.size>100);root.classList.toggle('contrast',!!settings.contrast);root.classList.toggle('reduced-motion',!!settings.motion);root.classList.toggle('link-underline',!!settings.underline);document.querySelectorAll('[data-size]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.size)===settings.size)));['contrast','motion','underline'].forEach(k=>{document.getElementById(k).checked=!!settings[k]});try{localStorage.setItem('ablehub-access-v1',JSON.stringify(settings))}catch(e){}if(message)document.querySelector('#settingsStatus').textContent='Accessibility settings updated.'}
document.querySelectorAll('#accessOpen,[data-open-access]').forEach(el=>el.addEventListener('click',()=>{opener=el;dialog.showModal()}));
document.querySelector('#accessClose').addEventListener('click',()=>dialog.close());document.querySelector('#doneAccess').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>{if(opener)opener.focus()});
document.querySelectorAll('[data-size]').forEach(b=>b.addEventListener('click',()=>{settings.size=Number(b.dataset.size);apply(true)}));
['contrast','motion','underline'].forEach(k=>document.getElementById(k).addEventListener('change',e=>{settings[k]=e.target.checked;apply(true)}));
document.querySelector('#resetAccess').addEventListener('click',()=>{settings={...defaults};apply(true)});apply();
const navToggle=document.querySelector('.mobile-toggle'),navLinks=document.querySelector('#nav-links');
navToggle.addEventListener('click',()=>{const open=navLinks.classList.toggle('open');navToggle.setAttribute('aria-expanded',String(open));navToggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');});
navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{navLinks.classList.remove('open');navToggle.setAttribute('aria-expanded','false');navToggle.setAttribute('aria-label','Open navigation');}));

// Countdown to the start of 10 January 2027 in Melbourne (AEDT, UTC+11).
const launchTime = new Date('2027-01-10T00:00:00+11:00').getTime();
const countdownElements=['days','hours','mins','secs'].map(unit=>document.getElementById('count-'+unit));
function updateCountdown(){
  const remaining=Math.max(0,Math.ceil((launchTime-Date.now())/1000));
  const parts=[Math.floor(remaining/86400),Math.floor((remaining%86400)/3600),Math.floor((remaining%3600)/60),remaining%60];
  parts.forEach((value,i)=>{const el=countdownElements[i],v=String(value).padStart(2,'0');if(el.textContent!==v){el.textContent=v;if(i<3){el.classList.remove('tick');void el.offsetWidth;el.classList.add('tick')}}});
  if (remaining===0){
    document.getElementById('launch-title').textContent='Launch countdown complete';
    document.getElementById('count-note').textContent='Get in touch for the latest app availability.';
  }
}
if(countdownElements.every(Boolean)){updateCountdown();setInterval(updateCountdown,1000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)updateCountdown()});}
