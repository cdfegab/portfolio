import { addProjectGlance } from './project-glance.js';

const article = document.querySelector('#case-content');
const next = document.querySelector('.case-next');
const slug = new URLSearchParams(location.search).get('project');
article.textContent = 'Loading project…';
article.setAttribute('aria-busy', 'true');
article.addEventListener('error', event => {
  const media = event.target;
  if (!(media instanceof HTMLImageElement || media instanceof HTMLVideoElement)) return;
  const message = document.createElement('p');
  message.className = 'media-error';
  message.setAttribute('role', 'status');
  message.textContent = media instanceof HTMLVideoElement
    ? 'Video unavailable. Please try again later.'
    : 'Image unavailable. ' + media.alt;
  const control = media.closest('button');
  if (control) control.disabled = true;
  media.replaceWith(message);
}, true);
try {
  const response = await fetch('case-studies.json');
  if (!response.ok) throw new Error('Could not load project list');
  const sourceProjects = await response.json();
  const fundTracker = {slug: 'fund-tracker', title: 'Scotiabank — Fund Tracker Redesign'};
  const loanIndex = sourceProjects.findIndex(p => p.slug === 'Problem-Loan-Management-Application');
  sourceProjects.splice(loanIndex + 1, 0, fundTracker);
  const android = sourceProjects.find(p => p.slug === 'The-Weather-Network-for-Android');
  const premium = sourceProjects.find(p => p.slug === 'Premium-takeover');
  const combinedSlug = 'The-Weather-Network-Mobile-Experience';
  const combined = {
    title: 'The Weather Network — Mobile Experience',
    slug: combinedSlug,
    images: android.images,
    embeds: premium.embeds
  };
  const projects = sourceProjects.flatMap(p =>
    p.slug === android.slug ? [combined] : p.slug === premium.slug ? [] : [p]);
  if (slug === android.slug || slug === premium.slug) {
    location.replace(`project.html?project=${combinedSlug}`);
  } else {
  const index = projects.findIndex(p => p.slug === slug);
  if (index < 0) throw new Error('Project not found');
  const project = projects[index];
  document.title = `${project.title} — Wendy Ouyang`;
  const heading = document.createElement('div');
  heading.className = 'case-heading';
  const label = document.createElement('p');
  label.className = 'case-label';
  label.textContent = 'Selected work';
  const title = document.createElement('h1');
  title.textContent = project.title;
  if (project.slug === combinedSlug) title.textContent = "Forecasts, alerts and live radar on Android";
  heading.append(label, title);
  if (project.slug === combinedSlug) {
    const subtitle = document.createElement('p');
    subtitle.className = 'weather-subtitle';
    label.textContent = 'The Weather Network';
    subtitle.textContent = 'Android App Design · Data Visualization · Mobile Experiences · Premium App Takeover';
    heading.append(subtitle);
  }
  article.replaceChildren(heading);
  if (index === loanIndex) {
    const {renderProblemLoans} = await import('./assets/case-studies/Problem-Loan-Management-Application/story.js');
    renderProblemLoans(article);
  } else if (project.slug === fundTracker.slug) {
    const {renderFundTracker} = await import('./assets/case-studies/Fund-Tracker/story.js');
    renderFundTracker(article);
  } else if (project.slug === 'EDB-Product-Transfer-User-Research') {
    const {renderEDB} = await import('./assets/case-studies/EDB-Product-Transfer-User-Research/story.js');
    renderEDB(article, project);
  } else if (project.slug === 'CIBC-Aventura-Rewards-Hub') {
    const {renderAventura} = await import('./assets/case-studies/CIBC-Aventura-Rewards-Hub/review/story.js');
    await renderAventura(article);
  } else if (project.slug === 'QuickBooks') {
    const {renderQuickBooks} = await import('./assets/case-studies/QuickBooks/story.js');
    renderQuickBooks(article, project);
  } else if (project.slug === combinedSlug) {
    renderWeatherStory(article, android, premium);
  } else {
  const companies = {
    'EDB-Product-Transfer-User-Research': 'Bank of Montreal',
    'CIBC-Virtual-assistant-digital-callback': 'CIBC',
    'CIBC-ATM-Design-Library': 'CIBC',
    'CIBC-Aventura-Rewards-Hub': 'CIBC',
    'CIBC-Investor-s-Edge-projects': 'CIBC',
    'iPad-Weather-app-redesigned': 'The Weather Network'
  };
  label.textContent = companies[slug] || 'Selected work';
  title.textContent = project.title.replace(/^CIBC /, '').replace('Virtual assistant - digital callback', 'Digital callbacks in the Virtual Assistant');
  article.classList.add('case-editorial');
  let section;
  let embedIndex = 0;
  function addText(text) {
    if (!section) {
      section = document.createElement('div');
      section.className = 'case-copy';
      article.append(section);
    }
    const lines = text.replace(/\r/g, '').split('\n').map(s => s.trim()).filter(Boolean);
    for (const line of lines) {
      const clean = line.replace(/^[\p{Extended_Pictographic}\uFE0F]+\s*/u, '');
      if (!clean) continue;
      const isHeading = clean.length < 68 && !/[.!?:]$/.test(clean) && !/^[•✔-]|^\d+[.)]|^https?:/.test(clean);
      const el = document.createElement(isHeading ? 'h2' : 'p');
      if (/^https?:\/\//.test(clean)) {
        const link = document.createElement('a');
        link.href = clean; link.textContent = clean; link.target = '_blank'; link.rel = 'noopener noreferrer';
        el.append(link);
      } else el.textContent = clean;
      section.append(el);
    }
  }
  for (const part of project.text.split(/(\[IMAGE \d+\]|\[EMBED\])/)) {
    const imageMatch = part.match(/^\[IMAGE (\d+)\]$/);
    if (imageMatch) {
      const asset = project.images[Number(imageMatch[1]) - 1];
      if (!asset) continue;
      const figure = document.createElement('figure');
      figure.className = 'case-figure';
      const image = document.createElement('img');
      image.src = asset.src; image.alt = `${project.title} — original visual ${imageMatch[1]}`;
      if (asset.width && asset.height) { image.width = asset.width; image.height = asset.height; }
      image.loading = Number(imageMatch[1]) === 1 ? 'eager' : 'lazy';
      figure.append(image);
      const previous = article.lastElementChild;
      if (previous?.classList.contains('case-figure')) {
        const group = document.createElement('div');
        group.className = 'case-gallery';
        previous.before(group);
        group.append(previous, figure);
      } else if (previous?.classList.contains('case-gallery')) {
        previous.append(figure);
      } else {
        article.append(figure);
      }
      section = null;
    } else if (part === '[EMBED]') {
      const url = project.embeds[embedIndex++];
      if (url) {
        const figure = document.createElement('div'); figure.className = 'case-embed';
        const link = document.createElement('a'); link.href = url; link.target = '_blank'; link.rel = 'noopener noreferrer';
        link.textContent = /youtube|vimeo/.test(url) ? 'Watch original video ↗' : 'Open original prototype ↗';
        figure.append(link); article.append(figure); section = null;
      }
    } else if (part.trim()) addText(part.trim());
  }
  }
  if (!['Problem-Loan-Management-Application','CIBC-Aventura-Rewards-Hub'].includes(project.slug)) addProjectGlance(article, project.slug);
  if (project.slug === 'fund-tracker') {
    const { mountFundDemo } = await import('./assets/case-studies/Fund-Tracker/demo.js');
    mountFundDemo(article);
  } else if (project.slug === 'CIBC-Virtual-assistant-digital-callback') {
    const { mountCallbackDemo } = await import('./assets/case-studies/CIBC-Virtual-assistant-digital-callback/demo.js');
    mountCallbackDemo(article);
  } else if (project.slug === 'EDB-Product-Transfer-User-Research') {
    const { mountEDBInteractive } = await import('./assets/case-studies/EDB-Product-Transfer-User-Research/demo.js');
    mountEDBInteractive(article);
  }
  const following = projects[(index + 1) % projects.length];
  const link = document.createElement('a');
  link.href = `project.html?project=${encodeURIComponent(following.slug)}`;
  link.textContent = `Next project → ${following.title}`;
  next.append(link);
  }
} catch (error) {
  article.classList.add('case-heading');
  article.textContent = 'This project could not be loaded. Please return to the portfolio.';
} finally {
  article.removeAttribute('aria-busy');
}

function renderWeatherStory(target, android, premium) {
  const story = document.createElement('div');
  story.className = 'weather-story';
  target.append(story);
  const base = 'assets/case-studies/The-Weather-Network-Mobile-Experience/';
  function el(tag, text, cls) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  }
  function figure(src, alt, cls = '') {
    const f = el('figure', null, 'weather-figure ' + cls);
    const img = el('img');
    img.src = src; img.alt = alt; img.loading = 'lazy'; img.decoding = 'async';
    f.append(img);
    return f;
  }
  function section(number, title, paragraphs, image, alt, layout = '') {
    const s = el('section', null, 'weather-section ' + layout);
    const copy = el('div', null, 'weather-copy');
    copy.append(el('p', number, 'weather-kicker'), el('h2', title));
    paragraphs.forEach(p => copy.append(el('p', p)));
    s.append(copy);
    if (image) s.append(figure(base + image + '.webp', alt));
    story.append(s);
    return s;
  }
  const hero = figure(base + 'hyper-local-forecasts.webp', 'Android forecast screen and 14-day forecast component', 'weather-hero');
  hero.querySelector('img').loading = 'eager';
  story.append(hero);
  const overview = el('section', null, 'weather-overview');
  overview.append(el('p', 'Project Overview', 'weather-kicker'), el('h2', 'What belongs on the forecast screen?'));
  overview.append(el('p', 'The first screen brings together current conditions, hourly forecasts and the next 14 days. Alerts and radar provide more detail when conditions change.'));
  overview.append(el('p', 'I worked on the Android app and explored a branded splash screen for the Premium App Takeover.'));
  story.append(overview);

  const showcase = el('section', null, 'weather-showcase');
  const heading = el('h2', 'The Android app on phone and tablet');
  heading.id = 'android-showcase';
  showcase.append(heading, el('p', 'The phone view moves from current conditions to short- and long-range forecasts. On the tablet, the app brings together precipitation maps, breaking news, video coverage and photos shared by the community.'));
  const recording = el('video');
  recording.controls = true;
  recording.playsInline = true;
  recording.preload = 'none';
  recording.poster = base + 'weather-network-poster.webp';
  recording.src = base + 'weather-network-android-showcase.mp4';
  recording.setAttribute('aria-labelledby', heading.id);
  const player = el('figure', null, 'weather-figure');
  player.append(recording);
  showcase.append(player, el('p', 'Official Android app showcase by The Weather Network', 'weather-kicker'));
  story.append(showcase);

  const features = [
    ['01', 'Hyper-local Weather Forecasts', [
      'The overview puts temperature and precipitation probability first. The 14-day view lets people plan further ahead.'
    ], 'forecast-14-day', 'Supporting 14-day forecast component', 'weather-focus'],
    ['02', 'Interactive Radar & Maps', [
      'Interactive map controls, precipitation indicators and a time-based playback interface help users explore the location, movement and intensity of weather systems.'
    ], 'live-radar-maps', 'Radar map with precipitation legend and playback controls', 'weather-reverse'],
    ['03', 'Severe Weather Alerts', [
      'The alert experience uses distinct severity indicators, color, iconography and structured information to differentiate weather warnings, watches and special weather statements.',
      'Detailed alert views provide additional context, including affected locations, active periods and information from issuing authorities.'
    ], 'weather-alerts', 'Weather alert cards and detailed warning screen', 'weather-alerts'],
    ['04', 'Precipitation Data Visualization', [
      'Intensity charts, clearly differentiated precipitation types and forecast time ranges help users understand when precipitation is expected to begin, change or end.'
    ], 'precipitation-graphs', 'Precipitation intensity chart and radar map', 'weather-focus'],
    ['05', 'Weather Widgets', [
      'Different widget sizes support varying levels of information density, from current conditions to hourly and multi-day forecasts.'
    ], 'weather-widgets', 'Three weather widget formats', 'weather-wide'],
    ['06', 'Outdoor & Environmental Reports', [
      'The outdoor reports experience brings together environmental information such as air quality, UV exposure, pollen, bugs and health-related conditions.',
      'Structured risk indicators, color-coded scales and contextual guidance help communicate environmental conditions in an approachable format.'
    ], 'outdoor-reports', 'UV report with risk scale and environmental report cards', 'weather-reverse'],
    ['07', 'Live Storm Coverage', [
      'The Storm Centre experience combines severe weather updates, video coverage and summarized editorial information within a dedicated mobile experience.'
    ], 'storm-coverage', 'Storm Centre editorial and video coverage screen', 'weather-focus']
  ];
  for (const [n, title, paragraphs, image, alt, layout] of features) {
    const s = section(n + ' / Android', title, paragraphs, image, alt, layout);
    if (n === '03') s.append(figure(base + 'alert-severity-cards.webp', 'Warning, statement and watch severity cards', 'weather-alert-cards'));
  }
  const original = el('section', null, 'weather-original');
  original.append(el('p', 'Android design explorations', 'weather-kicker'), el('h2', 'Selected original artwork'));
  original.append(el('p', 'My Android work included redesigning the video section, login radius, UV report, allergy report and custom notifications. Tools: Sketch, Illustrator, InVision.'));
  const gallery = el('div', null, 'weather-gallery');
  android.images.forEach((asset, i) => gallery.append(figure(asset.src, 'Original Android design artwork ' + (i + 1))));
  original.append(gallery); story.append(original);
  const p = el('section', null, 'weather-premium');
  p.append(el('p', '08 — Premium App Takeover', 'weather-kicker'), el('h2', 'A branded splash screen'));
  p.append(el('p', 'The premium takeover concept introduced a client advertisement on the splash screen, using the client’s skin as the weather background without overpowering The Weather Network brand.'));
  p.append(el('p', 'A separate video feature concept explored redesigning the new features screen to encourage users to upload content in the video section.'));
  p.append(el('p', 'UI and UX design · Sketch, Flinto', 'weather-meta'));
  const media = el('div', null, 'weather-gallery');
  media.append(figure('assets/a8d0388939fe2d04.png', 'Original Premium App Takeover cover artwork'));
  premium.embeds.forEach((url, i) => {
    const link = el('a', i ? 'Watch video feature concept ↗' : 'Watch premium takeover concept ↗');
    link.href = url; link.target = '_blank'; link.rel = 'noopener noreferrer';
    media.append(link);
  });
  p.append(media); story.append(p);
  const reflection = el('section', null, 'weather-overview');
  reflection.append(el('p', '09 — Project Reflection', 'weather-kicker'), el('h2', 'Reading the forecast at a glance'));
  reflection.append(el('p', 'A widget has room for a few readings. A storm warning needs an affected area, an active period and a source. I used the space available in each view to decide how much detail to show.'));
  story.append(reflection);
}
