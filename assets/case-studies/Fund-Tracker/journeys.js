// Phase lengths group the source columns without changing their order.
const journeys = [
  {
    role: 'Banking',
    subtitle: 'From financial requests and data preparation to workflow recommendations and approval outcomes.',
    partners: 'GRM Approver, Key / Rating Team, Admin / Tech Support',
    phases: [['Request & Preparation',4], ['Financial Updates',3], ['Workflow Initiation & Review',4], ['Outcome & Traceability',3]],
    // Stage, activity, goal, tools, observation, sentiment
    stages: [
      ['Get the request or information','Gather information from email, desk chat, PDF forms, Excel sheets or websites.','Know what needs to change.','Email, Markets, PDF, Excel, websites','Gathering information is part of the job.','Routine'],
      ['Figure out what needs to be done','Identify Fund Add, Limit Update, Dormant Review, Manual Fund, MRP or another task.','Pick the right process.','Business rules, policies, internal documents','Work out which type of request this is.','Assessing'],
      ['Find the funds','Search by Agent, Fund, Market, Fund Status, Type or Group ID.','Find the correct funds quickly.','Fund Tracker search filters','Depending on the agent can slow things down.','Friction'],
      ['Pull a template or data','Export data or use a template for bulk work.','Get the right starting data.','Fund Tracker · Export','A normal first step.','Routine'],
      ['Prepare updates in Excel','Copy, paste and fill in values.','Update many records without mistakes.','Excel template','Excel feels familiar and quick for bulk updates.','Positive'],
      ['Upload the file','Upload the Excel file through Feeds, such as Fund Add or Bulk Update.','Save updates in Fund Tracker.','Fund Tracker · Feeds import','Concern that the import could fail or overwrite changes.','Concern'],
      ['Check and confirm','Review import results and warnings. Verify the data.','Make sure the data loaded correctly.','Fund Tracker validation summary','The results need a second check.','Caution'],
      ['Kick off or update the workflow','Assign IG or start or update the MRP factors.','Open the next step for Key / GRM review.','Fund Tracker · MRP tab and workflow actions','Starting the workflow opens the work.','Routine'],
      ['Send it over to GRM','Select records and click Recommend.','Send the work to GRM.','Fund Tracker · Recommend','Bulk recommendation saves time.','Efficient'],
      ['GRM looks it over','Export the recommended record and email GRM with notes and files.','Give GRM the information needed for review.','Excel export, email','Exporting and emailing gets repetitive.','Repetition'],
      ['Approve or reject','GRM compares the records, reviews them and approves or rejects the changes.','Know the changes are accurate.','Excel, Power BI tables, Fund Tracker','Banking wants to be sure it sees the latest version.','Checking'],
      ['See what happened','GRM communicates the outcome inside Fund Tracker.','Get a decision from GRM quickly.','Fund Tracker · Approve / Reject','Hope for a quick decision.','Waiting'],
      ['Track history changes','Check history, workflow status and changes as needed.','Understand what changed and why.','Fund Tracker history','Sometimes it is hard to tell what changed.','Friction'],
      ['Done','The updated records become the source of truth.','Keep records clean and up to date.','Fund Tracker · Data store','It feels good when everything is updated.','Positive']
    ],
    streams: [
      ['Fund Addition','Add new funds under an agent and activate them.',['Export template','Fill out Excel template','Import via Fund Addition','Search and verify new fund','Assign IG if needed','Recommend to GRM']],
      ['Annual Review / MRP Rating','Complete annual review and rating updates.',['Filter by agent and model type','Update NAV, limits and other data','Review MRP factors','Assign IG / start MRP workflow','Key / Rating Team updates','Recommend to GRM']],
      ['Limit Adjustment / Dormant Funds','Adjust limits on restrained or dormant funds across agents.',['Identify funds or fund group','Update limits in Excel or the UI','Import updates if needed','Start workflow / recommend','GRM review and approval']]
    ]
  },
  {
    role: 'GRM',
    subtitle: 'From reviewing recommended financial changes to informed approval decisions and audit traceability.',
    partners: 'Banking User, Key / Rating Team, Admin / Tech Support',
    phases: [['Request & Record Discovery',2], ['Financial Comparison',4], ['Context & Review',3], ['Approval & Traceability',4]],
    stages: [
      ['Get the request','','Know what needs review.','Email, Fund Tracker','Ready to review.','Ready'],
      ['Find the records','','Pull up the right records quickly.','Fund Tracker filters','Finding the right set can be tedious.','Friction'],
      ['Export the recommended set','','Capture the proposed values.','Fund Tracker export, Excel','Exporting is routine.','Routine'],
      ['Export the approved set','','Get the baseline version.','Fund Tracker export, Excel','A bit repetitive.','Repetition'],
      ['Compare in Excel','','Review changes with confidence.','Excel comparison file','Careful, detail-heavy work.','Focused'],
      ['See what changed','','Understand what actually changed.','Excel formulas, manual review','Trying to avoid missing anything.','Concern'],
      ['Go back into Fund Tracker','','See the full context.','Fund Tracker','More context is needed.','Caution'],
      ['Check history','','Understand the reason behind the change.','Fund History, MRP History','History can be hard to read.','Friction'],
      ['Move it to Review','','Move work forward.','Fund Tracker · Review','Work moves along, but waiting starts.','Waiting'],
      ['Approve or reject','','Make the right decision.','Fund Tracker · Approve / Reject','Confidence is needed before approval.','Checking'],
      ['Follow up if needed','','Clear up open questions.','Email, Fund Tracker, exports','Sometimes answers need chasing.','Follow-up'],
      ['Follow up if needed','','Not specified','Not specified','It feels good when everything is traceable.','Positive'],
      ['Track the outcome','','Keep a reliable audit trail.','Fund Tracker history','Everything is complete.','Positive']
    ],
    streams: [
      ['Standard Change Review','Review day-to-day fund changes and decide whether they are ready to approve.',['Search recommended records','Export recommended and approved sets','Compare in Excel','Check history in Fund Tracker','Review','Approve or reject']],
      ['Annual Review / MRP Review','Review annual and MRP updates while tracking related workflow changes.',['Find annual review records','Review MRP factors / ratings','Compare with latest approved values','Investigate workflow context','Review','Approve']],
      ['Large Agent / Batch Approval','Process large sets across many funds while keeping control over what changed.',['Search one agent at a time','Select all / Review','Wait for processing','Filter GRM Review','Approve or reject','Follow up if needed']]
    ]
  }
];

const opportunities = [
  ['Agent-by-agent work limits searches and reviews across agents or fund groups.','Support cross-agent work where appropriate. Expand search to Fund Group ID, LEL and additional fields.'],
  ['Filters and searches can miss records beyond the current page. Sorting can be unreliable.','Extend search and filtering beyond the visible page and improve sorting.'],
  ['GRM exports two sets for comparison in Excel. It takes extra work to see what changed and why.','Explore an in-app view of the latest approved and recommended records side by side. Highlight only changed fields and show who changed them and when.'],
  ['Fund History and MRP History take effort to read.','Make history easier to scan and understand.'],
  ['Bulk actions repeat. Banking starts pension MRP workflows one record at a time.','Explore bulk workflow initiation, IG assignment and recommendations.'],
  ['Review and Approve can block the whole application. A large agent can have hundreds or thousands of records.','Explore background or queued processing for Review and Approve.'],
  ['Generic filenames, NAV Date exported as text, missing commas and limited metadata complicate exports. Selected-record exports and date handling can be unreliable.','Use descriptive filenames, date formats, thousands separators and Modified By / Modified Date. Support exporting only selected records.'],
  ['MRP and rating workflows overlap with fund workflows. Tasks can linger in Change / Non-AR.','Separate MRP and rating work from fund workflows. Clarify task reasons for Annual Review, MRP Update, Limit Change, Dormant and Non-AR.'],
  ['An import can overwrite concurrent edits.','Explore safeguards that surface conflicting updates before submission.'],
  ['Facility ID, currency and tenor do not default to the funds.','Carry facility defaults from the agent to its funds.']
];

const arrow = '<svg aria-hidden="true" viewBox="0 0 32 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1 8h28m-6-6 6 6-6 6"/></svg>';
const number = i => String(i + 1).padStart(2,'0');

function process(steps) {
  return `<ol class="fj-process">${steps.map((step,i)=>`<li>${step}${i < steps.length-1 ? arrow : ''}</li>`).join('')}</ol>`;
}

function map({role,stages,phases}) {
  const lanes = ['Journey stages',role+' goals','Touchpoints & tools','Observations'];
  return `<div class="fj-map">
    <div class="fj-controls">
      <span>Scroll horizontally or jump to a phase →</span>
      <div role="group" aria-label="${role} journey phases">
        ${phases.map(([label],i)=>`<button type="button" data-phase="${i}" aria-label="Phase ${number(i)} — ${label}">${number(i)}</button>`).join('')}
      </div>
    </div>
    <div class="fj-scroll" tabindex="0" role="region" aria-label="${role} journey, scroll horizontally">
      <div role="table" aria-label="${role} journey" style="--count:${stages.length}">
        <div role="row" class="fj-phases">
          <span role="rowheader">Phase</span>
          ${phases.map(([label,count],i)=>`<span role="columnheader" style="grid-column:span ${count}"><span>Phase ${number(i)} · ${label}</span></span>`).join('')}
        </div>
        ${lanes.map((lane,index)=>`<div role="row">
          <span role="rowheader">${lane}</span>
          ${stages.map(([title,activity,goal,tools,observation,mood],i)=>{
            if (!index) return `<div role="columnheader"><small>${number(i)}</small><strong>${title}</strong>${activity}</div>`;
            if (index===3) return `<div role="cell"><b class="fj-mood" data-mood="${mood}">${mood}</b>${observation}</div>`;
            return `<div role="cell">${index===1?goal:tools}</div>`;
          }).join('')}
        </div>`).join('')}
      </div>
    </div>
  </div>`;
}

function journey(data) {
  const {role,subtitle,partners,streams} = data;
  return `<section class="fj-journey" id="ft-${role.toLowerCase()}">
    <div class="fj-title">
      <div><h3>${role} User Journey</h3><p>${subtitle}</p></div>
      <button type="button" data-expand="${role}" aria-haspopup="dialog">Expand map ↗</button>
    </div>
    <p class="ft-note">Other participants · ${partners}</p>
    ${map(data)}
    ${role==='GRM'?'<p class="ft-note">The original map lists two follow-ups. The second describes traceability and leaves the goal and tools blank.</p>':''}
    <div class="fj-streams">
      <p class="ft-label">${role} workstreams</p>
      ${streams.map(([title,purpose,steps],i)=>`<div class="fj-stream">
        <div><h4>${'ABC'[i]} — ${title}</h4><p>${purpose}</p></div>${process(steps)}
      </div>`).join('')}
    </div>
  </section>`;
}

const themes = [
  ['Fragmented financial workflows','Banking prepares data in Excel and sends notes and files by email. GRM compares exports and returns to Fund Tracker for context.'],
  ['Agent-level constraints','Working agent by agent limits how users handle records across agents and fund groups.'],
  ['Repetitive bulk operations','Large batches, repeated workflow actions and processing delays add effort to everyday updates and approvals.'],
  ['Limited change visibility','Comparing approved and recommended records takes extra work. History provides context, but the differences and their causes can be hard to identify.'],
  ['Data import & export friction','File names, date formats, missing metadata and concurrent edits complicate work outside the application.'],
  ['Workflow clarity','Overlapping workflow types and limited status visibility make it harder to identify the next action.']
];

export function research() {
  return `<section class="ft-section fj" id="ft-research">
    <div class="ft-intro"><p class="ft-label">User Research &amp; Journey Mapping</p><h2>Two perspectives. One interconnected financial workflow.</h2></div>
    <div class="fj-copy">
      <p class="ft-lead">Understanding Fund Tracker required looking beyond individual screens and examining how different user groups interact with financial records throughout the operational lifecycle.</p>
      <p>As the sole Product Designer, I mapped the experiences of Banking and GRM users to understand how information moves between data preparation, financial updates, workflow initiation, review and approval.</p>
      <p>The journey maps revealed an experience that extended beyond the application itself, with users frequently moving between Fund Tracker, Excel, email and supporting tools to complete interconnected financial tasks.</p>
      <p>Mapping these workflows helped identify opportunities to reduce repetitive interactions, improve workflow visibility and create a more cohesive enterprise experience.</p>
    </div>
    <div class="ft-pair fj-roles">
      <div><p class="ft-label">Banking Users</p><h3>Preparing and managing financial information</h3>
        <p>Banking users work across fund addition, financial updates, annual reviews, MRP ratings, limit adjustments and workflow recommendations.</p>
        <p>Their experience involves preparing information, managing bulk updates, validating imported records and submitting changes for GRM review.</p>
      </div>
      <div><p class="ft-label">GRM Users</p><h3>Reviewing changes and making approval decisions</h3>
        <p>GRM users review recommended financial changes, compare information against previously approved records, investigate change history and determine whether updates should be approved or rejected.</p>
        <p>Their experience requires confidence in the accuracy, completeness and traceability of financial information.</p>
      </div>
    </div>
    ${journeys.map(journey).join('')}
    <section class="fj-block">
      <p class="ft-label">Simplified cross-role overview</p>
      <h3>Connecting Banking and GRM workflows</h3>
      <p class="ft-body">The Banking and GRM experiences are closely connected. Banking users prepare and recommend financial changes, while GRM users review those changes, investigate supporting information and make approval decisions.</p>
      <p class="ft-body">The existing process requires both user groups to move between multiple tools, making workflow handoffs, change visibility and traceability important considerations in the redesign.</p>
      <div class="fj-handoff">
        <h4>Banking</h4>${process(['Financial request','Data preparation','Financial updates','Validation','Recommendation'])}
        <p>Banking recommends changes to GRM ↓</p>
        <h4>GRM</h4>${process(['Record discovery','Comparison','History and context','Review','Approval or rejection'])}
        <p>↑ GRM sends the decision back to Banking in Fund Tracker</p>
      </div>
    </section>
    <section class="fj-block">
      <h3>Key research insights</h3>
      <div class="ft-trio fj-themes">${themes.map(([title,copy],i)=>`<div><span class="ft-label">${number(i)}</span><h4>${title}</h4><p>${copy}</p></div>`).join('')}</div>
    </section>
    <section class="fj-block fj-excel">
      <h3>Excel was not the problem. The fragmented experience was.</h3>
      <p class="ft-body">Excel remains an important part of the financial workflow because it provides flexibility, familiarity and efficiency when working with large amounts of data.</p>
      <ul><li>Easy copying, pasting and reuse of financial values.</li><li>Efficient handling of large, repetitive updates.</li><li>Ability to work across multiple funds offline.</li><li>Familiar and flexible interaction patterns.</li></ul>
      <p class="ft-body">Rather than attempting to eliminate Excel entirely, the redesign focused on reducing unnecessary movement between tools while preserving the flexibility users rely on for complex financial tasks.</p>
    </section>
    <section class="fj-block">
      <h3>Translating research into design opportunities</h3>
      <dl class="fj-pairs">${opportunities.map(([finding,idea])=>`<div><dt>${finding}</dt><dd>${idea}</dd></div>`).join('')}</dl>
      <div class="ft-pair fj-scope">
        <div><h4>Phase 1 · Design priorities</h4><p>I explored filters, history views and bulk actions within existing processing rules. Fund and Attributes can support cross-agent search. Limits, Tenor and MRP processing still require one agent at a time.</p></div>
        <div><h4>Phase 2 · Future exploration</h4><p>Broader cross-agent processing, multiple workflows per fund and richer comparisons depend on changes to underlying business logic. Background processing and import safeguards need engineering review.</p></div>
      </div>
      <p class="ft-note">The maps describe proposed opportunities. Approval and release status remain unconfirmed.</p>
    </section>
    <div class="fj-goal">
      <p class="ft-label">Design goal</p>
      <h3>Make complex financial workflows easier to manage without sacrificing the flexibility, accuracy and control that banking professionals depend on.</h3>
      <p class="ft-body">The redesign focused on reducing repetitive interactions, improving financial information visibility, clarifying workflow states and supporting more efficient collaboration between Banking and GRM users.</p>
    </div>
  </section>`;
}

export function connectResearch(article) {
  const dialog = document.createElement('dialog');
  dialog.className = 'fj fj-dialog';
  document.body.append(dialog);
  function navigate(event) {
    const button = event.target.closest('[data-phase]');
    if (!button) return;
    const scroll = button.closest('.fj-map').querySelector('.fj-scroll');
    const phase = scroll.querySelectorAll('.fj-phases [role=columnheader]')[Number(button.dataset.phase)];
    scroll.scrollLeft = phase.offsetLeft - scroll.querySelector('[role=rowheader]').offsetWidth;
    scroll.focus({preventScroll:true});
  }
  dialog.addEventListener('click',navigate);
  article.querySelector('#ft-research').addEventListener('click',event=>{
    navigate(event);
    const button = event.target.closest('[data-expand]');
    if (!button) return;
    const data = journeys.find(j=>j.role===button.dataset.expand);
    dialog.setAttribute('aria-label',data.role+' User Journey');
    dialog.innerHTML = `<div class="fj-title"><strong>${data.role} User Journey</strong><form method="dialog"><button autofocus>Close ×</button></form></div>${map(data)}`;
    dialog.showModal();
    const current = button.closest('.fj-journey').querySelector('.fj-scroll');
    dialog.querySelector('.fj-scroll').scrollLeft = current.scrollLeft;
  });
}
