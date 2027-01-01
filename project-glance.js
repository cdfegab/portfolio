const summaries = {
  'Problem-Loan-Management-Application': [
    'Loan teams had to follow financial data across four levels of a loan record. Entering the same recovery assumptions for each availment added work before approval.',
    'I mapped the approval paths and designed the recovery, collateral and adjustment screens. Business analysts and developers helped me translate the financial rules into editable fields and validation.',
    'I moved shared inputs to the connection level and kept allocation percentages beside each availment. Reviewers could check a single recovery schedule and still see where each amount went.',
    'Scotiabank launched PLM on its internal banking platform. Teams now have a common workspace for recovery allocations and approval decisions.'
  ],
  'fund-tracker': [
    'Banking teams worked agent by agent, and GRM reviewers exported two sets of records to compare changes in Excel. Even finding the right fund could mean repeating a search.',
    'As sole Product Designer, I built the redesign from the ground up: mapping both teams’ workflows, restructuring the information architecture, defining interactions and building high-fidelity prototypes in collaboration with business stakeholders and engineers.',
    'I proposed searching across agents in Fund and Attributes while keeping Limits, Tenor and MRP processing scoped to one agent. That widened discovery within the existing processing rules.',
    'The redesign proposes saved filters, clearer statuses and easier access to history. Approval and release status remain unconfirmed.'
  ],
  'EDB-Product-Transfer-User-Research': [
    'Customers rarely change account plans. To do it independently, they needed to weigh monthly fees against benefits and understand when the new plan would take effect.',
    'I led journey design, synthesized the research and prototyped mobile and desktop flows from account entry points through confirmation.',
    'I kept the full feature comparison available alongside brief plan summaries. On phones, customers could expand their current plan and compare two values under each feature label.',
    'In moderated prototype testing with 10 participants, people used the comparison to weigh trade-offs and navigated the upgrade flow on mobile and desktop. Some tested only one platform.'
  ],
  'CIBC-Virtual-assistant-digital-callback': [
    'Clients waited on hold for an agent. A scheduled callback would let them choose a time later that day or within the next three days.',
    'I mapped the handoff from the Virtual Assistant to the contact centre and designed the scheduling, confirmation and error states.',
    'I kept new requests short while giving clients with a booking a way to view, reschedule or cancel it. I mapped duplicate requests separately so the flow could account for an existing booking.',
    'I delivered wireframes and final screens. The team set targets of 10% lower bounce, 5% higher task completion and under 15 seconds on the page. Post-launch results are unavailable.'
  ],
  'CIBC-ATM-Design-Library': [
    'ATM designs lived in separate files. Teams recreated controls for each flow, leaving customers with inconsistent buttons and interactions.',
    'I led ATM design, audited the screens and documented component behaviour with product and development teams for the shared Tetris library.',
    'Older machines limited contrast and relied on keyboard input. I specified button and link states across the library so teams could distinguish available, pressed and disabled controls consistently.',
    'The team consolidated reusable controls and documented their states. Designers and developers gained a shared reference for accessibility, handoff and onboarding.'
  ],
  'CIBC-Aventura-Rewards-Hub': [
    'Aventura cardholders needed a way to check their balance, combine points across accounts and choose how to redeem them while keeping card benefits accessible.',
    'The project documents UX and visual design across three screen sizes. My individual responsibilities need confirmation.',
    'The design puts the balance and redemption options first and gives card benefits a separate tab. This keeps the two tasks distinct on smaller screens.',
    'The designs cover mobile, tablet and desktop layouts with paths for travel, gift cards, bill payments and shopping. Release and usage results remain unconfirmed.'
  ],
  'CIBC-Investor-s-Edge-projects': [
    'Investors had to navigate complex trading and account management screens to place orders, check their status and move cash.',
    'As sole designer, I mapped journeys, built high-fidelity wireframes, tested usability and supported QA across trading, transfers, order status and GICs.',
    'I kept the desktop order table for scanning across columns and grouped each order into a vertical block on mobile. That let the same details fit a narrower screen.',
    'The redesign produced responsive trading screens using the Tetris library and WCAG 2.0 AA guidance. The project records usability testing but gives no test results or release date.'
  ],
  QuickBooks: [
    'Accountants could read about QuickBooks benefits but needed concrete examples to judge whether the product fit their daily work.',
    'I restructured navigation, designed the product discovery experience and walked five accountants through the prototype. I also worked with our agency partner on design exploration.',
    'I brought feature explanations, product examples and plan comparisons onto one page. Accountants could explore a task and then compare plans without switching pages.',
    'After three weeks of a planned three-month A/B test, the redesign was outperforming the existing experience. The team approved it as the new QuickBooks Accountants page.'
  ],
  'iPad-Weather-app-redesigned': [
    'The iPad overview needed to show longer forecasts while keeping reports and local conditions easy to find.',
    'I redesigned the overview and navigation in Sketch, including the forecast layout, report placement and photo gallery.',
    'I kept hourly, 36-hour and 14-day forecasts on the overview and moved Charts and Nearby Locations into the drawer. Reports stayed within reach at the top right.',
    'The revised overview shows all three forecast ranges together. The designs also include local weather photos, personalized updates and 3D Touch support.'
  ],
  'The-Weather-Network-Mobile-Experience': [
    'Android users needed access to forecasts, reports and video. A separate advertising concept had to give a sponsor space on the splash screen while keeping the app recognizable.',
    'I redesigned Android features including video, UV and allergy reports and custom notifications. I also explored the Premium Takeover and video upload concepts.',
    'For the takeover, I used the client’s artwork as the weather background to preserve the prominence of The Weather Network brand.',
    'The Android showcase demonstrates the forecast and reporting experience. The takeover and video upload designs are concepts with no documented engagement results.'
  ]
};

const questions = [
  'What was broken?',
  'What did I personally own?',
  'What difficult decision did I make?',
  'What changed as a result?'
];

export function addProjectGlance(article, slug) {
  const answers = summaries[slug];
  if (!answers) return;
  const section = document.createElement('section');
  section.className = 'project-glance';
  section.setAttribute('aria-labelledby', 'glance-heading');
  const title = document.createElement('h2');
  title.id = 'glance-heading';
  title.textContent = 'Project at a glance';
  const list = document.createElement('dl');
  questions.forEach((question, index) => {
    const row = document.createElement('div');
    const term = document.createElement('dt');
    const answer = document.createElement('dd');
    term.textContent = question;
    answer.textContent = answers[index];
    row.append(term, answer);
    list.append(row);
  });
  section.append(title, list);
  const notice = article.querySelector('.ft-heading .ft-notice');
  if (notice) notice.before(section);
  else article.querySelector('.case-heading, .qb-heading').after(section);
}
