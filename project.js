const article = document.querySelector('#case-content');
const next = document.querySelector('.case-next');
const slug = new URLSearchParams(location.search).get('project');
try {
  const response = await fetch('case-studies.json');
  if (!response.ok) throw new Error('Could not load project list');
  const projects = await response.json();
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
  heading.append(label, title);
  article.append(heading);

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
      figure.append(image); article.append(figure); section = null;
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
  const following = projects[(index + 1) % projects.length];
  const link = document.createElement('a');
  link.href = `project.html?project=${encodeURIComponent(following.slug)}`;
  link.textContent = `Next project → ${following.title}`;
  next.append(link);
} catch (error) {
  article.classList.add('case-heading');
  article.textContent = 'This project could not be loaded. Please return to the portfolio.';
}
