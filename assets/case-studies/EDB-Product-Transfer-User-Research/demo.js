// Local-only interactive review. Source: EDB Product Transfer Figma.
const dir=new URL('./demo-assets/',import.meta.url).href;
const ico=(file,cls='')=>`<img src="${dir+file}.svg" alt="" class="${cls}" draggable="false">`;
const icons={close:'f1c3b184a5e286eb',check:'17e30e555340ebb0',tick:'26afd6ee449411c1',info:'7959d6edd67f05b0',back:'0f37e311b148c058',arrow:'9b1c7c83812a2a9f',download:'f678bb845a71d11a',upgrade:'059d67ace798ec98',done:'c0842b74c077957d'};
const plans={
 Practical:{fee:'4.00',subtitle:'Basic banking for the lowest monthly fee',icon:'d7bd7a992ae4db6a',features:['12 transactions per month ($1.25 fee per transaction over limit)','Interac E-transfers included','Premium Rate savings account at no cost']},
 Plus:{fee:'11.95',subtitle:'Flexible banking with a low monthly fee',icon:'ad06d0e8e0aaa5d3',badge:'FLEXIBLE, BUDGET-FRIENDLY',features:['25 transactions per month ($1.25 fee per transaction over limit)','Savings Account at no extra cost','Interac e-Transfers included','View cheques online']},
 Performance:{fee:'17.95',balance:'4,000',subtitle:'Everyday banking with unlimited transactions',icon:'31a29e29e411a8ff',badge:'MOST POPULAR',features:['Up to $40 rebate on the annual fee each year on an eligible BMO credit card','Money orders and drafts at $9.95 each','Standard overdraft protection at $5.00 per month','OnGuard Identity Theft Protection at no cost']},
 Premium:{fee:'30.95',balance:'6,000',subtitle:'Unlimited transactions and the most benefits',icon:'53064e43cdad4fa2',badge:'MOST BENEFITS',features:['Up to $150 rebate on the annual fee each year on an eligible BMO credit card','Free money orders and drafts','Free standard overdraft protection','OnGuard Identity Theft Protection at no cost']}
};
const identical=v=>[v,v,v,v];
const rows=[
 ['Everyday Banking',[
 ['Monthly debit transactions limit (excluding transactions at transit authorities in Canada)',['12','25','Unlimited','Unlimited']],
 ['Fee for debit transactions in excess of monthly transactions limit',['$1.25 each','$1.25 each','—','—']],
 ['Number of debit transactions using BMO Debit Card at transit authorities in Canada',identical('Unlimited')],
 ['Number of accounts eligible under one plan',['2','20','20','20']],
 ['One monthly paper statement per Bank plan',['✓','$2.25 per month','$2.25 per month','$2.25 per month']],
 ['Monthly number of withdrawals using a non-BMO ATM on the INTERAC network in Canada',['$2.00 each','$2.00 each','1','Unlimited']],
 ['Sending INTERAC e-Transfers transactions',identical('✓')],
 ['Sending BMO Global Money Transfer transactions',['$5.00 each','$5.00 each','✓','✓']],
 ['Cheque image return option',['$2.50 per month','✓','✓','✓']],
 ['View cheques online',identical('✓')]]],
 ['Added protection',[
 ['Overdraft transfer service between personal accounts in the Bank plan to cover overdraft',['$5.00 per transfer','$5.00 per transfer','$5.00 per transfer','No fee']],
 ['Overdraft protection: Standard (this fee does not apply to residents of Québec)',['$5.00 per month','$5.00 per month','$5.00 per month','No fee']],
 ['Overdraft protection: Occasional (not available for residents of Québec)',['$5.00 per use','$5.00 per use','$5.00 per use','No fee']]]],
 ['Travel needs',[
 ['Monthly number of withdrawals at an ATM outside Canada on Cirrus Network',['$5.00 each transaction','$5.00 each transaction','$5.00 each transaction','Unlimited']],
 ['Preferred exchange rate for U.S. dollar transfers using BMO Digital Banking (up to US $5,000 daily)',['—','—','—','✓']]]],
 ['Additional features',[
 ['Annual fee rebate with an eligible BMO credit card',['—','—','Up to $40','Up to $150']],
 ['Personalized cheques (cheque styles limited)',['Varies by style','Varies by style','Varies by style','✓']],
 ['Money orders and drafts (in available currencies)',['$9.95 each','$9.95 each','$9.95 each','No fee']],
 ['Certified cheques',['$20.00 each','$20.00 each','$20.00 each','No fee']],
 ['Stop payments (Individual / Series)',['$12.50 / $20.00','$12.50 / $20.00','$12.50 / $20.00','No fee']],
 ['Safety box annual $12.00 discount (subject to availability — one box per Bank plan)',['—','—','—','✓']]]]
];
const chevron=expanded=>ico(expanded?'a4ec6a1b9e3bf7ac':'fd5e61e71bb2e515','ep-chevron');
const btn=(label,action,cls='',attr='')=>`<button type="button" class="ep-btn ${cls}" data-ep-action="${action}" ${attr}>${label}</button>`;
const price=p=>`<div class="ep-price"><b>$${p.fee}</b> monthly fee</div>${p.balance?`<div class="ep-balance">or $0 with min. $${p.balance} balance ${btn(ico(icons.info),'balance','ep-icon-button','aria-label="Minimum balance information" data-balance="'+p.balance+'"')}</div>`:''}`;
function mountDemo(root){
 let scenario='recommended',current='Performance',selected='Premium',screen='select',compareTarget='Premium',returnScreen='select',selectionPage='select',consent1=false,consent2=false,showCurrent=false,expandedGroups=new Set(rows.map(x=>x[0])),entry='recommendation';
 const stage=root.querySelector('.ep-screen'), status=root.querySelector('.ep-status'), dialog=root.querySelector('.ep-dialog'), details=root.querySelector('.ep-dialog-body');
 function reset(s){scenario=s;current=s==='recommended'?'Performance':'Practical';selected=s==='recommended'?'Premium':'';screen=s==='recommended'?'select':'entry';compareTarget=s==='recommended'?'Premium':'Plus';returnScreen='select';selectionPage='select';consent1=false;consent2=false;showCurrent=false;expandedGroups=new Set(rows.map(x=>x[0]));render()}
 function changeSelected(p){if(selected!==p){consent1=false;consent2=false}selected=p}
 function badge(name,kind){return `<span class="ep-badge ${kind==='current'?'current':''}">${kind==='current'?'CURRENT PLAN':kind==='recommended'?'RECOMMENDED PLAN':plans[name].badge||'PLAN'}</span>`}
 const planTitle=(name,kind)=>`<div class="ep-plan-top">${badge(name,kind)}<div class="ep-plan-name"><div><strong>${name}</strong><p>${plans[name].subtitle}</p></div>${ico(plans[name].icon,'ep-product-icon')}</div>${price(plans[name])}</div>`;
 function card(name,kind,canSelect=false){
  let p=plans[name],isSelected=selected===name&&kind!=='current';
  return `<article class="ep-plan ${isSelected?'selected':''} ${kind==='current'?'ep-current-card':''}">${planTitle(name,kind)}<ul class="ep-benefits">${p.features.map(f=>`<li>${ico(icons.check)}<span>${f}</span></li>`).join('')}</ul>${btn('View more plan details','compare','ep-link',`data-plan="${name}"`)}${canSelect?`<div class="ep-select-area">${btn(isSelected?'SELECTED':'SELECT PLAN','choose','ep-outline',`data-plan="${name}" aria-pressed="${isSelected}"`)}</div>`:''}</article>`
 }
 function currentMobile(){return `<div class="ep-mobile-current">${btn(`${chevron(showCurrent)}<span>Your current plan</span>`,'toggle-current','ep-current-toggle',`aria-expanded="${showCurrent}"`)}${showCurrent?card(current,'current'):''}</div>`}
 function header(step){let label=['Upgrade your account','Review your plan','Confirmation'][step-1];return `<div class="ep-screen-head"><div><h3>Upgrade your chequing account</h3><p><strong>Step ${step} of 3</strong> - ${label}</p><div class="ep-progress" aria-label="Step ${step} of 3"><span class="done"></span><span class="${step>=2?'done':''}"></span><span class="${step===3?'done':''}"></span></div></div>${btn(ico(icons.close),'exit','ep-close','aria-label="Close upgrade"')}</div>`}
 function actions(left='',middle='',right=''){return `<div class="ep-actions"><div class="ep-action-left">${left}</div><div class="ep-action-right">${middle}${right}</div></div>`}
 const back=()=>btn(ico(icons.back)+' BACK','back','ep-link ep-back');
 const cancel=()=>btn('CANCEL','exit','ep-link');
 const cont=(disabled=false)=>btn('CONTINUE','continue','ep-primary',disabled?'disabled':'');
 function selectView(){
  let recommended=scenario==='recommended'&&screen==='select';
  let available=screen==='explore'?['Premium','Plus']:scenario==='recommended'?['Premium']:['Plus','Performance','Premium'];
  let cards=available.map(name=>card(name,recommended?'recommended':'option',!recommended)).join('');
  return header(1)+`<div class="ep-content"><p class="ep-intro-text">${recommended?'Here’s the best plan for your everyday banking needs:':'Explore the chequing account plans and choose the one that suits your daily banking needs.'}</p><div class="ep-plan-grid ${recommended?'recommended':''}">${card(current,'current')}${cards}${recommended?`<div class="ep-illustration">${ico(icons.upgrade)}</div>`:''}</div>${currentMobile()}</div>`+actions(recommended?btn('EXPLORE OTHER PLANS','explore','ep-link'):screen==='explore'?back():'',recommended?btn('MAYBE LATER','exit','ep-link'):cancel(),cont(!selected));
 }
 function compareVal(v){return v==='✓'?ico(icons.tick,'ep-small-icon'):v==='—'?'<span aria-label="Not included">×</span>':v}
 function compareView(){
  let a=Object.keys(plans).indexOf(current),b=Object.keys(plans).indexOf(compareTarget);
  return header(1)+`<div class="ep-content"><p class="ep-intro-text">Here’s a full breakdown of the selected plan compared with your current plan:</p><div class="ep-compare-table" role="table" aria-label="Detailed plan comparison"><div class="ep-compare-head" role="row"><div class="ep-row-label" role="columnheader"></div><div role="columnheader">${planTitle(current,'current')}</div><div class="ep-highlight" role="columnheader">${planTitle(compareTarget,scenario==='recommended'&&compareTarget==='Premium'?'recommended':'option')}</div></div>${rows.map(([group,items])=>`<div class="ep-compare-group"><button class="ep-group-title" type="button" data-ep-action="group" data-group="${group}" aria-expanded="${expandedGroups.has(group)}">${chevron(expandedGroups.has(group))}<span>${group}</span></button>${expandedGroups.has(group)?items.map(([label,values])=>`<div class="ep-compare-row" role="row"><div class="ep-row-label" role="rowheader">${label}</div><div role="cell">${compareVal(values[a])}</div><div role="cell" class="ep-highlight">${compareVal(values[b])}</div></div>`).join(''):''}</div>`).join('')}</div></div>`+actions(back(),cancel(),cont());
 }
 function planSummary(){let p=plans[selected];return `<div class="ep-summary"><div class="ep-summary-title"><div>Your new chequing plan:<h4>${selected}</h4></div>${ico(p.icon,'ep-product-icon')}</div><div class="ep-summary-rows">${[['Monthly fee:',`$${p.fee} per month`],['Fee start date:','February 01, 2026'],['Plan start date:','February 19, 2026']].map(([l,v])=>`<div>${ico(icons.arrow)}<span>${l}</span><b>${v}</b></div>`).join('')}</div>${btn(ico(icons.download)+' BANK PLAN FEATURES AND FEES','fees','ep-link')}</div>`}
 function feeNote(){return `<div class="ep-fee-note"><strong>Please note:</strong><p>Fees for plan changes done before the 20th are charged on the 1st of the same month.</p></div>`}
 function reviewView(confirmed=false){
 return header(confirmed?3:2)+`<div class="ep-content"><p class="ep-review-intro">${confirmed?'Done! Your new chequing plan is being processed.':'Please review the details of your new plan:'}</p><div class="ep-review-grid"><div>${planSummary()}${confirmed?'<p class="ep-reference">Your reference number: 123456789</p>':''}${feeNote()}${!confirmed?`<div class="ep-consents"><label><input type="checkbox" id="ep-consent1" ${consent1?'checked':''}><span>I confirm that I have:</span></label><ul><li>Read, understand and agree to ${btn('Terms and Conditions','terms','ep-inline-link')}</li><li>Read, understand and agree to ${btn('privacy disclosure and consent','privacy','ep-inline-link')}</li></ul><label><input type="checkbox" id="ep-consent2" ${consent2?'checked':''}><span>By continuing with your application, you’ve considered the features of the product(s) selected and they are appropriate.</span></label></div>`:''}</div><div class="ep-illustration">${ico(confirmed?icons.done:icons.upgrade)}</div></div></div>`+(confirmed?actions('','',btn('DONE','done','ep-primary')):actions(back(),cancel(),btn('CONFIRM','confirm','ep-primary',consent1&&consent2?'':'disabled')))
 }
 function entryView(){
 return `<div class="ep-bank-head">${ico('cc28bf17b7313cc0')}<span>Online Banking</span></div><div class="ep-bank-nav">Accounts &nbsp;&nbsp; Pay & Transfer &nbsp;&nbsp; Bank services &nbsp;&nbsp; Offers</div><div class="ep-account-content"><h3>Manage your Debitcard <span>4352</span></h3><h4>Manage card</h4><div class="ep-account-grid">${[['Lock your card','If you lock it, your card can’t be used to make purchases until you unlock it.'],['Change your PIN','Choose a new PIN to use for in-store purchases and at ATMs.'],['It’s lost or stolen','We’ll deactivate your missing card and mail you a replacement.']].map(([t,d])=>`<div class="ep-account-item inactive"><strong>${t}</strong><p>${d}</p></div>`).join('')}</div><h4>Account options</h4><div class="ep-account-grid">${[['Daily transaction limits','View how much money you can manage in a 24-hour period.'],['Download a void cheque','Need a void cheque image? Download it here.'],['Order cheques','Use our online partner to order your cheques.'],['Stop a payment','Stop a payment on a single cheque or multiple cheques.'],['Set up CRA deposits','Have your CRA reimbursements deposited directly.'],['OnGuard®','Safeguard your personal information.']].map(([t,d])=>`<div class="ep-account-item inactive"><strong>${t}</strong><p>${d}</p></div>`).join('')}<button class="ep-account-item ep-account-active" type="button" data-ep-action="start"><strong>Upgrade chequing account</strong><p>Get unlimited transactions, better savings and more!</p></button></div></div>`
 }
 function render(scroll=false){
  stage.dataset.screen=screen;stage.innerHTML=screen==='entry'?entryView():screen==='compare'?compareView():screen==='review'?reviewView():screen==='confirmation'?reviewView(true):screen==='finished'?header(3)+`<div class="ep-content ep-finished"><h3>Plan change complete</h3><p>The simulated account upgrade is complete. No real account was changed.</p>${btn('Restart experience','reset','ep-primary')}</div>`:selectView();
  root.querySelectorAll('[data-ep-scenario]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.epScenario===scenario)));status.textContent=screen==='entry'?'Manage account':screen==='compare'?'Comparing plans':screen==='review'?'Step 2: Review your plan':screen==='confirmation'?'Step 3: Confirmation':screen==='finished'?'Simulation complete':'Step 1: Upgrade your account';
  if(scroll){stage.scrollIntoView({block:'start',behavior:'instant'})}
 }
 function openDialog(title,body){dialog.querySelector('h3').textContent=title;details.innerHTML=body;dialog.showModal()}
 root.addEventListener('change',e=>{if(e.target.id==='ep-consent1'||e.target.id==='ep-consent2'){consent1=root.querySelector('#ep-consent1').checked;consent2=root.querySelector('#ep-consent2').checked;stage.querySelector('[data-ep-action="confirm"]').disabled=!(consent1&&consent2)}});
 root.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||b.disabled)return;
  if(b.dataset.epScenario){reset(b.dataset.epScenario);return}
  let a=b.dataset.epAction;if(!a)return;
  if(a==='reset'){reset(scenario);return}
  if(a==='start'){screen='select';selectionPage='select';render(true);return}
  if(a==='choose'){changeSelected(b.dataset.plan);render();stage.querySelector(`[data-ep-action="choose"][data-plan="${selected}"]`)?.focus({preventScroll:true});return}
  if(a==='toggle-current'){showCurrent=!showCurrent;render();stage.querySelector('.ep-current-toggle')?.focus({preventScroll:true});return}
  if(a==='explore'){screen='explore';selectionPage='explore';render(true);return}
  if(a==='compare'){compareTarget=b.dataset.plan===current?(selected|| (scenario==='recommended'?'Premium':'Plus')):b.dataset.plan;returnScreen=screen;screen='compare';render(true);return}
  if(a==='group'){expandedGroups.has(b.dataset.group)?expandedGroups.delete(b.dataset.group):expandedGroups.add(b.dataset.group);render();stage.querySelector(`[data-group="${b.dataset.group}"]`)?.focus({preventScroll:true});return}
  if(a==='back'){if(screen==='compare')screen=returnScreen;else if(screen==='review')screen=selectionPage;else if(screen==='explore'){screen='select';selectionPage='select';changeSelected('Premium')}render(true);return}
  if(a==='continue'){if(screen==='compare'){changeSelected(compareTarget);selectionPage=returnScreen}else selectionPage=screen;if(!selected)return;screen='review';render(true);return}
  if(a==='confirm'&&consent1&&consent2){screen='confirmation';render(true);return}
  if(a==='done'){screen='finished';render(true);return}
  if(a==='exit'){openDialog('Leave this plan change?',`<p>Your selection will not be saved in this simulation.</p><div class="ep-dialog-actions">${btn('KEEP GOING','dismiss','ep-outline')}${btn('LEAVE','leave','ep-primary')}</div>`);return}
  if(a==='leave'){dialog.close();reset(scenario);return}
  if(a==='dismiss'){dialog.close();return}
  if(a==='balance'){openDialog('Minimum monthly balance',`<p>In the original design, the monthly plan fee is waived when the required minimum balance of $${b.dataset.balance} is maintained. This is a portfolio example, not a current bank offer.</p>${btn('GOT IT','dismiss','ep-primary')}`);return}
  if(a==='terms'||a==='privacy'){openDialog(a==='terms'?'Terms & Conditions':'Privacy disclosure and consent',`<p>This is an illustrative version of the disclosure step in the Figma prototype. The original design contains placeholder text; no legal terms are being accepted.</p>${btn('GOT IT','dismiss','ep-primary')}`);return}
  if(a==='fees'){openDialog('Bank plan features and fees',`<p><strong>${selected}</strong> — $${plans[selected].fee} monthly fee</p><ul>${plans[selected].features.map(f=>`<li>${f}</li>`).join('')}</ul><p>Source design sample; not a current product quotation.</p>${btn('GOT IT','dismiss','ep-primary')}`)}
 });
 reset('recommended')
}
export function mountEDBInteractive(article){
 const heading=article?.querySelector('.case-heading'),glance=article?.querySelector('.project-glance');
 if(!heading||!glance||document.getElementById('edb-demo'))return;
 if(new URLSearchParams(location.search).get('project')!=='EDB-Product-Transfer-User-Research')return;
 const stylesheet=document.createElement('link');stylesheet.rel='stylesheet';stylesheet.href=new URL('./demo.css',import.meta.url);document.head.append(stylesheet);
 const cta=document.createElement('div');cta.className='ep-preview-cta';cta.innerHTML='<span>INTERACTIVE PROTOTYPE · 1–2 MIN</span><a href="#edb-demo">Try interactive prototype →</a>';heading.append(cta);
 const section=document.createElement('section');section.id='edb-demo';section.className='ep-demo';section.setAttribute('aria-labelledby','ep-demo-title');
 section.innerHTML=`<div class="ep-demo-intro"><div><p class="ep-eyebrow">INTERACTIVE CASE STUDY</p><h2 id="ep-demo-title">Find the right chequing plan.</h2><p>Compare fees and benefits, explore other plans and complete a simulated plan change. Try the recommended upgrade or start from the account management entry point.</p></div><div class="ep-demo-controls"><div class="ep-scenario-group" role="group" aria-label="Choose an upgrade scenario"><button type="button" data-ep-scenario="recommended" aria-pressed="true">Recommended upgrade</button><button type="button" data-ep-scenario="self" aria-pressed="false">Customer-initiated upgrade</button></div><button type="button" data-ep-action="reset" class="ep-reset">Reset ↺</button></div></div><div class="ep-stage"><div class="ep-screen" aria-label="EDB account plan simulation"></div></div><p class="ep-disclaimer">Portfolio simulation based on the supplied Figma design; illustrative plan details and dates, no live banking connection or account changes.</p><span class="ep-status" aria-live="polite" role="status"></span><dialog class="ep-dialog"><div class="ep-dialog-head"><h3></h3>${btn(ico(icons.close),'dismiss','ep-close','aria-label="Close dialog"')}</div><div class="ep-dialog-body"></div></dialog>`;
 glance.after(section);mountDemo(section)
}
