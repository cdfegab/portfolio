// Decorative visitors follow the reserved, rendered heading without affecting flow.
const hero = document.querySelector('.hero');
const sky = hero?.querySelector('.hero-wildlife');
const heading = hero?.querySelector('h1');
const motion = matchMedia('(prefers-reduced-motion: reduce)');

if (hero && sky && heading && 'IntersectionObserver' in window && 'ResizeObserver' in window) {
  const visitors = [
    {el:sky.querySelector('.hero-swallow'), word:'complex', foot:44/54, center:40/72, side:-1, rest:2100},
    {el:sky.querySelector('.hero-bee'), word:'I', foot:33/38, center:22/48, side:1, rest:1350}
  ];
  let ready=false, inView=false, begun=false, current=0, phase='waiting';
  let animation=null, timer, deadline=0, remaining=0, pending=null;
  const clamp=n=>Math.max(0,Math.min(1,n));

  function landing(visitor) {
    const text=heading.querySelector('.hero-full')?.firstChild || heading.firstChild;
    if (!text || text.nodeType!==Node.TEXT_NODE) return null;
    const index=text.textContent.indexOf(visitor.word);
    if (index<0) return null;
    const range=document.createRange();
    range.setStart(text,index);
    range.setEnd(text,index+1);
    const letter=range.getBoundingClientRect();
    const bounds=sky.getBoundingClientRect();
    const style=getComputedStyle(heading);
    const ctx=document.createElement('canvas').getContext('2d');
    ctx.font=`${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    const metrics=ctx.measureText(visitor.word[0]);
    const inkTop=letter.top+((metrics.fontBoundingBoxAscent ?? metrics.actualBoundingBoxAscent)-metrics.actualBoundingBoxAscent);
    const width=parseFloat(getComputedStyle(visitor.el).width);
    const height=parseFloat(getComputedStyle(visitor.el).height);
    return {
      x:letter.left-bounds.left+letter.width/2-width*visitor.center,
      y:inkTop-bounds.top-height*visitor.foot,
      width,height,bounds
    };
  }
  const pose=(x,y,angle=0)=>`translate3d(${x}px,${y}px,0) rotate(${angle}deg)`;
  function frames(visitor,target,departing) {
    const {x,y,width,height,bounds}=target;
    const side=departing ? -visitor.side : visitor.side;
    const edge=side<0 ? -width-12 : bounds.width+12;
    const lane=Math.max(4,y-Math.min(90,height*2));
    return Array.from({length:81},(_,i)=>{
      const t=i/80;
      const u=departing?t:1-t;
      const travel=Math.pow(u,departing?1.45:1.85);
      const lift=clamp(u*(departing?2:3.2));
      const blend=lift*lift*(3-2*lift);
      const wave=Math.sin(t*Math.PI*(visitor.side<0?4:7))*height*.22;
      const px=x+(edge-x)*travel;
      const py=y+(lane+wave-y)*blend;
      const tilt=blend*(Math.sin(t*Math.PI*4)*5+(departing?-10:6)*Math.sin(u*Math.PI));
      return {transform:pose(px,py,tilt),offset:t};
    });
  }
  function active() {return inView && !document.hidden;}
  function schedule(fn,ms) {
    clearTimeout(timer);
    pending=fn;
    remaining=ms;
    resumeTimer();
  }
  function resumeTimer() {
    if (!pending || !active()) return;
    clearTimeout(timer);
    deadline=performance.now()+remaining;
    timer=setTimeout(()=>{
      const fn=pending;
      pending=null;
      fn?.();
    },remaining);
  }
  function visibility() {
    sky.classList.toggle('is-active',active());
    if (!active()) {
      if (pending) {
        clearTimeout(timer);
        remaining=Math.max(0,deadline-performance.now());
      }
      animation?.pause();
    } else {
      animation?.play();
      resumeTimer();
      if (ready && !begun) begin();
    }
  }
  function position() {
    const visitor=visitors[current];
    const target=landing(visitor);
    if (!target) return;
    if (animation && (phase==='entering' || phase==='leaving')) {
      animation.effect.setKeyframes(frames(visitor,target,phase==='leaving'));
    } else if (phase==='resting') {
      visitor.el.style.transform=pose(target.x,target.y);
    }
  }
  function fly(departing) {
    const visitor=visitors[current];
    const target=landing(visitor);
    if (!target) return;
    phase=departing?'leaving':'entering';
    visitor.el.classList.remove('is-perched','is-noticing');
    visitor.el.classList.add('is-visible','is-flying');
    const exitSide=-visitor.side;
    const edge=exitSide<0 ? -target.width-12 : target.bounds.width+12;
    visitor.el.style.transform=departing?pose(edge,target.y):pose(target.x,target.y);
    // The bee travels from the opposite edge when arriving; use the actual path length.
    const beeEdge=departing?edge:(visitor.side<0?-target.width-12:target.bounds.width+12);
    const duration=current===1
      ? Math.min(7600,1700+Math.abs(beeEdge-target.x)*3.9)
      : Math.min(6500,950+Math.abs(edge-target.x)*2.7);
    if (motion.matches || !visitor.el.animate) {
      if (departing) exited();
      else {
        visitor.el.style.transform=pose(target.x,target.y);
        rest();
      }
      return;
    }
    animation=visitor.el.animate(frames(visitor,target,departing),{duration,easing:'linear',fill:'both'});
    const flight=animation;
    flight.onfinish=()=>{
      animation=null;
      flight.cancel();
      if (departing) exited();
      else {
        const latest=landing(visitor)||target;
        visitor.el.style.transform=pose(latest.x,latest.y);
        rest();
      }
    };
  }
  function rest() {
    phase='resting';
    const el=visitors[current].el;
    el.classList.remove('is-flying');
    el.classList.add('is-perched');
    schedule(()=>fly(true),visitors[current].rest);
  }
  function exited() {
    visitors[current].el.classList.remove('is-visible','is-flying','is-perched','is-noticing');
    phase='waiting';
    if (current===0) {
      current=1;
      schedule(()=>fly(false),1200);
    } else if (motion.matches) {
      // Avoid recurring motion and repeated appearances for reduced-motion users.
      current=0;
      phase='done';
    } else {
      current=0;
      schedule(()=>fly(false),16000+Math.random()*6000);
    }
  }
  function begin() {
    if (begun || !ready || !active()) return;
    begun=true;
    schedule(()=>fly(false),motion.matches?0:1600);
  }
  function onTyped() {
    ready=true;
    Promise.resolve(document.fonts?.ready).then(visibility);
  }
  heading.addEventListener('hero-typing-complete',onTyped,{once:true});
  if (!heading.classList.contains('is-typing')) onTyped();
  new IntersectionObserver(([entry])=>{
    inView=entry.isIntersecting;
    visibility();
  }).observe(hero);
  const resize=new ResizeObserver(position);
  resize.observe(heading);
  resize.observe(sky);
  document.fonts?.addEventListener('loadingdone',position);
  document.addEventListener('visibilitychange',visibility);
  motion.addEventListener('change',()=>{
    if (motion.matches && animation) {
      const wasLeaving=phase==='leaving';
      animation.onfinish=null;
      animation.cancel();
      animation=null;
      if (wasLeaving) exited();
      else {
        position();
        const target=landing(visitors[current]);
        if (target) visitors[current].el.style.transform=pose(target.x,target.y);
        rest();
      }
    }
    visibility();
  });
  hero.addEventListener('pointermove',event=>{
    if (event.pointerType!=='mouse' || motion.matches || phase!=='resting') return;
    const el=visitors[current].el;
    const r=el.getBoundingClientRect();
    el.classList.toggle('is-noticing',event.clientX>r.left-25 && event.clientX<r.right+25 &&
      event.clientY>r.top-25 && event.clientY<r.bottom+25);
  },{passive:true});
  hero.addEventListener('pointerleave',()=>visitors[current].el.classList.remove('is-noticing'));
}
