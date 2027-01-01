// Artwork is composed from the original Figma image layers and clipping geometry.
const assets = {
  scotia:'22a714e8b8231ebc.png',
  fundWorkspace:'case-studies/Fund-Tracker/fund-clean.png',
  fundEditor:'case-studies/Fund-Tracker/editor-clean.png',
  assistant:'12ff34b4f90803c6.png', confirmation:'e4d965555158bd5e.png', callback:'2da697812be5ba95.png', atm:'1c517d4776f81b39.png', atmScreen:'cdd0e2c07e5f57a2.png',
  rewards:'6912ac3bcc53add2.png', investor:'cibc-investors-edge-cover-73e35faf.png', quickbooks:'e065a7d55f6e8e53.png', ipad:'07bf23eb57f97acf.png', ipadScreen:'91a29e73e0b6e9fa.png'
};
const box=(x,y,w,h,children='',extra='',classes='')=>`<div class="${classes}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${extra}">${children}</div>`;
const img=(key,w,h,x=0,y=0)=>`<img src="assets/${assets[key]}" alt="" loading="lazy" decoding="async" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px">`;
const crop=(key,w,h,iw,ih,x,y,extra='')=>box(0,0,w,h,img(key,iw,ih,x,y),extra,'clip');
const phonePreview = (name, x, y, width, height) => box(x, y, width, height,
  `<img class="phone-poster" src="assets/${name}.png" alt="" loading="lazy" decoding="async">
   <video muted loop playsinline preload="none" data-src="assets/${name}.mp4" aria-hidden="true"></video>`,
  '', 'phone-preview clip shadow');

const scenes = {
  scotia:()=>({w:631.926,h:449,html:box(0,0,631.926,449,img('scotia',631.926,449),'','shadow')}),
  fundTracker:()=>({w:700,h:540,html:
    box(28,32,612,445.825,img('fundWorkspace',612,445.825),'','clip shadow fund-base')+
    box(342,230,330,271.908,img('fundEditor',330,271.908),'','clip shadow fund-detail')}),
  bmo:()=>({
    w:700,h:540,
    html:`<div class="edb-track">${[
      'step1-92','comparison-96','explore-98','customer-104'
    ].map(screen=>`<div class="edb-device"><img src="assets/edb-${screen}.png" alt="" decoding="async"></div>`).join('')}</div>`
  }),
  assistant:()=>({w:618,h:440,html:box(0,30,175,380,img('assistant',175,380.116),'border-radius:25px;background:white','clip shadow')+
    box(443,30,175,380,box(0,0,175,369,img('confirmation',175,437.5),'','clip'),'border-radius:25px;background:white','clip shadow')+
    phonePreview('cibc-digital-callback',207,0,204,440)}),
  atm:()=>({w:700,h:700,html:
    '<img src="assets/cibc-atm-housing-composite.png" alt="" loading="lazy" decoding="async" style="left:0;top:0;width:700px;height:700px">'+
    box(135.35,146.29,429.297,321.973,img('atmScreen',429.297,321.973),'opacity:.97','clip')}),
  rewards:()=>({w:627.52,h:356.68,html:box(0,0,627.52,356.68,img('rewards',627.52,837.129),'border-radius:2.96px;background:white','clip shadow')+
    box(89.54,209.42,448.44,147.26,img('rewards',750.876,1001.69,-151.22,-451.05),'border-radius:2.96px;background:white','clip shadow')}),
  investor:()=>({w:940,h:577,html:img('investor',940,577)}),
  quickbooks:()=>({w:627.52,h:356.68,html:box(0,0,627.52,356.68,img('quickbooks',627.52,3138.366),'border-radius:2.96px;background:white','clip shadow')}),
  ipad:()=>({w:382.635,h:500,html:box(0,0,382.635,500,
    crop('ipad',382.635,500,382.635*1.4409,551.25,-382.635*.4107,-26.45)+
    box(12.52,12.44,357.596,475.127,'','background:#040405;border-radius:17px')+
    box(15.02,14.94,352.596,470.127,crop('ipadScreen',352.596,470.127,352.596*2.1008,470.127*1.5756,-352.596*.549,-470.127*.2857),'border-radius:13.622px','clip'),
    'border-radius:24.256px;filter:drop-shadow(0 11px 17.5px #10182830)','clip')}),
  android: () => ({
    w: 1280, h: 720,
    html: `<div class="weather-preview">
      <img class="phone-poster" src="assets/case-studies/The-Weather-Network-Mobile-Experience/weather-network-poster.webp" alt="" loading="lazy" decoding="async">
      <video muted loop playsinline preload="none" data-src="assets/case-studies/The-Weather-Network-Mobile-Experience/weather-network-cover-loop.mp4" aria-hidden="true"></video>
    </div>`
  })
};
const projectLinks={
  scotia:'Problem-Loan-Management-Application',
  fundTracker:'fund-tracker',
  bmo:'EDB-Product-Transfer-User-Research',
  assistant:'CIBC-Virtual-assistant-digital-callback',
  atm:'CIBC-ATM-Design-Library',
  rewards:'CIBC-Aventura-Rewards-Hub',
  investor:'CIBC-Investor-s-Edge-projects',
  quickbooks:'QuickBooks',
  ipad:'iPad-Weather-app-redesigned',
  android:'The-Weather-Network-Mobile-Experience'
};
const projects=[
  ['Scotiabank — Fund Tracker Redesign',['Enterprise Financial Workflows ·','Legacy Modernization · UX/UI Design'],'fundTracker'],
  ['Scotiabank',['Problem Loan Management','Application'],'scotia'],
  ['Bank of Montreal',['EDB Product Transfer +','User Research'],'bmo'],
  ['CIBC',['Virtual assistant','Digital callback'],'assistant'],
  ['CIBC',['CIBC ATM Design','Library'],'atm'],
  ['CIBC',['Aventura Rewards','Hub'],'rewards'],
  ['CIBC',["CIBC Investor’s Edge",'projects'],'investor'],
  ['Intuit',['QuickBooks web','and campaigns'],'quickbooks'],
  ['The Weather Network — Mobile Experience',['Android App Design &','Premium Experiences'],'android'],
  ['The Weather Network',['iPad Weather app','redesigned'],'ipad']
];
document.querySelector('.projects').innerHTML=projects.map(([company,title,key])=>{
  const s=scenes[key]();
  const hasPrototype = ['scotia','fundTracker','bmo','assistant'].includes(key);
  const projectHref = 'project.html?project=' + encodeURIComponent(projectLinks[key]);
  return `<article class="project" data-project="${key}"><a class="project-link" href="${projectHref}" aria-label="View ${company}: ${title.join(' ')}${hasPrototype?' · Interactive prototype available':''}"><div class="project-heading"><h2>${company}</h2><p class="project-title">${title.map(t=>`<span>${t}</span>`).join('')}</p></div><div class="artwork" role="img" aria-label="${company}: ${title.join(' ')} project preview"><div class="scene" style="width:${s.w}px;height:${s.h}px">${s.html}</div>${hasPrototype?'<span class="project-prototype-badge"><span aria-hidden="true" class="project-prototype-dot"></span> Interactive prototype <span aria-hidden="true">↗</span></span>':''}</div></a></article>`;
}).join('');

// Load recordings only when visible and leave their posters in place until playback.
const reducePlayback = matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('.phone-preview, .weather-preview').forEach(frame => {
  const video = frame.querySelector('video');
  let visible = false;
  let pending = false;
  let generation = 0;
  video.defaultMuted = true;
  video.muted = true;
  video.playsInline = true;
  const canPlay = () => visible && !document.hidden && !reducePlayback.matches;
  const updatePlayback = () => {
    if (!canPlay()) {
      generation++;
      pending = false;
      video.pause();
      frame.classList.remove('playing');
      return;
    }
    if (!video.getAttribute('src')) {
      video.src = video.dataset.src;
      video.load();
    }
    if (pending || !video.paused) return;
    video.muted = true;
    const attempt = ++generation;
    pending = true;
    video.play().then(() => {
      if (!canPlay()) video.pause();
    }).catch(() => {
      if (attempt === generation) frame.classList.remove('playing');
    }).finally(() => {
      if (attempt === generation) pending = false;
    });
  };
  video.addEventListener('playing', () => {
    if (canPlay()) frame.classList.add('playing');
    else video.pause();
  });
  // Retry when loading finishes if an early autoplay attempt was rejected.
  video.addEventListener('canplay', updatePlayback);
  video.addEventListener('pause', () => frame.classList.remove('playing'));
  video.addEventListener('error', () => frame.classList.remove('playing'));
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updatePlayback();
  }).observe(frame);
  document.addEventListener('visibilitychange', updatePlayback);
  window.addEventListener('pageshow', updatePlayback);
  window.addEventListener('pagehide', () => {
    generation++;
    pending = false;
    video.pause();
    frame.classList.remove('playing');
  });
  reducePlayback.addEventListener('change', updatePlayback);
});

// Scale each fixed artwork composition, keeping the page layout fluid.
const mobileScale={scotia:172/449,assistant:.43,atm:366/700,rewards:322.24/627.52,investor:366/700,quickbooks:322.24/627.52,ipad:.4};
function resizeArtwork(){
  const mobile=window.matchMedia('(max-width:600px)').matches;
  document.querySelectorAll('.project').forEach(card=>{
    const key=card.dataset.project,art=card.querySelector('.artwork'),scene=card.querySelector('.scene');
    const width=art.clientWidth;
    if (key === 'android') {
      scene.style.setProperty('--scale', Math.min(width / 1280, art.clientHeight / 720));
      return;
    }
    let scale=mobile?mobileScale[key]*width/366:Math.min(1,width/700);
    let offset=0;
    if(key==='bmo'||key==='fundTracker') scale=Math.min(width/700,art.clientHeight/540);
    if(key==='atm'){scale=width/700;offset=mobile?22.34*width/366:42.7246*width/700;}
    if(key==='scotia'&&mobile)offset=-8;
    if((key==='rewards'||key==='quickbooks'))offset=mobile?2.85:5.55;
    if(key==='investor'){
      scale=Math.max(width/940,art.clientHeight/577);
      offset=0;
    }
    scene.style.setProperty('--scale',scale);
    scene.style.top=`calc(50% + ${offset}px)`;
  });
}
new ResizeObserver(resizeArtwork).observe(document.querySelector('.projects'));
resizeArtwork();

// The reference scrolls on hover. Touchscreens run the same sweep in view.
const edbCard = document.querySelector('[data-project="bmo"]');
const edbTrack = edbCard.querySelector('.edb-track');
const edbHover = matchMedia('(hover:hover) and (pointer:fine)');
let edbInView = false;
let edbHovered = false;
let edbReturn;
function updateEdbMotion() {
  const active = edbInView && !document.hidden && !reducePlayback.matches;
  const moving = !reducePlayback.matches && (edbHovered || !edbHover.matches);
  if (edbReturn && (!active || moving)) {
    edbReturn.cancel();
    edbReturn = undefined;
    edbTrack.classList.remove('edb-returning');
  }
  if (!moving && edbTrack.classList.contains('edb-moving') && active) {
    // Continue from the exact hover position when returning to the initial stack.
    const position = getComputedStyle(edbTrack).transform;
    edbTrack.classList.add('edb-returning');
    edbTrack.classList.remove('edb-moving');
    edbReturn = edbTrack.animate([{transform:position},{transform:'none'}], {
      duration:457, easing:'cubic-bezier(.33,1,.38,1)'
    });
    edbReturn.onfinish = () => {
      edbTrack.classList.remove('edb-returning');
      edbReturn = undefined;
    };
  }
  edbTrack.classList.toggle('edb-paused', !active);
  edbTrack.classList.toggle('edb-moving', moving);
}
new IntersectionObserver(([entry]) => {
  edbInView = entry.isIntersecting;
  updateEdbMotion();
}).observe(edbCard.querySelector('.artwork'));
edbCard.addEventListener('pointerenter', event => {
  edbHovered = event.pointerType === 'mouse';
  updateEdbMotion();
});
edbCard.addEventListener('pointerleave', () => {
  edbHovered = false;
  updateEdbMotion();
});
document.addEventListener('visibilitychange', updateEdbMotion);
reducePlayback.addEventListener('change', updateEdbMotion);
edbHover.addEventListener('change', updateEdbMotion);
const toggle=document.querySelector('.principles-toggle');
toggle.addEventListener('click',()=>{
  const expanded=toggle.getAttribute('aria-expanded')!=='true';
  toggle.setAttribute('aria-expanded',expanded);
  document.querySelector('.principles').classList.toggle('expanded',expanded);
  toggle.querySelector('img').src=`assets/${expanded?'46d7fef0e7d58a74':'6287f3f11e9bd08f'}.svg`;
});
// Reveal the visual copy while the complete heading reserves its final space.
const heading=document.querySelector('.hero h1');
const motionPreference=window.matchMedia('(prefers-reduced-motion: reduce)');
if(heading&&!motionPreference.matches){
  const text=heading.textContent;
  const full=document.createElement('span');
  full.className='hero-full';
  full.textContent=text;
  const typed=document.createElement('span');
  typed.className='hero-typed';
  typed.setAttribute('aria-hidden','true');
  heading.replaceChildren(full,typed);
  heading.classList.add('is-typing');
  let timer;
  let index=0;
  const finish=()=>{
    clearTimeout(timer);
    heading.classList.remove('is-typing');
    typed.remove();
    heading.dispatchEvent(new Event('hero-typing-complete'));
  };
  const reveal=()=>{
    typed.textContent=text.slice(0,++index);
    if(index<text.length) timer=setTimeout(reveal,50);
    else finish();
  };
  const onMotionChange=()=>{if(motionPreference.matches) finish();};
  if(motionPreference.addEventListener) motionPreference.addEventListener('change',onMotionChange,{once:true});
  reveal();
}

// A short, locally synthesized tap. The audio context is created only after
// a trusted gesture, as required by browser autoplay policies.
const soundButton=document.querySelector('.sound-toggle');
const soundKey='portfolio-hover-sound';
let soundEnabled=true;
try { soundEnabled=localStorage.getItem(soundKey)!=='off'; } catch {}
let audioContext;
let playing;
let lastSound=-Infinity;
function updateSoundButton(){
  soundButton.textContent=soundEnabled?'Sound on':'Sound off';
  soundButton.setAttribute('aria-pressed',String(soundEnabled));
}
function armAudio(event){
  if(!event.isTrusted||!soundEnabled) return;
  const AudioContextClass=window.AudioContext||window.webkitAudioContext;
  if(!AudioContextClass) return;
  try {
    audioContext=audioContext||new AudioContextClass();
    if(audioContext.state==='suspended') audioContext.resume().catch(()=>{});
  } catch {}
}
document.addEventListener('pointerdown',armAudio,{capture:true,passive:true});
document.addEventListener('keydown',armAudio,{capture:true});
soundButton.addEventListener('click',event=>{
  soundEnabled=!soundEnabled;
  try { localStorage.setItem(soundKey,soundEnabled?'on':'off'); } catch {}
  updateSoundButton();
  if(soundEnabled) armAudio(event);
  else if(playing) { try { playing.stop(); } catch {} playing=null; }
});
updateSoundButton();
function playHoverSound(){
  if(!soundEnabled||!audioContext||audioContext.state!=='running') return;
  const now=performance.now();
  if(now-lastSound<110) return;
  lastSound=now;
  if(playing) { try { playing.stop(); } catch {} }
  const time=audioContext.currentTime;
  const oscillator=audioContext.createOscillator();
  const gain=audioContext.createGain();
  oscillator.type='sine';
  oscillator.frequency.setValueAtTime(710,time);
  oscillator.frequency.exponentialRampToValueAtTime(465,time+.065);
  gain.gain.setValueAtTime(.0001,time);
  gain.gain.exponentialRampToValueAtTime(.025,time+.006);
  gain.gain.exponentialRampToValueAtTime(.0001,time+.075);
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  playing=oscillator;
  oscillator.onended=()=>{
    oscillator.disconnect();
    gain.disconnect();
    if(playing===oscillator) playing=null;
  };
  oscillator.start(time);
  oscillator.stop(time+.08);
}
const hoverPointer=window.matchMedia('(hover: hover) and (pointer: fine)');
document.querySelectorAll('.project-link').forEach(link=>{
  link.addEventListener('pointerenter',event=>{
    if(event.pointerType==='mouse'&&hoverPointer.matches) playHoverSound();
  },{passive:true});
});

// Principle descriptions are original editorial copy for this portfolio.
const principleDescriptions=[
  'Give useful interactions a sense of delight. Small moments of care can make everyday work more engaging.',
  'Start by making the task clear and accessible. Add personality where it helps people understand or enjoy the experience.',
  'Treat technical, time and business limits as inputs to the design. Clear boundaries help focus effort on what matters most.',
  'Use consistent patterns and clear feedback so people can anticipate what happens next and act with confidence.',
  'Give people the information and controls they need to make decisions independently, especially in complex workflows.',
  'Connect each design choice to a user need or product goal. Be ready to explain the trade-offs behind it.',
  'Remove steps and visual detail that do not support the task. Keep the information people need easy to find.'
];
const principles=document.querySelector('.principles');
const popup=document.querySelector('#principle-popup');
let active=null;
let mode=null;
let keyboardNavigation=false;
let frame=0;
let pendingPoint=null;
let popupSize={width:0,height:0};
function positionPopup(x,y){
  const {width,height}=popupSize;
  const left=Math.max(16,Math.min(x-width/2,window.innerWidth-width-16));
  let top=y+32;
  if(top+height>window.innerHeight-16) top=y-height-16;
  top=Math.max(16,Math.min(top,window.innerHeight-height-16));
  popup.style.setProperty('--popup-x',left+'px');
  popup.style.setProperty('--popup-y',top+'px');
}
function hidePopup(){
  if(active){
    active.classList.remove('is-active');
    active.removeAttribute('aria-describedby');
    active.setAttribute('aria-expanded','false');
  }
  active=null;
  mode=null;
  pendingPoint=null;
  if(frame) cancelAnimationFrame(frame);
  frame=0;
  popup.classList.remove('is-visible');
  popup.setAttribute('aria-hidden','true');
}
function showPopup(item,source,x,y){
  const first=!active;
  if(active&&active!==item){
    active.classList.remove('is-active');
    active.removeAttribute('aria-describedby');
    active.setAttribute('aria-expanded','false');
  }
  active=item;
  mode=source;
  item.classList.add('is-active');
  item.setAttribute('aria-describedby','principle-popup');
  item.setAttribute('aria-expanded','true');
  popup.textContent=principleDescriptions[Number(item.dataset.principle)];
  popupSize={width:popup.offsetWidth,height:popup.offsetHeight};
  if(first) popup.classList.add('is-positioning');
  positionPopup(x,y);
  if(first){
    // Set the initial position before the entrance transition.
    void popup.offsetWidth;
    popup.classList.remove('is-positioning');
  }
  popup.setAttribute('aria-hidden','false');
  popup.classList.add('is-visible');
}
function anchorPopup(item,source){
  const rect=item.getBoundingClientRect();
  if(active===item&&mode===source){
    positionPopup(rect.left+rect.width/2,rect.bottom);
    return;
  }
  showPopup(item,source,rect.left+rect.width/2,rect.bottom);
}
const itemFrom=target=>target instanceof Element?target.closest('.principle-item'):null;
principles.querySelectorAll('.principle-item').forEach(item=>{
  item.setAttribute('aria-expanded','false');
});
principles.addEventListener('pointerover',event=>{
  const item=itemFrom(event.target);
  if(!item||item===itemFrom(event.relatedTarget)||event.pointerType!=='mouse'||!hoverPointer.matches) return;
  showPopup(item,'pointer',event.clientX,event.clientY);
});
principles.addEventListener('pointerout',event=>{
  const item=itemFrom(event.target);
  if(mode==='pointer'&&item===active&&item!==itemFrom(event.relatedTarget)) hidePopup();
});
principles.addEventListener('pointermove',event=>{
  if(mode!=='pointer'||event.pointerType!=='mouse'||itemFrom(event.target)!==active) return;
  pendingPoint=[event.clientX,event.clientY];
  if(!frame) frame=requestAnimationFrame(()=>{
    frame=0;
    if(mode==='pointer'&&pendingPoint) positionPopup(...pendingPoint);
  });
},{passive:true});
principles.addEventListener('focusin',event=>{
  const item=itemFrom(event.target);
  if(item&&keyboardNavigation) anchorPopup(item,'focus');
  else if(item) requestAnimationFrame(()=>{
    if(document.activeElement===item&&item.matches(':focus-visible')) anchorPopup(item,'focus');
  });
});
principles.addEventListener('focusout',event=>{
  if(mode==='focus'&&itemFrom(event.target)===active) hidePopup();
});
principles.addEventListener('click',event=>{
  const item=itemFrom(event.target);
  if(!item) return;
  if(event.detail===0){
    if(active===item) hidePopup();
    else anchorPopup(item,'focus');
    return;
  }
  const tap=event.pointerType==='touch'||event.pointerType==='pen'||
    !hoverPointer.matches||window.matchMedia('(max-width: 767px)').matches;
  if(tap){
    if(active===item&&mode==='tap') hidePopup();
    else anchorPopup(item,'tap');
  } else showPopup(item,'pointer',event.clientX,event.clientY);
});
document.addEventListener('pointerdown',event=>{
  keyboardNavigation=false;
  if(mode==='tap'&&!itemFrom(event.target)) hidePopup();
},{passive:true});
document.addEventListener('keydown',event=>{
  if(event.key==='Tab'||event.key==='Enter'||event.key===' ') keyboardNavigation=true;
},true);
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&active) { hidePopup(); event.preventDefault(); }
});
toggle.addEventListener('click',hidePopup);
window.addEventListener('scroll',()=>{
  if((mode==='focus'||mode==='tap')&&active) anchorPopup(active,mode);
  else hidePopup();
},{passive:true});
window.addEventListener('resize',hidePopup,{passive:true});

principles.addEventListener('keydown',event=>{
  const item=itemFrom(event.target);
  if(item&&(event.key==='Enter'||event.key===' ')){
    event.preventDefault();
    if(!event.repeat) item.click();
  }
});
