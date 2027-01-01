const base = 'assets/case-studies/EDB-Product-Transfer-User-Research/';
const preview = base + 'presentation/';
export function renderEDB(article, project) {
  const css = document.createElement('link');
  css.rel = 'stylesheet'; css.href = preview + '../story.css'; document.head.append(css);
  const heading = article.querySelector('.case-heading');
  heading.querySelector('.case-label').textContent = 'BMO — Everyday Banking';
  heading.querySelector('h1').textContent = 'Making account plan changes a self-service banking experience.';
  const sub = document.createElement('p');
  sub.className = 'edb-subtitle';
  sub.textContent = 'Digital Banking · End-to-End Journey Design · User Research · Responsive Web';
  heading.append(sub);
  const root = el('div', '', 'edb-story'); article.append(root);
  function el(tag, text = '', cls = '') {
    const n = document.createElement(tag);
    if (text) n.textContent = text;
    if (cls) n.className = cls;
    return n;
  }
  function section(kicker, title, paragraphs = []) {
    const s = el('section', '', 'edb-section');
    if (kicker) s.append(el('p', kicker, 'edb-kicker'));
    s.append(el('h2', title));
    paragraphs.forEach(p => s.append(el('p', p, 'edb-copy')));
    root.append(s); return s;
  }
  const dialog = el('dialog', '', 'edb-dialog');
  dialog.setAttribute('aria-label', 'Design image preview');
  const close = el('button', 'Close preview', 'edb-close'); close.type = 'button';
  close.onclick = () => dialog.close();
  const full = el('img'); full.alt = '';
  const caption = el('p');
  const fullLink = el('a','Open image at full resolution ↗','edb-link');
  fullLink.target = '_blank'; fullLink.rel = 'noopener noreferrer';
  full.addEventListener('load', () => { fullLink.href = full.src; });
  dialog.append(close, caption, fullLink, full); root.append(dialog);
  function figure(file, label, original) {
    const fig = el('figure', '', 'edb-figure');
    const button = el('button', '', 'edb-image'); button.type = 'button';
    const img = el('img'); img.src = preview + file + '.webp'; img.alt = label; img.loading = 'lazy'; img.decoding = 'async';
    button.setAttribute('aria-label', 'Expand ' + label);
    button.append(img);
    button.onclick = () => {
      full.src = original || img.src; full.alt = label; caption.textContent = label;
      dialog.showModal();
    };
    const isDetail = file.startsWith('entry-') || file.endsWith('-detail');
    fig.append(button, el('figcaption', isDetail ? label + ' · Detail' : label));
    return fig;
  }
  function original(n) { return project.images[n - 1].src; }
  function pair(s, desktop, mobile, label, n) {
    const row = el('div', '', 'edb-pair');
    row.append(figure(desktop, label + ' · Desktop', original(n)), figure(mobile, label + ' · Mobile', original(n)));
    s.append(row);
  }
  function list(s, entries, cls = 'edb-list') {
    const dl = el('dl', '', cls);
    entries.forEach(([term, desc]) => {
      const item = el('div'); item.append(el('dt', term), el('dd', desc)); dl.append(item);
    }); s.append(dl); return dl;
  }
  const overview = section('Project overview', 'Bringing account servicing into digital banking', [
    'The EDB Product Transfer initiative explored how customers could change their existing banking account plans through self-service. A change required customers to understand available options, compare features and costs, and review the selected plan.',
    'I designed the journey from discovering a plan change through review and confirmation, with mobile and desktop prototypes.'
  ]);
  list(heading, [['Company','BMO'],['Role','Senior Product Designer'],['Platform','Mobile & Desktop'],['Focus','Digital Account Servicing'],['Scope','Experience Strategy, Research, Interaction Design & Prototyping']], 'edb-meta');
  const hero = el('div','','edb-hero');
  hero.append(figure('selection-desktop','Account plan selection · Desktop',original(4)), figure('selection-mobile','Account plan selection · Mobile',original(4)));
  overview.before(hero);
  const role = section('', 'My role', ['I led experience design across the journey, including research synthesis, entry-point exploration, information architecture, interaction and visual design, responsive prototyping and stakeholder alignment.']);
  const opportunity = section('01 / Customer journey', 'Moving account plan changes into self-service banking', [
    'The design challenge was deciding how much information customers needed at each stage. Plan summaries needed to support a quick first scan, with more detail available for evaluation and review.'
  ]);
  list(opportunity, [['Discover','Find where to change a plan.'],['Understand','Identify features, benefits and costs.'],['Compare','Evaluate differences from the current plan.'],['Complete','Review the selection and when it takes effect.']], 'edb-objectives');
  opportunity.append(el('p','Simplified experience overview','edb-kicker'));
  const journey = el('ol','','edb-journey');
  ['Discover','Explore','Compare','Select','Review','Confirm'].forEach(t => journey.append(el('li',t)));
  opportunity.append(journey, el('p','The application uses three steps: upgrade your account, review your plan and confirmation.','edb-note'));
  const research = section('02 / Research & design direction', 'Using research to inform the experience', [
    'The study documentation describes moderated usability testing with a Figma prototype over two weeks. The sample included 10 participants with prior digital banking experience, a mix of mobile and desktop users and varying familiarity with account management.',
    'The sessions examined navigation from entry points, understanding and comparison of plans, and confidence during plan decisions.'
  ]);
  const findings = [
    ['Navigation','Participants moved through the prototype on mobile and desktop. The study noted that the step progression and navigation supported the journey.'],
    ['Comparison','Participants relied on the side-by-side layout to evaluate plan differences and trade-offs.'],
    ['Information hierarchy','Summaries, progressive disclosure and supporting details helped participants scan key plan information.'],
    ['Review and confirmation','The study associated clear steps, visible confirmation states and effective dates with feeling comfortable completing the process.'],
    ['Device preference','Most participants preferred mobile, according to the study summary. Some participants saw only one platform.']
  ];
  list(research, findings, 'edb-findings');
  const refs = el('details','','edb-refs'); refs.append(el('summary','Original research slides'));
  [10,11,12,13].forEach((n,i) => {
    const b = el('button','View research slide ' + (i+1),'edb-link'); b.type='button';
    b.onclick=()=>{full.src=original(n);full.alt='Research slide '+(i+1);caption.textContent=full.alt;dialog.showModal();}; refs.append(b);
  }); research.append(refs);
  const mapping = section('', 'From observations to design decisions', ['The following connections reflect the study’s observations and the patterns visible in the designs. They describe prototype design decisions.']);
  list(mapping, [
    ['Comparison → aligned features','The comparison screen places the current and recommended plans beside the same feature rows.'],
    ['Information hierarchy → expandable detail','Plan summaries show key benefits first. “View more plan details” and the comparison view provide additional information.'],
    ['Review → explicit dates','The review screen lists the monthly fee, fee start date and plan start date before confirmation.']
  ], 'edb-findings');
  const entry = section('03 / Designing the experience','Making account plan changes easier to discover',[
    'MVP1 explorations place the entry in Chequing Account Details and Manage Account. The MVP2 exploration places it on the Bank Services landing page. These designs document proposed entry points, with no launch status established here.'
  ]);
  const entries=el('div','','edb-entry');
  [['entry-details','MVP1 · Chequing Account Details'],['entry-manage','MVP1 · Manage Account'],['entry-services','MVP2 · Bank Services']].forEach(([f,l])=>entries.append(figure(f,l)));
  entry.append(entries);
  const select=section('Step 1 / Plan selection','Helping customers understand their options',[
    'The contextual upgrade design presents the current Performance plan alongside a recommended Premium plan. The customer-initiated exploration presents multiple alternatives with individual selection controls and a current-plan reference.'
  ]);
  pair(select,'selection-desktop','selection-mobile','Contextual upgrade',4);
  pair(select,'customer-desktop','customer-mobile','Customer-initiated upgrade',5);
  const compare=section('', 'Making differences between account plans visible',[
    'The comparison aligns the current and recommended plans by feature. Rows are grouped into Everyday Banking, Added protection, Travel needs and Additional features, with the monthly fee shown near the top.'
  ]);
  pair(compare,'comparison-desktop','comparison-mobile','Plan comparison',6);
  const explore=section('', 'Exploring alternative plans',[
    'The Explore Other Plans screen presents additional plan options within step 1. On mobile, the current plan is available in an expandable section below the alternatives.'
  ]);
  pair(explore,'explore-desktop','explore-mobile','Explore other plans',7);
  const disclosure=section('', 'Information across the decision',[
    'The selection view starts with plan summaries and benefits. The comparison expands the feature detail, while the review screen brings the chosen plan, fee and start dates together.'
  ]);
  const details=el('div','','edb-details');
  [['summary-detail','Plan summary and key benefits',4],['comparison-detail','Aligned feature comparison',6],['review-detail','Selected plan and start dates',8]].forEach(([f,l,n])=>details.append(figure(f,l,original(n))));
  disclosure.append(details);
  const final=section('Steps 2 & 3 / Review and confirmation','Verifying the selection and its outcome',[
    'Review shows the new plan and its fee and start dates alongside the available terms and confirmation controls. The confirmation design repeats the plan details and indicates that the change is being processed.'
  ]);
  pair(final,'review-desktop','review-mobile','Step 2 · Review',8);
  pair(final,'confirmation-desktop','confirmation-mobile','Step 3 · Confirmation',9);
  const responsive=section('04 / Responsive experience','Designing across mobile and desktop',[
    'Desktop places plan information side by side. The mobile selection designs stack alternatives and offer an expandable current-plan section. In the mobile comparison, feature groups can be expanded within the narrower layout.',
    'Review and confirmation retain the same step sequence, with actions arranged vertically on mobile.'
  ]);
  const proto=section('', 'Interactive prototype', ['Explore the original Figma prototype if you have access.']);
  const link=el('a','Open Figma prototype ↗','edb-link'); link.href=project.embeds[0];link.target='_blank';link.rel='noopener noreferrer';proto.append(link);
  section('05 / Validation & reflection','What the study can tell us',[
    'The findings come from moderated prototype sessions with a limited sample. Some participants saw only mobile or desktop. The study does not establish live adoption, conversion or production performance.',
    'The plan comparison, progressive disclosure and review pattern could be useful in other servicing journeys. Their use elsewhere has not been documented.'
  ]);
}
