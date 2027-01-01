import { research, connectResearch } from './journeys.js';
// Figures use reviewed illustrative design exports and selected legacy workspace crops.
const dimensions = {
  "fund": [1440, 1049],
  "filters": [1184, 276],
  "selection": [416, 84],
  "attributes": [1440, 1029],
  "limits": [1440, 1029],
  "tenor": [1188, 602],
  "mrp": [1183, 581],
  "editor": [676, 557],
  "groups": [1184, 176],
  "agent-first": [1184, 122],
  "facility": [1184, 188],
  "agency": [1200, 356],
  "history": [1100, 640],
  "menu": [1200, 204],
  "before-agent-attributes": [1063, 124],
  "before-docs": [1008, 118],
  "before-sponsors": [711, 100],
  "before-statutory": [711, 102],
  "filter-detail": [470, 80],
  "before-selection": [620, 110],
  "workflow": [240, 218],
  "limit-fields": [632, 196],
  "limit-filter": [470, 62],
  "attribute-filter": [470, 62],
  "pager": [254, 48],
  "before-fund-filters": [458, 82],
  "before-review": [420, 44],
  "before-add": [440, 44],
  "editor-actions": [676, 60],
  "before-history-tabs": [360, 280],
  "before-mrp-actions": [370, 46],
  "fund-table": [1185, 577],
  "fund-edit": [480, 84],
  "multi": [710, 662],
  "status": [134, 76],
  "before-agency-lookup": [688, 46],
  "agency-nav": [212, 348],
  "history-alt": [1100, 184],
  "before-grid": [1656, 637],
  "fund-inputs": [464, 166],
  "attribute-detail": [475, 153],
  "tenor-detail": [444, 148],
  "mrp-detail": [452, 132],
  "limits-detail": [396, 153],
  "before-ids": [674, 32],
  "before-terms": [504, 32],
  "before-rating": [492, 32],
  "before-currency": [509, 131],
  "actions-left": [490, 60],
  "sort": [390, 42],
  "bulk": [330, 76],
  "bulk-cta": [224, 60],
  "export": [394, 56],
  "agency-lookup": [790, 74]
};
const cleanFigures = {'fund': 'fund-clean.png', 'attributes': 'attributes-full.png', 'limits': 'limits-full.png', 'tenor': 'tenor-panel.png', 'mrp': 'mrp-panel.png', 'fund-table': 'fund-table-clean.png', 'before-grid': 'before-grid-clean.png', 'before-selection': 'before-selection-clean.png', 'before-currency': 'before-currency-clean.png', 'before-agent-attributes': 'before-agent-attributes-clean.png', 'before-sponsors': 'before-sponsors-clean.png', 'before-statutory': 'before-statutory-clean.png', 'fund-edit': 'fund-edit-clean.png', 'selection': 'selection-clean.png', 'attribute-detail': 'attribute-detail-clean.png', 'limits-detail': 'limits-detail-clean.png', 'editor': 'editor-clean.png', 'multi': 'multi-clean.png', 'limit-fields': 'limit-fields-clean.png'};
const directory = new URL('.', import.meta.url);
function figure(name, alt, label = '', style = '') {
  const [width, height] = dimensions[name];
  return `<figure class="ft-figure ${style}">
    <button type="button" data-image="${name}" aria-label="Enlarge — ${alt}" class="ft-zoom">
      <img src="${directory}${cleanFigures[name] || name + ".webp"}" width="${width}" height="${height}" alt="${alt}" loading="${name === 'fund' ? 'eager' : 'lazy'}" decoding="async">
    </button>${label ? `<figcaption>${label}</figcaption>` : ''}
  </figure>`;
}
function section(number, topic, heading, body, style = '') {
  return `<section class="ft-section ${style}" id="ft-${number}">
    <div class="ft-intro"><p class="ft-label">${number} / ${topic}</p><h2>${heading}</h2></div>
    ${body}</section>`;
}
const pair = (a,b) => `<div class="ft-pair">${a}${b}</div>`;
function comparison(left, right, problem, decision) {
  return pair(figure(left, problem, '<b>Before</b> ' + problem), figure(right, decision, '<b>After · Design</b> ' + decision));
}
const comparisons = [
  ['Fund', 'before-selection','selection','The highlighted row has an empty checkbox, making the scope of an action easy to misread.','The checked box and row highlight reinforce each other, giving the reviewer a clear target to verify.'],
  ['Attributes','before-ids','attribute-detail','Client ID, TaxID and RO_ID sit in a wide row with few cues for sorting.','Sort icons sit beside the identifiers so a reviewer can find a useful way to order records.'],
  ['Limits','before-currency','limits-detail','The legacy grid already supports inline edits. Its small dropdowns sit in much wider cells.','The redesigned controls fill their cells. Currency, term and unit line up with their headers for a quick check.'],
  ['Tenor','before-terms','tenor-detail','Long product headings compete for space, and adjacent interest rate headings look alike.','Column boundaries and sort cues make the grid easier to scan. The repeated headings still need clearer names.'],
  ['MRP','before-mrp-actions','mrp','Rating actions sit above the tabs, separated from the ratings they affect.','Approve Ratings and All Pages sit inside MRP, closer to the selected funds and their grades.'],
  ['Search','before-fund-filters','fund-inputs','Field names occupy the input itself. Entering a value can remove the cue that identifies the field.','Labels remain above the fields so a reviewer can read a completed search.'],
  ['Actions','before-review','workflow','Four approval decisions share the main toolbar with everyday edits.','An early More Actions menu keeps those decisions available while freeing space for editing.'],
  ['Financial tables','before-rating','mrp-detail','The MRP table puts several grades side by side without a visible way to sort them.','Sort icons mark the grade columns a reviewer can use to order the table and compare funds.']
];

export function renderFundTracker(article) {
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = new URL('journeys.css', directory);
  document.head.append(stylesheet);
  const title = article.querySelector('h1').textContent;
  article.classList.add('fund-case');
  article.parentElement.classList.add('fund-main');
  article.innerHTML = `
    <header class="ft-heading">
      <p class="ft-brand">${title}</p>
      <h1>How Banking and GRM teams manage fund changes</h1>
      <p class="ft-role"><strong>Sole Product Designer</strong><span>End-to-end redesign from the ground up</span></p>
      <p class="ft-tags">Enterprise UX · Financial Technology · Legacy Modernization · Design Systems</p>
      <div class="ft-notice ft-note" role="note" aria-labelledby="ft-notice-title">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9.25"/><path d="M12 11v6"/><circle cx="12" cy="7.5" r=".8" fill="currentColor" stroke="none"/></svg>
        <div><strong id="ft-notice-title">Illustrative Data Notice</strong><p>Names and financial values in these design examples and the interactive prototype are illustrative. The original interface structure, design decisions and interaction patterns have been preserved.</p></div>
      </div>
    </header>
    ${figure('fund','Fund Workspace with saved filters and a selected row open for editing','Fund Workspace · Original design proposal. Select an image to enlarge it.','ft-hero')}
    <div class="ft-overview">
      <div><p class="ft-label">Project overview</p><h2>Find the fund. Know what changes with it.</h2>
      <p>Fund Tracker is Scotiabank’s internal application for managing financial information about funds. One fund can take a reviewer from a list of identifiers to a facility limit, a product tenor or a rating decision.</p>
      <p>The central design question was where to keep that work together and where to ask someone to narrow their focus. A search could span agents. Updating a limit still depended on knowing which agent and facility the change belonged to.</p></div>
      <aside><p class="ft-label">Role</p><h3>Sole Product Designer<br>Scotiabank Risk Technology</h3>
      <p class="ft-label">End-to-end design ownership</p>
      <p>As the sole Product Designer on Fund Tracker, I built the redesign from the ground up. I owned the end-to-end UX and UI, from understanding legacy workflows and identifying usability challenges to restructuring the information architecture, defining interaction patterns, designing high-fidelity interfaces and developing interactive prototypes.</p>
      <p>I collaborated closely with business stakeholders and engineering teams to balance user needs, complex financial requirements and technical constraints throughout the redesign process.</p>
      <nav aria-label="Case study highlights">
        <a href="#ft-research">User research &amp; journey mapping ↓</a>
        <a href="#ft-03">Workspace map ↓</a>
        <a href="#ft-08">Technical trade-offs ↓</a>
        <a href="#ft-14">Before and after ↓</a></nav></aside>
    </div>
    ${section('01','Understanding the legacy experience','Finding the right action in a crowded grid',`
      <p class="ft-lead">In the original Fund view, a reviewer had to look above the tabs to find actions, inside the grid to identify a record, and at the far edge of the page to see which results were in view.</p>
      ${figure('before-grid','Original search, toolbar, pagination, tabs and Fund grid','Before · Original Fund workspace with search, toolbar and records.','ft-wide')}
      <div class="ft-notes">
        <div><b>01 / Search</b><p>Two rows of criteria compete with rating filters. Several fields rely on placeholder text for their names.</p></div>
        <div><b>02 / Actions</b><p>Add, Save Edits, Recommend and Approve all appear at once, even before the reviewer reaches the tabs.</p></div>
        <div><b>03 / Context</b><p>Changing tabs changes the meaning of the grid. The distance between a command and its records makes that link harder to see.</p></div>
      </div>
      ${figure('fund-table','Proposed Fund tabs above the action bar and sortable records','After · The active workspace now frames the actions and rows below it.','ft-wide')}
    `)}
    ${research()}
    ${section('02','Redesign strategy','Which records will this action affect?',`
      <p class="ft-lead">I kept the grid for side-by-side review and placed actions next to the records they affect.</p>
      <div class="ft-matrix" role="table" aria-label="Design strategy">
      ${[['Legacy challenge','Design principle','Proposed solution'],['Search criteria are easy to lose','Show the current scope','Persistent labels, removable filters and saved searches'],['Commands compete for attention','Put actions beside their target','A toolbar below the active tab and a secondary menu'],['Agent context gets lost in a wide grid','Separate finding from processing','Show agent context before editing a facility'],['History lives in collapsed panels','Keep the point of comparison visible','A category list alongside versioned records']].map((r,i)=>`<div role="row">${r.map(c=>`<span role="${i?'cell':'columnheader'}">${c}</span>`).join('')}</div>`).join('')}</div>
    `)}
    ${section('03','Information architecture','One fund, several ways to review it',`
      <p class="ft-lead">The sidebar separates Agency, Fund and Documentation. Inside Fund, tabs change the question a reviewer is asking about the same set of records.</p>
      <div class="ft-map">
        ${figure('agency-nav','Sidebar with Fund active and separate Agency and Documentation destinations')}
        <div><p class="ft-label">Workspace relationships</p>
          <dl><dt>Agency</dt><dd>Agent <i>→</i> Agent Attributes</dd>
          <dt>Fund</dt><dd>Fund <i>·</i> Attributes <i>·</i> MRP<br>Financial Sponsors <i>·</i> Statutory Connections</dd>
          <dt>Facility context</dt><dd>Agent <i>→</i> Fund <i>→</i> Facility<br>Limits <i>·</i> Tenor by derivatives product</dd>
          <dt>Documentation</dt><dd>Agreements and netting information</dd></dl>
          <small>Arrows show a way to explore related records. The facility path describes the task, independent of the navigation menu.</small></div>
      </div>
      ${figure('attributes','Attributes workspace with agent and fund columns next to external identifiers','Attributes · Full workspace. Agent and fund context stays visible alongside external identifiers.','ft-wide')}
    `)}
    ${section('04','Fund management workspace','Editing a fund in its row',`
      <p class="ft-lead">I gave Add the strongest emphasis. Edit and Save Edits stay beside it. Export, Assign IG and More Actions form a second group, with page size and the record range aligned to the right.</p>
      ${comparison('before-add','actions-left','Five red buttons give adding, deleting and saving similar emphasis.','One filled button sets Add apart. Text and icons identify the remaining commands.')}
      ${pair(figure('menu','Early design showing workflow decisions in More Actions','Menu exploration · Recommend, Review, Approve and Reject remain available together.'),figure('fund-edit','Inline Fund fields for NAV, date and currency','Inline editing · A date picker and currency menu keep the change in its row.'))}
    `)}
    ${section('05','Unified search and filtering','Search across agents, process one at a time',`
      ${figure('filters','Search and Filter panel with labels, saved filters and removable active criteria','Fund · Clear All resets the search. Removing one chip narrows the change to one criterion.','ft-wide')}
      <p class="ft-lead">I aligned the filter panel with the results and kept the labels above each value. Saved Filters gives repeated searches a home without adding more controls to every row.</p>
      <div class="ft-trio">
        ${figure('filter-detail','Fund cross-agent and record status controls','Fund · Cross-agent search')}
        ${figure('attribute-filter','Attributes search scope and status controls','Attributes · Cross-agent search')}
        ${figure('limit-filter','Muted Limits search control beside record status','Limits · Single-agent processing')}
      </div>
      <p class="ft-body">Active Only and Inactive Only describe record status. The agent control answers a different question. Fund and Attributes allow searches across agents. Limits, Tenor and MRP still require one agent at a time for processing.</p>
    `)}
    ${section('06','Financial limits management','Making complex financial information easier to work with',`
      ${figure('limits','Limits table with fund and agent identities, facility ID, currency and editable tenor','Limits · Full workspace. Cross-agent discovery is unavailable in this processing view, and the selected row keeps the facility and editable financial fields in context.','ft-wide')}
      <div class="ft-split"><div><h3>When a row needs more room</h3>
      <p>In the legacy table, each facility repeats a set of columns. By the time a reviewer reaches an amount, the fund name may be off screen.</p>
      <p>I explored a focused editor that keeps the fund, agent and status above the form. Each facility has its own currency selector. Committed, available and utilised amounts sit together. Effective and expiry dates share a line, so the reviewer can check the period before choosing Update Record.</p>
      <p>Previous and Next support a record-by-record review without closing the editor.</p></div>
      ${figure('editor','Edit Limits dialog with record context, amounts and dates','Focused editor · Design exploration')}</div>
    `)}
    ${section('07','Tenor and MRP workspaces','Consistent interaction design across specialized financial workflows',`
      <h3>Tenor</h3><p class="ft-body">For derivatives, the product matters as much as the term. The grid pairs tenor with its unit for products such as rate options. Repeated headings for other products show where more precise labels are still needed.</p>
      ${figure('tenor','Tenor workspace with product-specific columns and sorting controls','Tenor · Complete data workspace, including tabs, toolbar, product-specific columns, visible records and pagination.','ft-wide')}
      <h3>MRP</h3><p class="ft-body">The task shifts from checking product terms to comparing ratings. Previously Approved IG, Bank Recommended, Model IG and Final IG appear in sequence. I put Approve Ratings in the MRP toolbar, close to the selection it affects.</p>
      ${figure('mrp','MRP workspace with selected row, grade columns and Approve Ratings','MRP · Complete data workspace showing selected record, rating columns and Approve Ratings in context.','ft-wide')}
    `)}
    ${section('08','Designing within technical constraints','Four ways to choose an agent and facility',`
      <p class="ft-lead">A reviewer could find funds across agents. The existing system could only process Limits, Tenor and MRP for one agent at a time. That distinction changed where I put the decision about scope.</p>
      <div class="ft-boundary"><div><b>Find records</b>Fund and Attributes<br>Search across agents</div><span aria-hidden="true">→</span><div><b>Confirm scope</b>Identify the agent<br>Check the facility for Limits</div><span aria-hidden="true">→</span><div><b>Process records</b>Limits, Tenor or MRP<br>One agent at a time</div></div>
      <p class="ft-body">In technical discussions, the key question was how much work the interface could save without changing the processing model. I explored four approaches to Limits. Each asks the reviewer to confirm context at a different moment.</p>
      <div class="ft-options">
      ${[
        ['groups','Group a broad selection','A reviewer starts with several funds. The design groups them by agent before processing. It preserves a broad selection, but each group would need a clear outcome if only part of the work succeeded.'],
        ['multi','Open a focused editor','A popup keeps one fund and its facilities together. It fits a detailed check, though comparing funds means moving between records.'],
        ['agent-first','Choose the agent first','Requiring an agent and facility up front makes the processing boundary explicit. It adds a decision for someone who only knows a fund name.'],
        ['facility','Browse facilities within an agent','A searchable facility list keeps the current scope visible beside the grid. It helps with repeated facility changes at the cost of horizontal space.']
      ].map(([src,name,copy],i)=>`<div>${figure(src,name)}<h3>${'ABCD'[i]} / ${name}</h3><p>${copy}</p></div>`).join('')}
      </div><p class="ft-note">These are alternative designs. A final selection and implementation have not been confirmed.</p>
    `,'ft-dark')}
    ${section('09','Bulk operations and Excel workflows','Reducing repetitive operational tasks',`
      <p class="ft-lead">Selecting several records is only the first step. Before a bulk update, a reviewer needs to know whether the action applies to the checked rows, every page or a group of funds belonging to one agent.</p>
      <div class="ft-trio">${figure('selection','Checkbox and history control in the selected Fund row','01 / Check the selection')}${figure('bulk','Selected funds automatically grouped by agent in an exploration','02 / Review the group')}${figure('bulk-cta','Process Agent Groups action from the grouped concept','03 / Process by agent')}</div>
      <div class="ft-split"><div><h3>Export and review</h3><p>The toolbar gives Export a visible menu. For bulk edits, the design goal was to make the affected records clear before committing changes.</p></div>
      <div><h3>Excel import</h3><p>The first-phase brief called for import improvements. Reviewing incoming values, resolving errors and checking changes before submission were design goals. The upload screens, validation rules and background processing behavior remain unconfirmed.</p></div></div>
    `)}
    ${section('10','Record status, history and traceability','Making changes easier to understand and review',`
      <p class="ft-lead">An active record can still be under review. I separated record status and effective dates from the workflow decisions, then explored how someone could look back at earlier versions.</p>
      <div class="ft-history">${figure('before-history-tabs','Legacy accordion with five history categories','Before · Each category opens separately.')}${figure('history','History wireframe with a persistent category list and versions','Exploration · Keep categories visible while comparing fund versions.')}</div>
      ${figure('history-alt','Alternative with horizontal history tabs and a versioned grid','Alternative · Horizontal tabs leave more room for columns.','ft-wide')}
      <p class="ft-body">A reviewer can start with a fund version and choose MRP Change History for a closer look. Showing previous values, new values and reasons together remains an open design question.</p>
    `)}
    ${section('11','Supporting workspaces','Extending a consistent experience across the application',`
      <p class="ft-lead">The Agency exploration pairs Search with Reset. Its two tabs distinguish the organization from its identifiers.</p>
      ${comparison('before-agency-lookup','agency-lookup','Three menus share the same Select prompt.','Credit Officer and Banking Group stay visible above the menus.')}
      ${figure('agency','Agency wireframe showing a labeled search form, record actions and agent tabs','Agency · Early design','ft-wide')}
      <p class="ft-body">Four other destinations appear in the navigation. These original views show the information each needs to preserve.</p>
      <div class="ft-support">${[
        ['before-docs','Documentation','Agreement types and netting status'],
        ['before-sponsors','Financial Sponsors','Asset manager IDs, names and percentages'],
        ['before-statutory','Statutory Connections','Connection IDs, names and percentages'],
        ['before-agent-attributes','Agent Attributes','RO ID and Tax ID alongside the agent']
      ].map(([src,name,copy])=>`<div><h3>${name}</h3>${figure(src,name+' legacy workspace headers','Original · '+copy)}</div>`).join('')}</div>
    `)}
    ${section('12','Enterprise design system','Building consistency across complex application interfaces',`
      <p class="ft-lead">I reused the parts that describe how to work with a record. The columns and commands could then change with the financial task.</p>
      <div class="ft-gallery">${[
        ['actions-left','Primary and secondary actions'],['export','Export and secondary menus'],['sort','Sortable financial columns'],
        ['selection','Selection and history'],['fund-edit','Inline date and currency fields'],['pager','Pagination'],
        ['status','Record status'],['limit-fields','Amounts and effective dates'],['editor-actions','Review and update controls']
      ].map(([src,label])=>figure(src,label,label)).join('')}</div>
    `)}
    ${section('13','Phased delivery strategy','Prioritizing meaningful improvements within realistic implementation boundaries',`
      <div class="ft-pair ft-phases"><div><p class="ft-label">Phase 1 / Design priorities</p><h3>Core experience modernization</h3><p>Modernize navigation and tables, clarify filtering and sorting, and make status and history visible. Improve import, export and bulk operations within the existing processing rules.</p></div>
      <div><p class="ft-label">Phase 2 / Future opportunities</p><h3>Expand what a fund can support</h3><p>Explore broader cross-agent operations, multiple workflows per fund and richer in-app comparisons. These changes would need further work on the underlying business logic.</p></div></div>
      <p class="ft-note">The phases describe design scope. Approval and release status are unconfirmed.</p>
    `)}
    ${section('14','Before and after','Eight decisions, up close',`
      <p class="ft-body">Compare the original interface with the design proposals. Each example highlights one change and what it was intended to help a reviewer do.</p>
      <div class="ft-choices" role="group" aria-label="Select a comparison">${comparisons.map(([name],i)=>`<button type="button" aria-pressed="${i===0}" data-comparison="${i}">${name}</button>`).join('')}</div>
      <div class="ft-current" aria-live="polite">${comparison(...comparisons[0].slice(1))}</div>
    `)}
    ${section('15','Project reflection','Finding a record and changing it',`
      <p class="ft-lead">Someone who knows a fund name should be able to start there. Someone about to change a limit needs to see the agent and facility first.</p>

      <a href="#case-study">Back to top ↑</a>
    `,'ft-outro')}`;
  connectResearch(article);
  const viewer = document.createElement('dialog');
  viewer.className = 'ft-viewer';
  viewer.setAttribute('aria-label','Full resolution design detail');
  viewer.innerHTML = '<form method="dialog"><button autofocus>Close ×</button></form><div tabindex="0"><img alt=""></div>';
  document.body.append(viewer);
  viewer.addEventListener('click',event => {if (event.target === viewer) viewer.close()});
  article.addEventListener('click',event => {
    const choice = event.target.closest('[data-comparison]');
    if (choice) {
      article.querySelectorAll('[data-comparison]').forEach(btn => btn.setAttribute('aria-pressed',String(btn === choice)));
      article.querySelector('.ft-current').innerHTML = comparison(...comparisons[Number(choice.dataset.comparison)].slice(1));
    }
    const source = event.target.closest('.ft-zoom')?.querySelector('img');
    if (source) {
      const image = viewer.querySelector('img');
      image.src = source.src;
      image.alt = source.alt;
      viewer.showModal();
      image.parentElement.scrollTo(0,0);
    }
  });
}
