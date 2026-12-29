// A pointer-following spotlight. The native cursor remains available for
// selecting text, following links and using other browser interactions.
(() => {
  const supported = window.matchMedia(
    '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
  );
  let spotlight;
  let frame = 0;
  let x = 0;
  let y = 0;

  function hide() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    if (spotlight) spotlight.classList.remove('is-visible');
  }

  function render() {
    frame = 0;
    if (!spotlight) return;
    spotlight.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    spotlight.classList.add('is-visible');
  }

  function track(event) {
    if (event.pointerType === 'touch') {
      hide();
      return;
    }
    x = event.clientX;
    y = event.clientY;
    if (!frame) frame = requestAnimationFrame(render);
  }

  function onVisibilityChange() {
    if (document.hidden) hide();
  }

  function enable() {
    if (spotlight) return;
    spotlight = document.createElement('div');
    spotlight.className = 'about-cursor-spotlight';
    spotlight.setAttribute('aria-hidden', 'true');
    document.body.append(spotlight);
    document.addEventListener('pointermove', track, {passive:true});
    document.documentElement.addEventListener('pointerleave', hide);
    window.addEventListener('blur', hide);
    document.addEventListener('visibilitychange', onVisibilityChange);
  }

  function disable() {
    hide();
    document.removeEventListener('pointermove', track);
    document.documentElement.removeEventListener('pointerleave', hide);
    window.removeEventListener('blur', hide);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    if (spotlight) spotlight.remove();
    spotlight = null;
  }

  function sync() {
    if (supported.matches) enable();
    else disable();
  }

  if (supported.addEventListener) supported.addEventListener('change', sync);
  else supported.addListener(sync);
  window.addEventListener('pagehide', disable);
  window.addEventListener('pageshow', sync);
  sync();
})();

// Reveal the About headline while reserving its complete layout.
(() => {
  const heading = document.querySelector('#about-headline');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!heading || motion.matches || window.matchMedia('(forced-colors: active)').matches) return;
  const text = heading.textContent;
  const full = document.createElement('span');
  full.className = 'about-headline-full';
  full.textContent = text;
  const typed = document.createElement('span');
  typed.className = 'about-headline-typed';
  typed.setAttribute('aria-hidden', 'true');
  heading.replaceChildren(full, typed);
  heading.classList.add('is-typing');
  let timer;
  let index = 0;
  function finish() {
    clearTimeout(timer);
    heading.classList.remove('is-typing');
    typed.remove();
  }
  function reveal() {
    typed.textContent = text.slice(0, ++index);
    if (index < text.length) timer = setTimeout(reveal, 50);
    else finish();
  }
  function onMotionChange() { if (motion.matches) finish(); }
  if (motion.addEventListener) motion.addEventListener('change', onMotionChange);
  window.addEventListener('pagehide', finish, {once:true});
  reveal();
})();
