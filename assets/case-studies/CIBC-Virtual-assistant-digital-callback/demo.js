const dir=new URL('./demo-assets/',import.meta.url).href;
const icon=(file,cls='')=>`<img src="${dir+file}.svg" alt="" class="${cls}" draggable="false">`;
const files={va:'6c6c8037364fa32d',small:'2e078e9b61dc9d31',phone:'07772df9754912b5',receiver:'52d3c32fff5f9f08',rep:'12519a23ab441833',success:'0009eecbed6d0093',info:'3393ad36c7df1dee',close:'310bc21ece73a919',chatclose:'154983d2d28e3ce6',send:'e5e2dbe51991f4e3',edit:'d61a20c7c546484e',trash:'a63e2acd4e1ae64d',chevron:'500563c70cdb703e'};
const topic='Replace damaged credit card',other='Close RRSP',originalOther='Close mutual fund account RRSP';
const phoneNumber='647-555-0100';
const dates=['Wednesday, February 21, 2024','Thursday, February 22, 2024','Friday, February 23, 2024','Saturday, February 24, 2024','Sunday, February 25, 2024','Monday, February 26, 2024','Tuesday, February 27, 2024'];
const hours=Array.from({length:32},(_,i)=>{const m=9*60+i*15;return `${Math.floor(m/60)%12||12}:${String(m%60).padStart(2,'0')} ${m<720?'am':'pm'} EST`});
const available=day=>day===2||day===3||day===4?[]:day===1?['10:00 am EST','10:45 am EST','11:30 am EST','11:45 am EST','2:00 pm EST','2:15 pm EST']:hours;
const btn=(label,action,cls='',extra='')=>`<button type="button" class="cb-btn ${cls}" data-action="${action}" ${extra}>${label}</button>`;
function init(root){
 let scenario='schedule',view='chat',day=0,selected='',expanded=false,card='',booking=null,mode='new',completeKind='',cancelled=false,modal=false;
 const stage=root.querySelector('.cb-stage'),phone=root.querySelector('.cb-phone'),phoneBody=root.querySelector('.cb-phone-body'),head=root.querySelector('.cb-head'),footer=root.querySelector('.cb-phone-footer'),live=root.querySelector('.cb-live');
 const title=(name,copy='',success=false)=>`<div class="cb-intro">${success?`<span class="cb-success-icon">${icon(files.success)}</span>`:`<span class="cb-contact-icon">${icon(files.phone,'cb-icon-bg')}${icon(files.receiver,'cb-receiver')}${icon(files.rep,'cb-rep')}</span>`}<h3>${name}</h3>${copy?`<p>${copy}</p>`:''}</div>`;
 const row=(label,value)=>`<div class="cb-detail-row"><span>${label}</span><strong>${value}</strong></div>`;
 const note=()=>`<div class="cb-info">${icon(files.info)}<span>Callbacks are made to your phone number on file. To receive your call at a different number, close this scheduler and update your contact information before returning to the Virtual Assistant to schedule a callback.</span></div>`;
 const dt=(d,t)=>`${dates[d]}<br>${t}`;
 const bookingTopics=()=>booking?.topics.length>1?`<ul>${booking.topics.map((t,i)=>`<li>${t}${completeKind==='append'&&i===1?' <span class="cb-new">New</span>':''}</li>`).join('')}</ul>`:(booking?.topics[0]||topic);
 function details({dateLabel='',filled=false,topics=topic,showPhone=true}={}){
 return `<section class="cb-block"><h4>Call details</h4><div class="cb-details ${filled?'filled':''}">${row('Topic',topics)}${dateLabel&&booking?row(dateLabel,dt(booking.day,booking.time)):''}${showPhone?row('Phone number',phoneNumber)+note():''}</div></section>`
 }
 function reset(s){scenario=s;day=0;expanded=false;selected='';card='';completeKind='';cancelled=false;modal=false;mode='new';booking=s==='reschedule'?{day:0,time:'10:00 am EST',topics:[topic]}:s==='append'?{day:0,time:'4:00 pm EST',topics:[originalOther]}:null;view=s==='reschedule'?'list':'chat';render(true)}
 const bubble=(content,user=false)=>user?`<div class="cb-message user"><span>${content}</span></div>`:`<div class="cb-message bot">${icon(files.small)}<span>${content}</span></div>`;
 function renderChat(){
  const appended=scenario==='append', issue=appended?other:topic, finished=view==='chat-done';
  return `<div class="cb-chat"><div class="cb-chat-welcome">${icon(files.va)}<p>I’m CIBC’s Virtual Assistant. I’m here to help!</p></div>
  ${bubble('Hi, what can I help you with?')}${bubble('Live Agent',true)}${bubble('What kind of issue would you like assistance with?')}${bubble(issue,true)}
  ${bubble(appended||finished?'At the moment, the wait time for a live agent is ~15 minutes. Would you like us to connect you to an agent now or schedule a call back?':'If your debit card is lost, stolen, or held by an ATM, please notify CIBC immediately by visiting the nearest CIBC Banking Centre, chatting with a live agent, scheduling a callback with us, or by giving us a call at 1-514-861-9898.')}
  ${finished?`${bubble('Schedule a call back',true)}<div class="cb-complete-chat"><span>Request Callback</span><div>${icon(files.success)}<span><b>Completed</b><br>The scheduler has closed</span></div></div>`:''}
  <div class="cb-suggestions">${btn(finished?'View scheduled callbacks':'Chat to an agent',finished?'view-list':'agent','cb-chip',finished?'':'disabled title="Not part of this demo"')}${btn('Schedule a call back','start','cb-chip')}${!appended&&!finished?btn('View scheduled callbacks','view-list','cb-chip'):''}</div></div>`;
 }
 function renderTimes(){
  const list=available(day).filter(t=>mode!=='reschedule'||!booking||day!==booking.day||t!==booking.time);
  return `${title(mode==='reschedule'?'Reschedule your callback':'Request a time for us to call')}${details({dateLabel:mode==='reschedule'?'Original date and time':'',topics:mode==='reschedule'?bookingTopics():topic})}
  <section class="cb-block"><h4>Available callback times</h4><p class="cb-muted">You can request a callback up to 7 days out. Times are displayed in eastern standard time.</p><div class="cb-slots"><strong class="cb-day">${dates[day]}</strong>${list.length?`<div class="cb-timegrid">${list.slice(0,expanded?list.length:6).map(t=>btn(t,'slot','cb-pill'+(t===selected?' selected':''),`data-time="${t}" aria-pressed="${t===selected}"`)).join('')}</div>${list.length>6?btn(expanded?'Show fewer':'Show more','toggle-times','cb-text'):''}`:'<p class="cb-empty">No times are available. Please try another day.</p>'}<div class="cb-days">${day>0?btn('Previous day','previous','cb-tertiary'):'<span></span>'}${day<dates.length-1?btn('Next day','next','cb-tertiary'):''}</div></div></section>`
 }
 function renderList(){
 return `${title('Your callback requests',cancelled?'':'Times are displayed in eastern standard time.')}${cancelled?'<div class="cb-cancel-notice">✓ &nbsp; Your callback request has been cancelled.</div>':''}<section class="cb-block cb-list"><h4>UPCOMING CALLS (${booking?1:0})</h4>${booking?`<div class="cb-details filled"><strong>${dt(booking.day,booking.time)}</strong><hr><ul>${booking.topics.map(t=>`<li>${t}</li>`).join('')}</ul><div class="cb-list-actions">${btn(icon(files.edit)+'Reschedule','reschedule','cb-tertiary')}${btn(icon(files.trash)+'Cancel','cancel','cb-tertiary')}</div></div><p class="cb-muted cb-list-note">Callbacks are made to your phone number on file. If the phone number you’ve scheduled a callback for has changed, cancel the callback. Then, update your contact information before returning to the Virtual Assistant to schedule a new callback.</p>`:'<p>You have no calls scheduled to your primary phone number on file.</p>'}</section>`
 }
 function render(scrollTop=false,focusSlot=false){
  const chat=view==='chat'||view==='chat-done';
  head.classList.toggle('cb-chat-head',chat);
  head.innerHTML=`<div class="cb-status">${icon('3aca05ebfd08aac2')}<div class="cb-status-right">${icon('c7a28b05d9786d24')}${icon('4409a0b89515f971')}<span class="cb-battery">${icon('24e05de085acbd7e')}${icon('e53d11457980ac21','cb-battery-fill')}${icon('ad3eed6afa00f9e1','cb-battery-tip')}</span></div></div><div class="cb-nav">${btn(icon(files.close),'close','cb-close','aria-label="Close scheduler"')}<span>${chat||(view==='list'&&!cancelled)?'Chat With Us':'Schedule a callback'}</span><span></span></div>`;
  let html='',actions='';
  if(chat){html=renderChat();actions=`<div class="cb-input"><input type="text" placeholder="Type message" aria-label="Chat message" disabled>${btn(icon(files.send),'send','cb-send','aria-label="Send message" disabled')}</div>`}
  else if(view==='card'){html=`${title('Confirm your card')}${details({showPhone:false})}<section class="cb-block cb-card-select"><label for="cb-card">Select the card the call is about ${icon('da18cdf6a1f4aa64')}</label><select id="cb-card"><option value="">Select a card</option><option value="Visa ending in 0123" ${card?'selected':''}>Visa ending in 0123</option><option value="Mastercard ending in 0456">Mastercard ending in 0456</option></select></section>`;actions=btn('Request a callback','card-next','cb-primary',card?'':'disabled')}
  else if(view==='times'){html=renderTimes();actions=btn(mode==='reschedule'?'Request new time':'Request a callback','confirm-time','cb-primary',selected?'':'disabled')}
  else if(view==='confirm'){let copy=completeKind==='reschedule'?'We’ve rescheduled your callback. If you need to change this callback later, ask the Virtual Assistant to view or modify your upcoming calls.':completeKind==='append'?'Based on your reason for contacting us, we’ve added another topic to the callback you already scheduled. If you need to change this callback later, ask the Virtual Assistant to view or modify your upcoming calls.':'We’ll call you at the time and phone number you requested. If you need to change this callback later, ask the Virtual Assistant to view or modify your upcoming calls.';html=title('Callback confirmed',copy,true)+details({filled:true,dateLabel:'Date and time',topics:bookingTopics()});actions=btn('Close scheduler','close','cb-primary')+btn('View and modify calls','view-list','cb-secondary')}
  else if(view==='list'){html=renderList();actions=btn('Close scheduler','close','cb-primary')}
  else if(view==='append'){html=`${title('Discuss on your upcoming call','You’ve already requested a callback for a related topic. You can also discuss your current concern on the same call.')}<section class="cb-block"><h4>Add a topic</h4><div class="cb-details filled">${row('New topic',other)}</div></section><section class="cb-block"><h4>Scheduled call details</h4><div class="cb-details">${row('Other topics',originalOther)}${row('Date and time',dt(booking.day,booking.time))}</div></section>`;actions=btn('Confirm','confirm-append','cb-primary')+btn('Close scheduler','close','cb-secondary')}
  phoneBody.classList.toggle('chat',chat);phoneBody.innerHTML=html;footer.innerHTML=actions;footer.classList.toggle('chat',chat);
  if(view==='card'&&card)phoneBody.querySelector('select').value=card;
  if(scrollTop)phoneBody.scrollTop=chat?phoneBody.scrollHeight:0;
  if(focusSlot)phoneBody.querySelector('.cb-pill.selected')?.focus({preventScroll:true});
  root.querySelectorAll('[data-scenario]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.scenario===scenario)));
  root.querySelector('.cb-scenario-note').textContent=scenario==='schedule'?'Choose a time, check other days, then confirm.':scenario==='reschedule'?'Change or cancel the callback already on file.':'Add a related concern to an existing callback instead of creating a duplicate.';
  stage.dataset.view=view;live.textContent=view==='confirm'?'Callback confirmed':view==='list'?'Callback requests':view==='times'?'Available callback times':view==='append'?'Discuss on your upcoming call':'Virtual Assistant';
 }
 root.addEventListener('change',e=>{if(e.target.id==='cb-card'){card=e.target.value;footer.querySelector('button').disabled=!card}});
 root.addEventListener('click',e=>{
  let b=e.target.closest('button');if(!b||b.disabled)return;
  if(b.dataset.scenario){reset(b.dataset.scenario);return}
  let a=b.dataset.action;if(!a)return;
  if(a==='reset'){reset(scenario);return}
  if(a==='start'){view=scenario==='append'&&booking?(booking.topics.includes(other)?'list':'append'):'card';mode='new';day=0;selected='';expanded=false;render(true);return}
  if(a==='card-next'){if(card){view='times';render(true)}return}
  if(a==='slot'){selected=b.dataset.time;render(false,true);return}
  if(a==='toggle-times'){expanded=!expanded;render();phoneBody.querySelector('.cb-text')?.focus({preventScroll:true});return}
  if(a==='previous'||a==='next'){day+=a==='next'?1:-1;selected='';expanded=false;render();phoneBody.querySelector('.cb-day')?.scrollIntoView({block:'nearest'});return}
  if(a==='confirm-time'&&selected){booking={day,time:selected,topics:mode==='reschedule'?booking.topics:[topic]};completeKind=mode;view='confirm';render(true);return}
  if(a==='confirm-append'&&booking){booking.topics=[...new Set([...booking.topics,other])];completeKind='append';view='confirm';render(true);return}
  if(a==='view-list'){view='list';cancelled=false;render(true);return}
  if(a==='reschedule'&&booking){view='times';mode='reschedule';day=booking.day;selected='';expanded=false;render(true);return}
  if(a==='cancel'){const dialog=root.querySelector('.cb-cancel-dialog');dialog.showModal();return}
  if(a==='no-cancel'){root.querySelector('.cb-cancel-dialog').close();return}
  if(a==='yes-cancel'){root.querySelector('.cb-cancel-dialog').close();booking=null;cancelled=true;render(true);return}
  if(a==='close'){view=booking?'chat-done':'chat';render(true);return}
 });
 reset('schedule');
}
export function mountCallbackDemo(article){
 const glance=article?.querySelector('.project-glance'),heading=article?.querySelector('.case-heading');
 if(!glance||!heading||document.querySelector('#callback-demo'))return;
 if(new URLSearchParams(location.search).get('project')!=='CIBC-Virtual-assistant-digital-callback')return;
 const stylesheet=document.createElement('link');stylesheet.rel='stylesheet';stylesheet.href=new URL('./demo.css',import.meta.url);document.head.append(stylesheet);
 const link=document.createElement('div');link.className='cb-preview-cta';link.innerHTML='<span>INTERACTIVE PROTOTYPE · 1–2 MIN</span><a href="#callback-demo">Try interactive prototype →</a>';heading.append(link);
 const section=document.createElement('section');section.id='callback-demo';section.className='cb-demo';section.setAttribute('aria-labelledby','cb-demo-title');section.innerHTML=`<div class="cb-explanation"><p class="cb-eyebrow">INTERACTIVE CASE STUDY</p><h2 id="cb-demo-title">A better alternative to waiting on hold.</h2><p>Explore the callback experience from the Virtual Assistant. Schedule a call, change an existing request or add a related topic to the same appointment.</p><div class="cb-scenario-group" role="group" aria-label="Choose a scenario"><button type="button" data-scenario="schedule" aria-pressed="true"><span>01</span> Schedule a callback</button><button type="button" data-scenario="reschedule" aria-pressed="false"><span>02</span> View or modify a callback</button><button type="button" data-scenario="append" aria-pressed="false"><span>03</span> Add a related topic</button></div><p class="cb-scenario-note"></p><button type="button" class="cb-reset" data-action="reset">Reset scenario ↺</button><p class="cb-disclaimer">Portfolio simulation based on the original Figma prototype. Sample dates and fictional account information. No real callback is requested.</p></div>
 <div class="cb-stage"><div class="cb-phone" aria-label="CIBC Virtual Assistant simulation"><div class="cb-head"></div><div class="cb-phone-body"></div><div class="cb-phone-footer"></div></div></div><p class="cb-live" role="status" aria-live="polite"></p><dialog class="cb-cancel-dialog"><h3>Confirm cancellation</h3><p>Are you sure you want to cancel this callback?</p>${btn('Yes, cancel','yes-cancel','cb-primary')}${btn('No, go back','no-cancel','cb-secondary')}</dialog>`;
 glance.after(section);init(section);
}
