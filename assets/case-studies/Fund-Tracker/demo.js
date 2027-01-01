// Fictional records shared by both views. No production data or network requests.
const agents = ['Alder Capital', 'Harbor Capital', 'Summit Capital', 'Juniper Asset Group', 'Willowstone Partners'];
const records = [
  {id:'FT-101', name:'Alder Income Fund', agent:0, facility:'FC-101', currency:'CAD', status:'Active', limit:850000},
  {id:'FT-102', name:'Northfield Income Fund', agent:1, facility:'FC-202', currency:'USD', status:'Active', limit:1200000},
  {id:'FT-103', name:'Harbor Growth Fund', agent:1, facility:'FC-203', currency:'USD', status:'Active', limit:640000},
  {id:'FT-104', name:'Summit Credit Fund', agent:2, facility:'FC-304', currency:'CAD', status:'Active', limit:920000},
  {id:'FT-105', name:'Alder Core Equity Fund', agent:0, facility:'FC-105', currency:'USD', status:'Active', limit:2800000},
  {id:'FT-106', name:'Alder Short Duration Fund', agent:0, facility:'FC-106', currency:'CAD', status:'Active', limit:450000},
  {id:'FT-107', name:'Alder Global Income Fund', agent:0, facility:'FC-107', currency:'EUR', status:'Active', limit:1750000},
  {id:'FT-108', name:'Alder Real Assets Fund', agent:0, facility:'FC-108', currency:'CAD', status:'Inactive', limit:0},
  {id:'FT-109', name:'Northfield Balanced Fund', agent:0, facility:'FC-109', currency:'GBP', status:'Active', limit:1150000},
  {id:'FT-110', name:'Harbor Municipal Credit Fund', agent:1, facility:'FC-210', currency:'USD', status:'Active', limit:3200000},
  {id:'FT-111', name:'Harbor Global Income Fund', agent:1, facility:'FC-211', currency:'EUR', status:'Active', limit:740000},
  {id:'FT-112', name:'Harbor Multi-Asset Fund', agent:1, facility:'FC-212', currency:'GBP', status:'Active', limit:1950000},
  {id:'FT-113', name:'Harbor Reserve Fund', agent:1, facility:'FC-213', currency:'CAD', status:'Inactive', limit:0},
  {id:'FT-114', name:'Summit Global Income Fund', agent:2, facility:'FC-314', currency:'USD', status:'Active', limit:2100000},
  {id:'FT-115', name:'Summit Pension Growth Fund', agent:2, facility:'FC-315', currency:'CAD', status:'Active', limit:4800000},
  {id:'FT-116', name:'Summit Infrastructure Fund', agent:2, facility:'FC-316', currency:'EUR', status:'Active', limit:1340000},
  {id:'FT-117', name:'Summit Emerging Markets Fund', agent:2, facility:'FC-317', currency:'USD', status:'Active', limit:560000},
  {id:'FT-118', name:'Summit Capital Preservation Fund', agent:2, facility:'FC-318', currency:'GBP', status:'Inactive', limit:0},
  {id:'FT-119', name:'Juniper Income Fund', agent:3, facility:'FC-419', currency:'CAD', status:'Active', limit:1600000},
  {id:'FT-120', name:'Juniper Sustainable Equity Fund', agent:3, facility:'FC-420', currency:'USD', status:'Active', limit:2450000},
  {id:'FT-121', name:'Juniper Diversified Credit Fund', agent:3, facility:'FC-421', currency:'EUR', status:'Active', limit:930000},
  {id:'FT-122', name:'Juniper Global Income Fund', agent:3, facility:'FC-422', currency:'GBP', status:'Active', limit:1250000},
  {id:'FT-123', name:'Juniper Liquidity Fund', agent:3, facility:'FC-423', currency:'CAD', status:'Active', limit:310000},
  {id:'FT-124', name:'Northfield Opportunities Fund', agent:3, facility:'FC-424', currency:'USD', status:'Inactive', limit:0},
  {id:'FT-125', name:'Willowstone Income Fund', agent:4, facility:'FC-525', currency:'CAD', status:'Active', limit:1720000},
  {id:'FT-126', name:'Willowstone Global Equity Fund', agent:4, facility:'FC-526', currency:'USD', status:'Active', limit:3900000},
  {id:'FT-127', name:'Willowstone Global Income Fund', agent:4, facility:'FC-527', currency:'EUR', status:'Active', limit:1080000},
  {id:'FT-128', name:'Willowstone Balanced Growth Fund', agent:4, facility:'FC-528', currency:'GBP', status:'Active', limit:670000},
  {id:'FT-129', name:'Willowstone Short Term Credit Fund', agent:4, facility:'FC-529', currency:'CAD', status:'Active', limit:515000},
  {id:'FT-130', name:'Willowstone Reserve Fund', agent:4, facility:'FC-530', currency:'USD', status:'Inactive', limit:0}
];
const tabs = ['Fund','Attributes','Limits','Tenor','MRP'];
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const amount = n => n.toLocaleString('en-CA');
// Exact SVG assets exported from the original Fund Workspace Figma components.
const uiIcon = name => `<img class="ft-demo-icon" src="${new URL('./demo-icons/'+name+'.svg',import.meta.url)}" alt="" aria-hidden="true">`;

export function mountFundDemo(article) {
  const glance = article.querySelector('.project-glance');
  const filtering = article.querySelector('#ft-05');
  if (!glance || !filtering || article.querySelector('#fund-tracker-demo')) return;
  const link = document.createElement('link');
  link.rel='stylesheet'; link.href=new URL('./demo.css',import.meta.url); document.head.append(link);
  const root=document.createElement('section');
  root.className='ft-demo';
  root.id='fund-tracker-demo';
  root.tabIndex=-1;
  root.setAttribute('aria-labelledby','ft-demo-title');
  root.innerHTML=`<p class="ft-demo-kicker">Interactive case study</p>
    <h2 id="ft-demo-title">Try the design decision: Cross-agent search</h2>
    <p class="ft-demo-intro">Explore how cross-agent search supports fund discovery while preserving agent-specific financial workflows. This simplified interactive workflow simulation uses fictional data to demonstrate the design decision, rather than recreate the full application.</p>
    <p class="ft-demo-disclaimer">Try searching for Northfield Income Fund in Before, then switch to After to compare the results across agents and inspect its limits. Search “Income” or clear the fund name to explore more sample funds.</p>
    <div class="ft-demo-controls"><div class="ft-demo-switch" aria-label="Comparison view">
      <button type="button" data-view="before">Before</button><button type="button" data-view="after">After</button>
    </div><button type="button" data-reset>Reset</button></div>
    <div class="ft-demo-compare">
      <section class="ft-demo-version" data-version="before" aria-label="Legacy experience"></section>
      <section class="ft-demo-version" data-version="after" aria-label="Redesigned experience"></section>
    </div>
    <p class="ft-demo-tradeoff"><strong>Design trade-off</strong> Fund and Attributes can search across agents. Limits, Tenor and MRP retain a single-agent scope for processing.</p>`;
  const jump=document.createElement('a');
  jump.href='#fund-tracker-demo';
  jump.className='ft-demo-jump';
  jump.textContent='Try interactive prototype →';
  const entry=document.createElement('div');
  entry.className='ft-demo-entry';
    entry.classList.add('prototype-preview-entry');
    const copy=document.createElement('div');
    copy.className='prototype-preview-copy';
    copy.innerHTML='<p class="prototype-preview-eyebrow">INTERACTIVE PROTOTYPE · 30–60 SEC</p><h3>Find a fund without knowing its agent.</h3><p>Compare the original and redesigned search experience using fictional data.</p>';
    jump.textContent='Try interactive prototype →';
    copy.append(jump);
    const mini=document.createElement('figure');
    mini.className='prototype-preview-mini';
    mini.innerHTML=`<div class="prototype-compare-labels"><span>Before · Legacy</span><span>After · Redesign</span></div>
      <div class="prototype-compare-stage" style="--reveal:50%">
        <img class="prototype-compare-after" src="${new URL("fund-clean.png", import.meta.url)}" alt="After: Fund Workspace design from Figma with clearly labeled filters and cross-agent search" width="1440" height="1049" draggable="false">
        <div class="prototype-compare-before"><img src="${new URL("before-grid-clean.png", import.meta.url)}" alt="Before: original legacy Fund search, actions and records" width="1656" height="637" draggable="false"></div>
        <div class="prototype-compare-divider" aria-hidden="true"><span><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m9 7-5 5 5 5m6-10 5 5-5 5"/></svg></span></div>
        <input type="range" min="0" max="100" value="50" step="1" class="prototype-compare-range" aria-label="Reveal original and redesigned workspace" aria-valuetext="Before 50%, After 50%">
      </div><figcaption>Drag left or right to compare the original designs.</figcaption>`;
    const stage=mini.querySelector('.prototype-compare-stage');
    const range=mini.querySelector('.prototype-compare-range');
    range.addEventListener('input',()=>{
      stage.style.setProperty('--reveal',range.value+'%');
      range.setAttribute('aria-valuetext',`Before ${range.value}%, After ${100-Number(range.value)}%`);
    });
    entry.replaceChildren(copy,mini);
  article.querySelector('.ft-heading .ft-tags').after(entry);
  filtering.append(root);
  // The long article can shift slightly during a fragment jump while images and fonts settle.
  jump.addEventListener('click', () => {
    root.focus({preventScroll:true});
    document.addEventListener('scrollend', () => {
      if (location.hash !== '#fund-tracker-demo') return;
      const heading = root.querySelector('h2').getBoundingClientRect();
      if (heading.top < 0 || heading.bottom > window.innerHeight) {
        root.scrollIntoView({block:'start', behavior:'instant'});
      }
    }, {once:true});
  });
  const fresh = (cross=false) => ({tab:'Fund', agent:0, cross, query:'', applied:'', scope:0, selected:null, message:''});
  let states={before:fresh(),after:fresh(true)}, comparison={before:null,after:null}, mobileView='after', savedFilter=null;
  const isScoped = s => ['Limits','Tenor','MRP'].includes(s.tab);
  function matches(s) {
    return records.filter(r=>(s.cross && !isScoped(s) || r.agent===s.scope) &&
      r.name.toLowerCase().includes(s.query.toLowerCase()) && r.id.toLowerCase().includes((s.id||'').toLowerCase()));
  }
  function render(view) {
    const s=states[view], box=root.querySelector(`[data-version="${view}"]`);
    const rows=matches(s);
    const selected=rows.find(r=>r.id===s.selected);
    if(!selected){s.selected=null;s.message='';}
    const scoped=isScoped(s), crossAllowed=view==='after' && !scoped;
    const title=view==='before'?'Before · Legacy Fund':'After · Proposed workspace';
    const agentOptions=(crossAllowed && s.cross?'<option selected>All Agents</option>':'')+agents.map((a,i)=>`<option value="${i}" ${!s.cross && s.agent===i?'selected':''}>${a}</option>`).join('');
    const fields=scoped ? ['Tracker ID','Fund Name','Agent Name','Facility ID','Currency',s.tab==='Limits'?'Limit':s.tab==='Tenor'?'Tenor':'Rating'] : ['Tracker ID','Fund Name','Agent Name',s.tab==='Attributes'?'External ID':'Fund Status'];
    const cells=r=>scoped?[r.id,r.name,agents[r.agent],r.facility,r.currency,s.tab==='Limits'?amount(r.limit):s.tab==='Tenor'?'1 year':'Illustrative']:[r.id,r.name,agents[r.agent],s.tab==='Attributes'?r.id+'-EXT':r.status];
    const toolbar=`<div class="ft-demo-bar"><span class="ft-demo-actions-label">${(view==='before'?['Add','Delete','Suspend','Save Edits','Recommend','Review','Approve','Reject','Export'].map(label=>`<button type="button" disabled>${label}</button>`):[['Add','add'],['Edit','edit'],['Delete','delete'],['Save Edits','save'],['Export','export'],['More Actions','more']].map(([label,icon])=>`<button type="button" class="ft-demo-toolbar-${icon}" disabled>${uiIcon(icon)}<span>${label}</span></button>`)).join('')}</span>${!scoped?`<button type="button" data-limits ${!selected?'disabled':''}>View Limits</button>`:''}
      <span class="ft-demo-count">${rows.length} ${rows.length===1?'record':'records'}</span></div>`;
    box.innerHTML=`<h3>${title}</h3>
      <div class="ft-demo-shell"><div class="ft-demo-main"><div class="ft-demo-workspace-title">${view==='after'?'Fund Workspace':'Fund'}</div><div class="ft-demo-ui ${view==='before'?'ft-demo-legacy':''}">
      <form class="ft-demo-filters">
        ${view==='after'?`<div class="ft-demo-filter-head"><strong>${uiIcon('filter')} Search &amp; Filter</strong><div class="ft-demo-filter-utilities"><button type="button" data-saved>${uiIcon('bookmark')} ${savedFilter?'Apply Saved Filter':'Save Filter'}</button><button type="button" data-clear>Clear All</button></div></div>`:''}
        <label class="ft-demo-id-field">Fund ID <input name="id" placeholder="${view==='after'?'e.g. FT-102':'Fund ID'}" value="${esc(s.id||'')}"></label>
        <label class="ft-demo-name-field">Fund Name <input name="query" placeholder="Search fund name" value="${esc(s.query)}"></label>
        <label class="ft-demo-agent-field">Agent <select name="agent" ${crossAllowed && s.cross?'disabled':''}>${agentOptions}</select></label>
        ${view==='after'?`<label class="ft-demo-cross"><input type="checkbox" name="cross" ${s.cross && !scoped?'checked':''} ${!crossAllowed?'disabled':''}> Cross-agent search <span class="ft-demo-scope-info" title="Search Fund and Attributes across agents; processing tabs retain a single agent.">${uiIcon('info')}</span></label>`:''}
        <div class="ft-demo-filter-actions"><button type="submit">Search</button>${view==='before'?'<button type="button" data-clear>Cancel</button>':''}</div>
      ${view==='after'?`<div class="ft-demo-chips">Active filters: ${s.cross?'<span>Agent: All</span>':`<span>Agent: ${esc(agents[s.scope])}</span>`} ${s.id?`<button type="button" data-chip="id">Fund ID: ${esc(s.id)} ${uiIcon('chip-close')}</button>`:''} ${s.query?`<button type="button" data-chip="query">Fund: ${esc(s.query)} ${uiIcon('chip-close')}</button>`:''} ${s.cross?`<button type="button" data-chip="cross">Cross-agent search ${uiIcon('chip-close')}</button>`:''}</div>`:''}
      </form>
      ${view==='after'?'<div class="ft-demo-data-panel">':''}
      ${view==='before'?toolbar:''}
      <div class="ft-demo-tabs" aria-label="Workspace tabs">${tabs.map(t=>`<button type="button" data-tab="${t}" aria-pressed="${t===s.tab}">${t}</button>`).join('')}</div>
      ${view==='after'?toolbar:''}
      ${scoped?`<p class="ft-demo-scope"><strong>Single-agent scope</strong> · ${esc(agents[s.scope])}${selected?' · Facility '+esc(selected.facility):''}</p>`:''}
      ${selected&&scoped?`<p class="ft-demo-summary"><strong>${esc(selected.name)}</strong> · Facility ${esc(selected.facility)} · ${esc(selected.currency)} ${amount(selected.limit)}</p>`:selected?`<p class="ft-demo-selection"><strong>Selected:</strong> ${esc(selected.name)} · ${esc(agents[selected.agent])}</p>`:''}
      ${rows.length?`<p class="ft-demo-scroll">Scroll horizontally to see all columns →</p>`:''}
      <div class="ft-demo-grid" tabindex="0" role="region" aria-label="${s.tab} records">
      <table><thead><tr><th scope="col">Select</th>${fields.map(f=>`<th scope="col">${f}</th>`).join('')}</tr></thead>
      <tbody>${rows.map(r=>`<tr data-row-record="${r.id}" class="${s.selected===r.id?'is-selected':s.query && r.name.toLowerCase()===s.query.toLowerCase()?'is-match':''}"><td><label class="ft-demo-row-target"><input type="radio" name="record-${view}" data-record="${r.id}" aria-label="Select ${r.name}" ${s.selected===r.id?'checked':''}></label></td>${cells(r).map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('') } </tbody></table></div>
      ${!rows.length?`<p class="ft-demo-empty" role="status"><strong>No matching records in this scope.</strong> ${view==='before'?'Try another agent.':!s.cross&&!scoped?'Try enabling Cross-agent search to find this fund.':'Try a different fund name or ID.'}</p>`:''}
      <p class="ft-demo-status" role="status">${esc(s.message)}</p>
      ${view==='after'?'</div>':''}
      </div></div></div>
      <p class="ft-demo-annotation">${view==='before'?'Search is scoped to the selected agent. Choose an agent to find the fund in that scope.':'Fund and Attributes support cross-agent discovery. Selecting a result carries its agent into Limits.'}</p>`;
  }
  function sync() {
    root.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===mobileView)));
    root.dataset.mobileView=mobileView;
  }
  function renderAll(){render('before');render('after');sync();}
  root.addEventListener('submit',e=>{
    e.preventDefault();
    const view=e.target.closest('[data-version]').dataset.version,s=states[view],f=new FormData(e.target);
    s.query=String(f.get('query')||'');s.id=String(f.get('id')||'');
    s.agent=Number(f.get('agent')??s.agent);s.cross=view==='after'&&!isScoped(s)&&f.has('cross');
    s.scope=s.agent;s.applied='';
    // Match name and ID independently when both fields are entered.
    s.selected=null;s.message='';
    render(view);root.querySelector(`[data-version="${view}"] [type="submit"]`).focus();
  });
  root.addEventListener('change',e=>{
    const box=e.target.closest('[data-version]');if(!box)return;
    const view=box.dataset.version,s=states[view];
    if(e.target.name==='cross') {s.query=box.querySelector('[name=query]').value;s.id=box.querySelector('[name=id]').value;if(!s.cross)s.agent=Number(box.querySelector('[name=agent]').value);s.cross=e.target.checked;s.scope=s.agent;render(view);box.querySelector('[name=cross]').focus();}
    if(e.target.dataset.record) selectRecord(view,box,e.target.dataset.record);
  });
  function selectRecord(view,box,id){
    const s=states[view], oldGrid=box.querySelector('.ft-demo-grid');
    const top=oldGrid.scrollTop,left=oldGrid.scrollLeft;
    s.selected=id;
    render(view);
    const grid=box.querySelector('.ft-demo-grid');
    grid.scrollTop=top;grid.scrollLeft=left;
    box.querySelector(`[data-record="${id}"]`)?.focus({preventScroll:true});
  }
  root.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b){
      const row=e.target.closest('tr[data-row-record]');
      if(row && !e.target.closest('input,label')){
        const box=row.closest('[data-version]');
        selectRecord(box.dataset.version,box,row.dataset.rowRecord);
      }
      return;
    }
    if(b.dataset.view){const form=root.querySelector(`[data-version="${mobileView}"] form`); const query=isScoped(states[mobileView])?(comparison[mobileView]?.query||''):form.elements.query.value; if(!isScoped(states[mobileView])) states[mobileView].query=query; mobileView=b.dataset.view; if(!isScoped(states[mobileView])) states[mobileView].query=query; render(mobileView);sync();return;}
    if(b.hasAttribute('data-reset')){states={before:fresh(),after:fresh(true)};comparison={before:null,after:null};savedFilter=null;mobileView='after';renderAll();return;}
    const box=b.closest('[data-version]');if(!box)return;
    const view=box.dataset.version,s=states[view];
    if(b.hasAttribute('data-saved')){if(savedFilter){s.query=savedFilter.query;s.id=savedFilter.id;s.agent=savedFilter.agent;s.scope=savedFilter.agent;s.cross=!isScoped(s)&&savedFilter.cross;}else{const f=new FormData(box.querySelector('form')); savedFilter={query:String(f.get('query')||''),id:String(f.get('id')||''),agent:Number(f.get('agent')??s.agent),cross:f.has('cross')};}render(view);return;}
    if(b.dataset.chip){if(b.dataset.chip==='query')s.query='';else if(b.dataset.chip==='id')s.id='';else s.cross=false;render(view);box.querySelector('[name=query]')?.focus({preventScroll:true});return;}
    if(b.hasAttribute('data-clear')){states[view]={...fresh(),query:'',cross:false,tab:s.tab,agent:s.agent,scope:s.scope};render(view);box.querySelector('[data-clear]').focus();return;}
    if(b.dataset.tab){
      const r=records.find(r=>r.id===s.selected);
      const wasScoped=isScoped(s), nextScoped=['Limits','Tenor','MRP'].includes(b.dataset.tab);
      if(!wasScoped && nextScoped) comparison[view]={...s};
      if(wasScoped && !nextScoped && comparison[view]) Object.assign(s,comparison[view]);
      s.tab=b.dataset.tab;s.message='';
      if(isScoped(s)){s.agent=r?r.agent:s.agent;s.scope=s.agent;s.cross=false;s.query='';s.id='';s.applied='';}
      
      render(view);box.querySelector(`[data-tab="${s.tab}"]`).focus();return;
    }
    if(b.hasAttribute('data-limits')&&s.selected){
      const r=records.find(r=>r.id===s.selected);
      comparison[view]={...s};
      s.tab='Limits';s.agent=r.agent;s.scope=r.agent;s.cross=false;s.query='';s.id='';s.applied='';
      s.message='Agent and facility confirmed for this view.';
      render(view);box.querySelector('[data-tab="Limits"]').focus();
    }
  });
  renderAll();
}
