(() => {
  const showcase = document.querySelector('#hero-showcase');
  if (!showcase) return;
  const stage = showcase.querySelector('.showcase-stage');
  const controls = showcase.querySelector('.showcase-controls');
  const buttons = [...showcase.querySelectorAll('[data-hero-choice]')];
  const screens = [...showcase.querySelectorAll('[data-hero-screen]')];
  const playback = document.querySelector('#hero-playback');
  const status = document.querySelector('#hero-preview-status');
  const card = showcase.querySelector('.showcase-card');
  const title = document.querySelector('#hero-card-title');
  const description = document.querySelector('#hero-card-text');
  const icon = document.querySelector('#hero-card-icon');
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.documentElement;
  const scenes = [
    {key:'events', label:'Events', icon:'▦', title:'Find your next moment.', text:'Discover inclusive events.'},
    {key:'directory', label:'Directory', icon:'⌂', title:'Find support that fits.', text:'Explore registered providers.'},
    {key:'chats', label:'Messaging', icon:'♡', title:'Make a connection.', text:'Stay close to your community.'}
  ];
  let index=0, userPaused=false, visible=true, focused=false, timer=null;
  const reduced = () => media.matches || root.classList.contains('reduced-motion');
  const moving = () => !userPaused && !reduced() && visible && !document.hidden;
  function render(next, announce=false) {
    index=(next+scenes.length)%scenes.length;
    const scene=scenes[index];
    showcase.dataset.scene=scene.key;
    screens.forEach(screen=>{
      const active=screen.dataset.heroScreen===scene.key;
      screen.classList.toggle('is-active',active);
      screen.setAttribute('aria-hidden',String(!active));
    });
    buttons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.heroChoice===scene.key)));
    title.textContent=scene.title;description.textContent=scene.text;icon.textContent=scene.icon;
    card.classList.remove('card-changed');
    if(moving()){void card.offsetWidth;card.classList.add('card-changed')}
    if(announce) status.textContent=scene.label+' preview selected.';
  }
  function schedule(){
    clearInterval(timer);timer=null;
    if(moving()&&!focused)timer=setInterval(()=>render(index+1),5500);
  }
  function sync(){
    const disabled=reduced();const playing=moving();
    showcase.classList.toggle('is-playing',playing);
    playback.disabled=disabled;
    playback.setAttribute('aria-label',disabled?'Animation disabled by reduced-motion preference':userPaused?'Play preview animation':'Pause preview animation');
    playback.querySelector('.playback-symbol').textContent=disabled?'—':userPaused?'▷':'Ⅱ';
    playback.querySelector('.playback-text').textContent=disabled?'Motion off':userPaused?'Play':'Pause';
    if(!playing){showcase.style.setProperty('--scene-x','0px');showcase.style.setProperty('--scene-y','0px')}
    schedule();
  }
  playback.addEventListener('click',()=>{
    userPaused=!userPaused;sync();
    status.textContent=userPaused?'Preview animation paused.':'Preview animation playing.';
  });
  buttons.forEach((button,i)=>button.addEventListener('click',()=>{
    // Manual selection stays selected until the visitor presses Play.
    userPaused=true;sync();render(i,true);
  }));
  controls.addEventListener('focusin',()=>{focused=true;schedule()});
  controls.addEventListener('focusout',event=>{if(!controls.contains(event.relatedTarget)){focused=false;schedule()}});
  // Explicit Play should resume even when the pause button retains keyboard focus.
  playback.addEventListener('click',()=>{if(!userPaused){focused=false;schedule()}});
  stage.addEventListener('pointermove',event=>{
    if(!moving()||event.pointerType!=='mouse')return;
    const rect=stage.getBoundingClientRect();
    showcase.style.setProperty('--scene-x',((event.clientX-rect.left)/rect.width-.5)*15+'px');
    showcase.style.setProperty('--scene-y',((event.clientY-rect.top)/rect.height-.5)*12+'px');
  });
  stage.addEventListener('pointerleave',()=>{showcase.style.setProperty('--scene-x','0px');showcase.style.setProperty('--scene-y','0px')});
  if('IntersectionObserver' in window){
    new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()},{threshold:.1}).observe(showcase);
  }
  document.addEventListener('visibilitychange',sync);
  new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:['class']});
  if(media.addEventListener)media.addEventListener('change',sync);else media.addListener(sync);
  controls.hidden=false;
  sync();
})();
