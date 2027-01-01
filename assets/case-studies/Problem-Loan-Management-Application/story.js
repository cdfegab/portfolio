import { diagram, installDiagrams } from './diagrams.js';

const base = new URL('./', import.meta.url);
const archive = new URL('presentation/', base);
// Each entry records its source image number and the exported pixel dimensions.
const images = {
  overview: [1, 1440, 1024], hierarchy: [2, 1472, 726], queue: [3, 1440, 1024],
  'excel-web': [6, 1672, 941],
  distribution: [7, 702, 778], security: [7, 1016, 778], fx: [7, 774, 778],
  workflow: [7, 1098, 778], actions: [1, 418, 58], navigation: [1, 834, 59],
  facility: [1, 1364, 371], filters: [3, 1050, 90], status: [3, 202, 239],
  allocated: [7, 664, 163], schedule: [7, 660, 274], fields: [7, 962, 289],
  balances: [7, 434, 247], feedback: [7, 413, 46], approval: [7, 152, 217],
  submit: [7, 246, 36],
  before: [6, 775, 806], after: [6, 775, 806]
};

function figure(name, alt, caption, style = '', full = name) {
  const [, width, height] = images[name];
  return `<figure class="ft-figure ${style}">
    <button type="button" class="ft-zoom" data-image="${name}" data-full="${full}" aria-label="Enlarge ${alt}">
      <img src="${archive}${name}.webp" width="${width}" height="${height}" alt="${alt}" loading="${name === 'overview' ? 'eager' : 'lazy'}" decoding="async">
    </button>
    <figcaption>${caption}</figcaption>
  </figure>`;
}

function chapter(number, title) {
  return `<header class="plm-chapter" id="plm-chapter-${number}">
    <p class="ft-label">Chapter ${number}</p><h2>${title}</h2>
  </header>`;
}

function section(number, topic, title, body, style = '') {
  return `<section id="plm-${number}" class="ft-section ${style}">
    <div class="ft-intro"><p class="ft-label">${number} / ${topic}</p><h2>${title}</h2></div>
    ${body}
  </section>`;
}

function points(items, style = 'ft-pair') {
  return `<div class="${style}">${items.map(([title, copy]) =>
    `<div><h3>${title}</h3><p>${copy}</p></div>`).join('')}</div>`;
}

export function renderProblemLoans(article) {
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = new URL('story.css', base);
  document.head.append(css);
  article.classList.add('fund-case', 'plm-case');
  article.parentElement.classList.add('fund-main');
  article.innerHTML = `
    <header class="ft-heading">
      <p class="ft-brand">Scotiabank — Problem Loan Management</p>
      <h1>How banking teams assess and approve problem loans</h1>
      <p class="ft-tags">Enterprise Product Design · Credit Risk · Workflow Transformation · Design Systems</p>
      <dl class="plm-meta">
        <div><dt>Company</dt><dd>Scotiabank</dd></div>
        <div><dt>Role</dt><dd>Senior Product Designer (UX/UI)</dd></div>
        <div><dt>Platform</dt><dd>Enterprise B2B Web Application</dd></div>
        <div><dt>Industry</dt><dd>Financial Services / Banking Technology</dd></div>
        <div><dt>Project Status</dt><dd>Launched / Live</dd></div>
      </dl>
      <div class="ft-notice ft-note" role="note" aria-labelledby="plm-notice">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9.25"/><path d="M12 11v6"/><circle cx="12" cy="7.5" r=".8" fill="currentColor" stroke="none"/></svg>
        <div><strong id="plm-notice">Confidentiality Notice</strong>
        <p>To protect sensitive financial and proprietary business information, certain details within the application screenshots have been intentionally redacted using grey overlays. The original interface structure, design decisions and interaction patterns have been preserved to demonstrate the design work.</p></div>
      </div>
    </header>
    <div class="plm-hero">
      ${figure('overview','Connection overview with an expanded entity and its facilities','Connection overview · Open any image to inspect it at full resolution.','ft-hero')}
      ${figure('actions','Save, Submit Workflow and Cancel Workflow controls','Workflow actions','plm-float','overview')}
    </div>
    <div class="ft-overview">
      <div><p class="ft-label">Project overview</p><h2>Bringing complex financial workflows together</h2>
        <p>Problem Loan Management (PLM) is Scotiabank’s internal application for managing problem loans, credit risk, financial provisions, recovery assessments and approvals.</p>
        <p>A banking professional reviewing a loan needs to see how the records relate, enter financial assumptions and follow the assessment through review. I translated Excel-based processes into web workflows that keep those decisions and their financial context together.</p>
      </div>
      <aside><p class="ft-label">My role</p><h3>Senior Product Designer (UX/UI)</h3>
        <p>I designed the experience for financial assumptions, recovery distributions, collateral management, approvals and reporting. I worked with Business Analysts, developers and business stakeholders to turn financial requirements into user flows, detailed interfaces and reusable components.</p>
        <nav aria-label="Case study chapters">
          <a href="#plm-chapter-01">Understanding the complexity ↓</a>
          <a href="#plm-chapter-02">Transforming the experience ↓</a>
          <a href="#plm-chapter-03">Designing the solution ↓</a>
          <a href="#plm-chapter-04">Delivering a scalable product ↓</a>
        </nav>
      </aside>
    </div>
    ${chapter('01','Understanding the complexity')}
    ${section('01','Business context','From a connection to an individual availment',`
      <div class="ft-split">
        <div><h3>Four levels of financial information</h3>
          <p>Each level changes the scope of the review. A user can start at a connection, open an entity and inspect its facilities before working with an individual availment.</p>
          <p>I kept the relationship visible in the overview. Expanding an entity reveals its facilities directly beneath it, so the reviewer can check each facility’s status in context.</p>
        </div>
        ${figure('hierarchy','Connection, then Entity, then Facility, then Availment','The four levels of a financial relationship.','plm-hierarchy')}
      </div>
      ${figure('facility','An entity row expanded to show facility types and default status','The nested table lets a reviewer inspect a facility while keeping the parent entity in view.','plm-wide','overview')}
    `)}
    ${section('02','The UX challenge','What reviewers need to see in a workflow',`
      ${points([
        ['Complex financial data','A reviewer needs to compare values across long tables and still see which record each value belongs to.'],
        ['Repetitive operational tasks','I looked for inputs shared across availments that could be entered once at the connection level.'],
        ['Excel-based familiarity','I kept the familiar rows, columns and totals that banking professionals use to check their work.'],
        ['Workflow consistency','I wanted users to recognize an editable field, a pending review or a rejected record across different parts of PLM.']
      ],'ft-pair plm-points')}
      ${figure('queue','All Workflows with filters, sortable columns and status icons','The workflow list puts filters above the results. Each row shows the status, assignment and availability of comments.','plm-wide')}
    `)}
    ${section('03','Mapping the user journey','A banking user’s path through PLM',`
      <p class="ft-lead">I mapped the banking user’s path from finding assigned work to reviewing loan context, entering assumptions, distributing recoveries and moving records through approval and reporting.</p>
      ${diagram('journey')}
      <div class="plm-diagram-summary">
        <div><h3>Where the work gets difficult</h3>
          <p>At the start, a long list makes it hard to see who owns a record and where it stands. I brought assignment and status into the workflow list.</p>
          <p>Later, the reviewer has to reconcile allocations across many rows. I separated the recovery schedule from allocation and kept the totals visible within the schedule.</p>
          <p>At approval, the reviewer needs to distinguish editable inputs from balances and see when a record has returned for revision.</p>
        </div>
      </div>
    `)}
    ${chapter('02','Transforming the experience')}
    ${section('04','User flows & information architecture','Where an approval sends the record',`
      <p class="ft-lead">I used the flow to trace what happens after a user submits a record. An approval moves the work forward. A rejection returns it for revision, where the user needs to know what can be changed.</p>
      ${diagram('flow')}
      <div class="plm-diagram-summary">
        <div><h3>Designing for the handoff</h3><p>I mapped where people enter assumptions, review calculations and submit changes. The flow helped me distinguish fields that accept input from information a reviewer needs for reference.</p>
        <p>Approved connection data moves into reconciliation. The reporting workflow then connects portfolio adjustments with final review and reporting.</p></div>
      </div>
    `)}
    ${section('05','From Excel to an enterprise web application','Keeping the row-by-row checks from Excel',`
      <p class="ft-lead">In Excel, the reviewer could follow a row from the starting balance through an adjustment to the final amount. I kept that reading order in PLM and made the entry fields, workflow status and submission controls explicit.</p>
      ${figure('excel-web','Original Excel table beside the PLM FX Adjustment workspace','Excel to web · The worksheet groups the starting, adjustment and final values. PLM separates business line and country adjustments and places review actions above both tables.','plm-comparison')}
      <div class="ft-pair plm-halves">
        ${figure('before','Spreadsheet with PLM, user adjustments and final columns','Before · The worksheet groups the starting, adjustment and final values.','','excel-web')}
        ${figure('after','Web adjustment workspace with a quarter selector, status and grouped tables','After · The web view separates business line and country adjustments and places review actions above the tables.','','excel-web')}
      </div>
    `)}
    ${section('06','Design principles','Shared controls for entry and review',`
      ${points([
        ['01 — Design around the data','Keep the financial detail and place related information together so a reviewer can compare values in context.'],
        ['02 — Reduce repetitive interactions','Centralize shared inputs where the workflow allows it, then show how they apply to each record.'],
        ['03 — Make system states clear','Use status labels, validation feedback and approval states to explain what happened and what the user can do next.'],
        ['04 — Build for consistency','Reuse the same table, form and action patterns across financial tasks and user roles.']
      ],'ft-pair plm-points')}
    `)}
    ${chapter('03','Designing the solution')}
    ${section('07','Connection Level Distribution','Centralizing financial inputs across multiple availments',`
      <div class="ft-split">
        <div><h3>One schedule, several allocations</h3>
          <p>I brought the recovery schedule and allocation table into the same workspace. The user can enter cash, security and direct costs by quarter, review totals and then allocate percentages across availments.</p>
          <p>Earlier quarters appear as reference values. The current quarter is marked and the editable rows use outlined fields. The allocation table keeps the entity, facility and availment together beside each percentage.</p>
          <p>Keeping the shared inputs at the connection level reduces the need to enter the same information for each availment.</p>
        </div>
        ${figure('distribution','Connection Distribution with currency, comments, recovery schedule and allocation table','Connection Distribution · The gallery captures the start of the allocation table.','plm-wide')}
      </div>
      <div class="ft-pair plm-details">
        ${figure('schedule','Recovery schedule with historical assumptions, current quarter and totals','The current quarter and input borders distinguish editable amounts from reference values.','','distribution')}
        ${figure('allocated','Entity and facility information beside availment and allocation percentage','The allocation percentage sits beside the record it applies to.','','distribution')}
      </div>
    `)}
    ${section('08','Security & Structure','Organizing collateral and risk information',`
      <p class="ft-lead">I kept the connection, entity and facility path above the form. Within it, a date picker, dropdowns and a percentage field give each type of information an appropriate input.</p>
      ${figure('security','Security and Structure form with collateral, coverage, subordination and comments','Security & Structure · The record path stays visible above the risk and collateral fields.','plm-wide')}
      <div class="ft-split">
        <div><h3>Keep labels and inputs together</h3><p>Collateral jurisdiction, type and coverage appear in adjacent rows. Subordination and seniority follow, with a separate area for comments. I designed conditional editing and field validation around the financial requirements for each record.</p></div>
        ${figure('fields','Date, collateral, coverage and subordination controls','The form aligns the different controls in one column.','plm-wide','security')}
      </div>
    `)}
    ${section('09','FX Adjustment','Making complex financial adjustments easier to review',`
      <div class="ft-split">
        <div><h3>Read across a single row</h3>
          <p>I grouped the original PLM balances, editable adjustments and calculated balances under separate headings. A reviewer can follow the same PCL and ACL columns from input to result.</p>
          <p>The workspace separates business line and country adjustments. The quarter, currency and current workflow status stay above the tables.</p>
          <p>When an adjustment is rejected, the flow returns it for revision and resubmission. I designed the feedback around that return path.</p>
        </div>
        ${figure('fx','Portfolio FX Adjustment with grouped columns, totals and submission controls','FX Adjustment · The gallery shows the upper table and part of the country table.','plm-wide')}
      </div>
      <div class="ft-pair plm-details">
        ${figure('balances','PLM, FX Adjustment and balance after adjustment columns','Outlined inputs identify the adjustment. The balances remain visible on either side.','','fx')}
        ${figure('submit','FX Adjustment WIP, Save, Submit and Clear','The status badge sits next to the actions for the current stage.','','fx')}
      </div>
    `)}
    ${section('10','Workflow management & approvals','Approval states in the workflow list',`
      <p class="ft-lead">I designed the workflow list so a reviewer can distinguish work in progress, pending credit approval, rejection and approval at a glance. Each state has a text label and an icon alongside its color.</p>
      ${figure('workflow','All Workflows with filters, search feedback, approval states and comments','Workflow Management · The list brings status, assignment and comments into the same row.','plm-wide')}
      <div class="ft-pair plm-details">
        ${figure('approval','Banking WIP, Pending Credit Approval, Credit Rejected and Credit Approved','The status column gives reviewers a way to scan for records that need attention.','','workflow')}
        ${figure('feedback','Warning asking the user to narrow a broad search','The search message explains how to refine the results.','','workflow')}
      </div>
      <p class="ft-body">A rejected row shows a comment indicator. Inside the record, the current stage and the user’s role determine which actions are available. I used the same placement for those actions across the financial workspaces.</p>
    `)}
    ${section('11','Reporting & financial information','Supporting financial review beyond individual workflows',`
      <p class="ft-lead">My reporting work connected the completed review with the next task. The flow shows approved adjustments moving into reporting, and the main navigation gives users a direct route to Reports.</p>
    `)}
    ${section('12','Enterprise design system','Establishing consistency across complex financial interfaces',`
      <p class="ft-lead">I reused the same visual cues for choosing a workspace, filtering a list and acting on a record. The financial content changes with the task, while the controls remain familiar.</p>
      <div class="plm-components">
        ${figure('navigation','Overview and financial workspace tabs','Navigation · The underline marks the current workspace.','plm-wide','overview')}
        ${figure('filters','Connection Name, Workflow Status, Workflow ID and Assigned To fields','Filters · Labels stay above the text fields and dropdowns.','plm-wide','queue')}
        ${figure('status','Workflow status column with icons and labels','Status · Text and icons distinguish work in progress from rejection.','','queue')}
        ${figure('actions','Save, Submit Workflow and Cancel Workflow buttons','Actions · The filled button draws attention to submission.','','overview')}
        ${figure('balances','Grouped financial table headers and input fields','Tables · Grouped headers distinguish inputs from calculated balances.','','fx')}
        ${figure('feedback','Search refinement warning','Feedback · The message appears directly above the results.','','workflow')}
      </div>
    `)}
    ${chapter('04','Delivering a scalable product')}
    ${section('13','Cross-functional collaboration','Connecting design decisions with financial and technical requirements',`
      <p class="ft-lead">I worked with Business Analysts, developers and business stakeholders to turn financial requirements into decisions a user could see on screen.</p>
      <div class="ft-pair plm-points">
        <div><h3>Where does the input belong?</h3><p>For recovery distribution, the distinction between shared assumptions and individual allocations shaped the two tables. I used the connection for shared inputs and kept the individual records visible alongside their allocations.</p></div>
        <div><h3>What changes after review?</h3><p>Approval and rejection affect what happens next. Mapping those paths with the team helped me align editable fields, validation and available actions with the underlying workflow.</p></div>
      </div>
    `)}
    ${section('14','Project outcomes','PLM launched at Scotiabank',`
      ${points([
        ['Launched / Live','PLM launched as part of Scotiabank’s internal banking platform.'],
        ['Consistent financial workflows','Shared table, form and status patterns connect the financial features.'],
        ['Centralized financial experiences','Financial information, review and approval come together within structured application workflows.']
      ],'plm-outcomes')}
    `,'ft-dark')}
    ${section('15','Project reflection','What I kept from the worksheet',`
      <p class="ft-lead">The Excel comparison captures what I learned from PLM. A reviewer still needs to trace the numbers across a row. The web application can make it clearer where to enter a change, how to review it and when to submit it.</p>

      <a href="#case-study">Back to top ↑</a>
    `,'ft-outro')}`;
  installViewer(article);
  installDiagrams(article);
}

function installViewer(article) {
  const viewer = document.createElement('dialog');
  viewer.className = 'ft-viewer plm-viewer';
  viewer.setAttribute('aria-labelledby', 'plm-viewer-title');
  viewer.innerHTML = `<header>
    <p id="plm-viewer-title"></p>
    <button type="button" aria-pressed="false">Fit width</button>
    <form method="dialog"><button autofocus>Close ×</button></form>
  </header><div tabindex="0" role="region" aria-label="Scrollable image"><img alt=""></div>`;
  document.body.append(viewer);
  const image = viewer.querySelector('img');
  const fit = viewer.querySelector('button');
  const viewport = viewer.querySelector('div');
  function resize(fitted) {
    viewer.classList.toggle('plm-fit', fitted);
    fit.setAttribute('aria-pressed', String(fitted));
    fit.textContent = fitted ? 'Actual size' : 'Fit width';
  }
  fit.addEventListener('click', () => resize(!viewer.classList.contains('plm-fit')));
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  article.addEventListener('click', event => {
    const button = event.target.closest('[data-full]');
    if (!button || button.disabled) return;
    const name = button.dataset.full;
    const [, width, height] = images[name];
    const source = article.querySelector(`[data-image="${name}"] img`);
    if (!source) return;
    image.width = width;
    image.height = height;
    image.alt = source.alt;
    image.src = source.src;
    viewer.querySelector('p').textContent = source.closest('figure').querySelector('figcaption').textContent;
    resize(false);
    viewer.showModal();
    viewport.scrollTo(0, 0);
  });
}
