// Source 04. Each row of the map reads across this same ordered list.
const stages = [
  {
    title: 'Access & Triage',
    goal: 'Find assigned work and understand status.',
    actions: 'Open My Workflows / All Workflows. Search, filter, select a connection or facility and review badges.',
    pain: 'Long lists, unclear ownership and many statuses.',
    opportunity: 'Better filtering and clearer workflow badges for faster triage.'
  },
  {
    title: 'Review Loan Context',
    goal: 'Understand the connection and its related records.',
    actions: 'Review the connection, entities, facilities, availments, account details and user access context.',
    pain: 'Dense financial data and hierarchical relationships are hard to scan.',
    opportunity: 'Show the hierarchy clearly, reveal details progressively and simplify layouts.'
  },
  {
    title: 'Assumptions & Scenario Entry',
    goal: 'Enter and maintain scenario values.',
    actions: 'Use assumption and scenario tables. Roll over to the current quarter and enter cash, security, direct cost and related values.',
    pain: 'Spreadsheet complexity, quarter dependencies and many editable fields.',
    opportunity: 'Stronger table patterns, clearer edit states, validation and guidance.'
  },
  {
    title: 'Recovery Strategy Screens',
    goal: 'Define the recovery approach.',
    actions: 'Work across Restructuring, Asset Realization, Liquidation and O/S Amount screens.',
    pain: 'Switching between modules and reviewing the same data repeatedly.',
    opportunity: 'Consistent interactions, shared layouts and reusable components.'
  },
  {
    title: 'Connection Level Distribution',
    goal: 'Allocate amounts across the connection.',
    actions: 'Review the recovery schedule, toggle historical assumptions and edit cash, security and direct cost. Allocate percentages across entities, facilities and availments.',
    pain: 'Long tables are hard to scan. Percentages must reconcile to 100%.',
    opportunity: 'Two tables, visible totals, inline validation and accordion sections.'
  },
  {
    title: 'Aggregate & Under 1MM',
    goal: 'Consolidate values for business lines and country-level under 1MM items.',
    actions: 'Review Aggregate / Reconciliation and the under 1MM country section. Compare totals.',
    pain: 'Mixed grouping logic, long screens and overlapping categories.',
    opportunity: 'Clear sections, country grouping, accordions and better information architecture.'
  },
  {
    title: 'FX Adjustment & Approval',
    goal: 'Apply final portfolio adjustments and move through approvals.',
    actions: 'Select a quarter, review PLM values, enter PCL/ACL adjustments and check balances after adjustment. Submit for Reporting Super User approval.',
    pain: 'Unclear editable and read-only fields, hard-to-find rejection feedback and ambiguous status.',
    opportunity: 'Distinct editable columns, clearer rejection comments and consistent page-level status badges.'
  },
  {
    title: 'Final Approval, Reports & Export',
    goal: 'Complete the workflow and generate outputs.',
    actions: 'Receive approvals, preview reports, download or export the Finance Extract and complete reporting.',
    pain: 'Confidence in final numbers, clarity of handoff and readiness of reports.',
    opportunity: 'Preview before export, clearer completion states, consistent naming and audit visibility.'
  }
];

const lanes = [
  ['goal', 'Goal'],
  ['actions', 'Key actions'],
  ['pain', 'Pain points'],
  ['opportunity', 'UX opportunities']
];

const feelings = [
  ['Overwhelmed', 'Many tasks, data and statuses to process.'],
  ['Learning', 'Understanding the loan and related data.'],
  ['Working', 'Entering data and exploring recovery options.'],
  ['Validating', 'Reconciling and reviewing totals.'],
  ['Aligned', 'Making final adjustments and submitting.'],
  ['Confident', 'Workflow complete and reports ready.']
];

const outcomes = [
  ['Reduced Excel dependency', 'Core workflows, calculations and reporting managed in one place.'],
  ['Streamlined approvals', 'Clearer ownership, status visibility and faster movement through the approval process.'],
  ['Improved clarity for complex financial workflows', 'Simpler navigation, better data visualization and consistent patterns across modules.']
];

function journeyMap() {
  return `<div class="plm-map">
    <div class="map-roles">
      <p><b>Primary user</b> Banking User</p>
      <p><b>Supporting roles</b> Credit Approver, Local VP, Portfolio VP, Reporting User, Reporting Super User</p>
    </div>
    <table aria-label="Eight stages of the banking user journey">
      <thead><tr><th scope="col">Stage</th>
      ${stages.map((stage, i) => `<th scope="col"><span>0${i + 1}</span>${stage.title}</th>`).join('')}
      </tr></thead>
      <tbody>${lanes.map(([key, label]) => `<tr class="map-${key}">
        <th scope="row">${label}</th>${stages.map(stage => `<td>${stage[key]}</td>`).join('')}
      </tr>`).join('')}</tbody>
    </table>
    <div class="map-feelings">
      <b>User experience</b>
      <div>
        <svg aria-hidden="true" viewBox="0 0 600 40" preserveAspectRatio="none">
          <path d="M50 18 C100 18 100 29 150 29 S200 20 250 20 S300 25 350 25 S400 25 450 25 S500 5 550 5"/>
          ${[18,29,20,25,25,5].map((y,i) => `<circle cx="${50 + 100*i}" cy="${y}" r="3.5"/>`).join('')}
        </svg>
        <ol>${feelings.map(([label, copy]) => `<li><b>${label}</b>${copy}</li>`).join('')}</ol>
      </div>
    </div>
    <div class="map-results"><b>Key outcomes</b>
      ${outcomes.map(([label, copy]) => `<p><b>${label}</b>${copy}</p>`).join('')}
    </div>
  </div>`;
}

// Source 05. All coordinates are in the same SVG viewBox. Each decision has
// one forward path and a return path to the corresponding editing workflow.
const groups = [
  [0, 590, '01', 'Banking / Credit Workflow', 'Create and submit a connection workflow for credit approval'],
  [600, 222, '02', 'Portfolio / Aggregation Workflow', 'Aggregate connection and country-level submissions'],
  [832, 296, '03', 'Reporting Workflow', 'Apply FX and PCL/ACL adjustments and generate reports']
];

const nodes = [
  // x, y, width, height, state, heading lines, supporting lines
  [28, 94, 192, 132, 'start', ['My Workflows /', 'All Workflows'], ['Access PLM and', 'open a workflow']],
  [260, 94, 180, 132, 'process', ['Open Connection', 'Workflow'], ['Select and open', 'the connection']],
  [480, 94, 180, 132, 'process', ['Review Connection', 'Overview'], ['View key details', 'and current status']],
  [700, 80, 258, 160, 'process', ['Complete Core Inputs'], ['Connection Assumptions', 'Asset Realization', 'Liquidation', 'Connection Level Distribution']],
  [998, 94, 174, 132, 'process', ['Submit Workflow'], ['Send for approvals']],
  [214, 310, 236, 90, 'decision', ['Credit Approved?'], ['Credit Approver / Credit Admin']],
  [532, 310, 236, 90, 'decision', ['Local VP Approved?'], ['Local VP Approver']],
  [850, 310, 236, 90, 'decision', ['Portfolio VP Approved?'], ['Portfolio VP Approver']],
  [214, 456, 236, 76, 'rejected', ['Credit Rejected'], ['Back to Banking User for revisions']],
  [532, 456, 236, 76, 'rejected', ['Local VP Rejected'], ['Back to Banking User for revisions']],
  [850, 456, 236, 76, 'rejected', ['Portfolio VP Rejected'], ['Back to Banking User for revisions']],
  [55, 687, 275, 105, 'process', ['Aggregate / Reconciliation'], ['Consolidate approved', 'connection data']],
  [453, 662, 266, 99, 'process', ['Under 1MM Inputs'], ['Country-level submissions', '(below 1MM)']],
  [853, 687, 260, 105, 'approved', ['Portfolio-level Data Ready'], ['All data aggregated', 'and reconciled']],
  [28, 922, 182, 107, 'process', ['FX Adjustment'], ['Apply FX rates and', 'prepare data']],
  [250, 922, 205, 107, 'process', ['Reporting User Enters', 'PCL / ACL Adjustments'], ['Input and review', 'adjustment values']],
  [495, 922, 200, 107, 'decision', ['Reporting Super', 'User Approval?'], []],
  [747, 922, 182, 107, 'approved', ['FX Adjustment', 'Approved'], ['Finalized for reporting']],
  [969, 922, 203, 107, 'end', ['Reports & Finance', 'Extract'], ['Generate reports and', 'send to Finance']],
  [307, 1049, 220, 62, 'rejected', ['FX Adjustment Rejected'], ['Revise and resubmit']]
];

const paths = [
  ['M220 160H260'], ['M440 160H480'], ['M660 160H700'], ['M958 160H998'],
  ['M1085 226V270H332V310'],
  ['M450 355H532','yes'], ['M768 355H850','yes'],
  ['M1086 355H1186V740H1113','yes'],
  ['M332 400V456','no'], ['M650 400V456','no'], ['M968 400V456','no'],
  ['M968 532V561H124V226','no'],
  ['M650 532V561','no',false], ['M332 532V561','no',false],
  ['M330 740H389V711H453'], ['M719 711H782V740H853'],
  ['M389 740V778H782V740','process',false],
  ['M55 740H14V975H28','yes'],
  ['M210 975H250'], ['M455 975H495'], ['M695 975H747','yes'], ['M929 975H969','yes'],
  ['M595 1029V1080H527','no'], ['M307 1080H119V1029','no']
];

const branchLabels = [
  [491, 345, 'Yes'], [809, 345, 'Yes'], [1133, 345, 'Yes'],
  [351, 432, 'No'], [669, 432, 'No'], [987, 432, 'No'],
  [721, 965, 'Yes'], [576, 1070, 'No']
];

function flowNode([x, y, width, height, state, title, copy]) {
  const center = x + width / 2;
  const start = y + (height - (title.length * 20 + copy.length * 18 + (copy.length ? 7 : 0))) / 2 + 15;
  const lines = (text, top, spacing) => text.map((line,i) =>
    `<tspan x="${center}" y="${top + i * spacing}">${line}</tspan>`).join('');
  return `<g class="node ${state}">
    <rect x="${x}" y="${y}" width="${width}" height="${height}" rx="7"/>
    <text class="node-title">${lines(title,start,20)}</text>
    ${copy.length ? `<text class="node-copy">${lines(copy,start + title.length * 20 + 7,18)}</text>` : ''}
  </g>`;
}

function userFlow() {
  const description = 'Banking users submit connection inputs for credit, local VP and portfolio VP approval. Each rejection returns to the banking user. Portfolio approval leads to aggregation and reconciliation with country submissions. The reporting user enters FX and PCL/ACL adjustments. Rejection returns to FX Adjustment. Approval leads to reports and the Finance Extract.';
  return `<div class="plm-flow">
    <div class="flow-legend">
      <span>WIP / user action</span><span>Pending approval</span><span>Approved / complete</span><span>Rejected / rework</span>
    </div>
    <svg viewBox="0 0 1200 1128" role="img" aria-label="Problem Loan Management high-level user flow">
      <desc>${description}</desc>
      <defs>${['process','yes','no'].map(state => `<marker id="arrow-${state}" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto" markerUnits="userSpaceOnUse"><path class="${state}" d="M0 0L7 3.5L0 7Z"/></marker>`).join('')}</defs>
      ${groups.map(([y,h,index,title,copy]) => `<g>
        <rect class="flow-group" x="0" y="${y}" width="1200" height="${h}" rx="10"/>
        <text x="28" y="${y+35}" class="group-number">${index}</text>
        <text x="66" y="${y+35}" class="group-title">${title}</text>
        <text x="66" y="${y+57}" class="group-copy">${copy}</text>
      </g>`).join('')}
      <text x="1172" y="35" class="flow-role">Banking User / Super Banking User</text>
      <text x="1172" y="867" class="flow-role">Reporting User</text>
      ${paths.map(([d,state='process',arrow=true]) => `<path class="connector ${state}" d="${d}" ${arrow ? `marker-end="url(#arrow-${state})"` : ''}/>`).join('')}
      ${nodes.map(flowNode).join('')}
      ${branchLabels.map(([x,y,label]) => `<text x="${x}" y="${y}" class="branch ${label.toLowerCase()}">${label}</text>`).join('')}
    </svg>
    <p class="plm-sr">${description}</p>
  </div>`;
}

const diagrams = {
  journey: {
    label: 'User Journey Map',
    title: 'Understanding the end-to-end problem loan management experience',
    description: 'The banking user’s goal is to manage problem loans efficiently, submit accurate assumptions and adjustments, and move records through approval and reporting.',
    content: journeyMap
  },
  flow: {
    label: 'High-Level User Flow',
    title: 'Translating complex financial business processes into predictable interactions',
    description: 'Follow the connection from banking and credit review through portfolio reconciliation, adjustments and reporting.',
    content: userFlow
  }
};

export function diagram(key) {
  const {label, title, description, content} = diagrams[key];
  return `<figure class="plm-diagram" data-diagram="${key}">
    <header><p class="ft-label">${label}</p><h3>${title}</h3><p>${description}</p></header>
    <div class="diagram-tools">
      <span>Scroll horizontally to explore →</span>
      <button type="button" aria-haspopup="dialog" aria-label="Expand ${label}">Expand diagram ↗</button>
    </div>
    <div class="diagram-scroll" role="region" tabindex="0" aria-label="${label}">${content()}</div>
  </figure>`;
}

export function installDiagrams(article) {
  const dialog = document.createElement('dialog');
  dialog.className = 'plm-diagram-viewer';
  dialog.setAttribute('aria-labelledby', 'diagram-title');
  dialog.innerHTML = `<header>
    <b id="diagram-title"></b>
    <div class="diagram-controls">
      <button type="button" aria-label="Zoom out">−</button>
      <output aria-label="Zoom level">100%</output>
      <button type="button" aria-label="Zoom in">+</button>
      <button type="button" class="diagram-reset">Reset</button>
      <form method="dialog"><button autofocus>Close ×</button></form>
    </div>
  </header>
  <div class="diagram-scroll" role="region" tabindex="0" aria-label="Pan the expanded diagram"></div>`;
  document.body.append(dialog);
  const viewport = dialog.querySelector('.diagram-scroll');
  const [minus, plus, reset] = dialog.querySelectorAll('.diagram-controls > button');
  let zoom = 1;
  let pinch;
  function scale(value, x = 0, y = 0) {
    const next = Math.max(.5, Math.min(2.5, value));
    const ratio = next / zoom;
    const left = (viewport.scrollLeft + x) * ratio - x;
    const top = (viewport.scrollTop + y) * ratio - y;
    zoom = next;
    viewport.firstElementChild.style.zoom = zoom;
    dialog.querySelector('output').textContent = Math.round(zoom * 100) + '%';
    minus.disabled = zoom <= .5;
    plus.disabled = zoom >= 2.5;
    viewport.scrollTo(left, top);
  }
  minus.onclick = () => scale(zoom - .25);
  plus.onclick = () => scale(zoom + .25);
  reset.onclick = () => scale(1);
  const distance = touches => Math.hypot(touches[0].clientX - touches[1].clientX, touches[0].clientY - touches[1].clientY);
  viewport.addEventListener('touchstart', event => {
    if (event.touches.length === 2) pinch = {distance: distance(event.touches), zoom};
  }, {passive:true});
  viewport.addEventListener('touchmove', event => {
    if (!pinch || event.touches.length !== 2 || !pinch.distance) return;
    event.preventDefault();
    const [a,b] = event.touches;
    const rect = viewport.getBoundingClientRect();
    scale(pinch.zoom * distance(event.touches) / pinch.distance,
      (a.clientX + b.clientX) / 2 - rect.left, (a.clientY + b.clientY) / 2 - rect.top);
  }, {passive:false});
  viewport.addEventListener('touchend', () => { pinch = undefined; });
  dialog.addEventListener('close', () => viewport.replaceChildren());
  for (const figure of article.querySelectorAll('[data-diagram]')) {
    const key = figure.dataset.diagram;
    const preview = figure.querySelector('.diagram-scroll');
    const button = figure.querySelector('button');
    button.onclick = () => {
      dialog.querySelector('b').textContent = diagrams[key].label;
      viewport.append(preview.firstElementChild.cloneNode(true));
      for (const marker of viewport.querySelectorAll('marker')) {
        const id = marker.id;
        marker.id = 'expanded-' + id;
        viewport.querySelectorAll(`[marker-end="url(#${id})"]`).forEach(path =>
          path.setAttribute('marker-end', `url(#${marker.id})`));
      }
      dialog.showModal();
      zoom = 1;
      scale(1);
      viewport.scrollTo(preview.scrollLeft, 0);
    };
  }
}
