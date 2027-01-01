const base = new URL('./', import.meta.url);
const assets = {
  "board-components": {
    "original": 1,
    "src": "assets/case-studies/QuickBooks/01-WechatIMG117_1080.jpeg",
    "crop": null,
    "width": 960,
    "height": 1280
  },
  "board-patterns": {
    "original": 2,
    "src": "assets/case-studies/QuickBooks/02-WechatIMG118_848.jpeg",
    "crop": null,
    "width": 848,
    "height": 1427
  },
  "web-home": {
    "original": 3,
    "src": "assets/case-studies/QuickBooks/03-homepage_1440.jpg",
    "crop": [
      0,
      0,
      1440,
      900
    ],
    "width": 1440,
    "height": 900
  },
  "web-product": {
    "original": 4,
    "src": "assets/case-studies/QuickBooks/04-Desktop_opt1-2_1440.png",
    "crop": [
      0,
      0,
      1440,
      1060
    ],
    "width": 1440,
    "height": 1060
  },
  "feature-explorer": {
    "original": 4,
    "src": "assets/case-studies/QuickBooks/04-Desktop_opt1-2_1440.png",
    "crop": [
      150,
      1180,
      1140,
      940
    ],
    "width": 1140,
    "height": 940
  },
  "product-nav": {
    "original": 4,
    "src": "assets/case-studies/QuickBooks/04-Desktop_opt1-2_1440.png",
    "crop": [
      148,
      1040,
      1144,
      108
    ],
    "width": 1144,
    "height": 108
  },
  "product-plans": {
    "original": 4,
    "src": "assets/case-studies/QuickBooks/04-Desktop_opt1-2_1440.png",
    "crop": [
      0,
      2180,
      1440,
      1420
    ],
    "width": 1440,
    "height": 1420
  },
  "support-bolt": {
    "original": 5,
    "src": "assets/case-studies/QuickBooks/05-support_qbo_1440.png",
    "crop": [
      0,
      0,
      1440,
      1050
    ],
    "width": 1440,
    "height": 1050
  },
  "support-retired": {
    "original": 9,
    "src": "assets/case-studies/QuickBooks/09-screencapture-quickbooks-intuit-ca-support-2019-05-21-00_01_46_2880.png",
    "crop": [
      0,
      0,
      2880,
      2100
    ],
    "width": 1440,
    "height": 1050
  },
  "self-employed": {
    "original": 6,
    "src": "assets/case-studies/QuickBooks/06-screencapture-quickbooks-intuit-ca-self-employed-2019-05-20-23_55_24_2880.png",
    "crop": [
      0,
      0,
      2880,
      2500
    ],
    "width": 1440,
    "height": 1250
  },
  "partner": {
    "original": 7,
    "src": "assets/case-studies/QuickBooks/07-screencapture-quickbooks-intuit-ca-partners-multiple-partner-2019-05-20-23_57_37_2880.png",
    "crop": [
      0,
      0,
      2880,
      2400
    ],
    "width": 1440,
    "height": 1200
  },
  "staples": {
    "original": 8,
    "src": "assets/case-studies/QuickBooks/08-screencapture-quickbooks-intuit-ca-oa-staples-qbo-offer-2019-05-21-00_07_24_2880.png",
    "crop": [
      0,
      0,
      2880,
      2400
    ],
    "width": 1440,
    "height": 1200
  },
  "original-1": {
    "original": 1,
    "src": "assets/case-studies/QuickBooks/01-WechatIMG117_1080.jpeg",
    "crop": null,
    "width": 1080,
    "height": 1440
  },
  "original-2": {
    "original": 2,
    "src": "assets/case-studies/QuickBooks/02-WechatIMG118_848.jpeg",
    "crop": null,
    "width": 848,
    "height": 1427
  },
  "original-3": {
    "original": 3,
    "src": "assets/case-studies/QuickBooks/03-homepage_1440.jpg",
    "crop": null,
    "width": 1440,
    "height": 5011
  },
  "original-4": {
    "original": 4,
    "src": "assets/case-studies/QuickBooks/04-Desktop_opt1-2_1440.png",
    "crop": null,
    "width": 1440,
    "height": 7198
  },
  "original-5": {
    "original": 5,
    "src": "assets/case-studies/QuickBooks/05-support_qbo_1440.png",
    "crop": null,
    "width": 1440,
    "height": 2730
  },
  "original-6": {
    "original": 6,
    "src": "assets/case-studies/QuickBooks/06-screencapture-quickbooks-intuit-ca-self-employed-2019-05-20-23_55_24_2880.png",
    "crop": null,
    "width": 2880,
    "height": 8316
  },
  "original-7": {
    "original": 7,
    "src": "assets/case-studies/QuickBooks/07-screencapture-quickbooks-intuit-ca-partners-multiple-partner-2019-05-20-23_57_37_2880.png",
    "crop": null,
    "width": 2880,
    "height": 7662
  },
  "original-8": {
    "original": 8,
    "src": "assets/case-studies/QuickBooks/08-screencapture-quickbooks-intuit-ca-oa-staples-qbo-offer-2019-05-21-00_07_24_2880.png",
    "crop": null,
    "width": 2880,
    "height": 8040
  },
  "original-9": {
    "original": 9,
    "src": "assets/case-studies/QuickBooks/09-screencapture-quickbooks-intuit-ca-support-2019-05-21-00_01_46_2880.png",
    "crop": null,
    "width": 2880,
    "height": 5094
  }
};

export function renderQuickBooks(article, project) {
  const css = document.createElement('link');
  css.rel = 'stylesheet'; css.href = new URL('story.css', base);
  document.head.append(css);
  document.title = 'Intuit — QuickBooks — Wendy Ouyang';
  article.classList.add('qb-case'); article.parentElement.classList.add('qb-main');
  function image(name, alt, caption, cls = '') {
    const asset = assets[name];
    return `<figure class="qb-figure ${cls}"><button class="qb-image" type="button" data-original="${asset.original}" aria-label="Enlarge — ${alt}"><img src="${base}presentation/${name}.webp" alt="${alt}" width="${asset.width}" height="${asset.height}" loading="${name === 'web-product' ? 'eager' : 'lazy'}" decoding="async"><span aria-hidden="true">↗</span></button><figcaption>${caption}</figcaption></figure>`;
  }
  function section(n, label, title, body, cls = '') {
    return `<section class="qb-section ${cls}" id="qb-${n}"><div class="qb-intro"><p class="qb-label">${n} / ${label}</p><h2>${title}</h2></div>${body}</section>`;
  }
  article.innerHTML = `
    <header class="qb-heading"><p class="qb-brand">Intuit — QuickBooks</p>
      <h1>Helping small businesses and accountants discover the right financial tools</h1>
      <p class="qb-tags">Web Experience Design · Information Architecture · User Research · Experimentation</p>
    </header>
    <div class="qb-hero">${image('web-product','QuickBooks product discovery design with a product introduction and customer story','Web design used in the Accountants experiment · Historical design work. Select any image to explore its complete source.')}</div>
    <div class="qb-overview">
      <div><p class="qb-label">Project overview</p><h2>How accountants explored QuickBooks</h2>
        <p>My work at Intuit focused on reimagining the QuickBooks Canada web experience across product discovery, marketing, customer support and promotional campaigns.</p>
        <p>A central initiative was redesigning the QuickBooks Accountants experience, helping prospective customers understand the product, explore its capabilities and see how QuickBooks could support their professional workflows.</p>
        <p>I organized the page around the tasks accountants could perform with QuickBooks.</p></div>
      <aside><p class="qb-label">My role</p><h3>Visual &amp; Interaction Designer — Research and Strategy</h3>
        <p>I contributed to restructuring navigation, designing product discovery experiences, developing prototypes, conducting user interviews, assessing content and aligning page designs with Intuit’s Bolt framework.</p>
        <p>I also participated in Design for Delight (D4D) sessions with our partner agency, bringing design exploration and customer-centered thinking into the broader process.</p>
        <nav aria-label="Case study highlights"><a href="#qb-02">Explore the design ↓</a><a href="#qb-05">Research and experiment outcome ↓</a><a href="#qb-07">Supporting web experiences ↓</a></nav></aside>
    </div>
    ${section('01','The design challenge','From benefits to product features',`
      <p class="qb-lead">The web experience needed to explain more than the benefits of QuickBooks. Accountants also needed to understand how the product worked and how its capabilities related to their daily professional needs.</p>
      <div class="qb-priorities"><div><b>01</b><h3>Simplify navigation</h3><p>Give customers a clear route into the product and its capabilities.</p></div><div><b>02</b><h3>Make the first impression purposeful</h3><p>Connect the product introduction to the next step in learning about it.</p></div><div><b>03</b><h3>Focus learning on features</h3><p>Help customers explore what they can do with QuickBooks.</p></div></div>
      <div class="qb-pair qb-boards">
      ${image('board-components','Whiteboard sketches of content columns, blog modules, video, chat and promotional patterns','Early exploration · Content modules, layout options and development notes.')}
      ${image('board-patterns','Whiteboard sketches of hero layouts, tabs, pricing cards, FAQ and testimonials','Early exploration · Navigation, pricing and content patterns considered together.')}</div>
    `)}
    ${section('02','Information architecture & product discovery','A single page for features and plans',`
      <p class="qb-lead">I restructured navigation to emphasize product features. A dedicated page brought capabilities together, making it easier to learn about the product within one cohesive experience.</p>
      ${image('product-nav','Section navigation for features, pricing, test drive, connected apps, testimonials and resources','A page-level navigation groups the main decisions in the product discovery journey.','qb-nav-detail')}
      <div class="qb-split"><div><h3>From a feature name to an example</h3><p>The feature explorer pairs a list of tasks with a description and a product visual. Customers can move from tracking expenses to organizing receipts or creating invoices within the same section.</p><p>I used content structure and visual hierarchy to connect the capability with what it helps a customer do.</p></div>
      ${image('feature-explorer','Feature navigation beside an expenses explanation and a Profit and Loss example','Feature-led learning · The product example sits beside the explanation.','qb-feature-detail')}</div>
      <div class="qb-split qb-reverse">${image('product-plans','QuickBooks plans compared by features, with a test drive link below','Product comparison · Features and plan differences come together in one place.')}<div><h3>Support the next decision</h3><p>The product page continues from learning about a feature to comparing plans, exploring connected apps and trying a demo. These sections give the customer several ways to investigate the fit.</p></div></div>
      <div class="qb-pair">${image('web-home','QuickBooks homepage design with a product introduction and feature-led content','Homepage exploration · Open the full page to see the complete content sequence.')}${image('original-4','Complete product discovery page with features, plans, integrations, testimonials and resources','Product page exploration · View the complete historical design.','qb-full-preview')}</div>
    `)}
    ${section('03','Research & collaborative design','Research with our agency partner',`
      <p class="qb-lead">I combined research, content assessment and design exploration to connect the web experience with customer needs and Intuit’s broader design standards.</p>
      <dl class="qb-research"><div><dt>SEO assessment</dt><dd>Assess discovery alongside the structure and content of the website.</dd></div><div><dt>Content audit and optimization</dt><dd>Review the existing content and make product information more informative and relevant.</dd></div><div><dt>D4D sessions</dt><dd>Explore the experience with our partner agency through Design for Delight sessions.</dd></div><div><dt>Interactive prototyping</dt><dd>Bring the proposed experience into a form customers could walk through.</dd></div><div><dt>User interviews</dt><dd>Explore the workflows step by step with accountants.</dd></div><div><dt>Bolt migration</dt><dd>Align page designs with shared visual and interaction patterns.</dd></div></dl>
      <p class="qb-secondary">The whiteboard photographs document design exploration and implementation considerations. They are presented as working artifacts.</p>
    `)}
    ${section('04','Prototype validation','Five prototype walkthroughs',`
      <div class="qb-validation"><div class="qb-stat"><strong>5</strong><span>accountants</span><p>Prototype-based interviews and workflow walkthroughs.</p></div><div><p class="qb-lead">I walked through the proposed workflows step by step with each participant.</p><p>The interviews took place before the live experiment.</p></div></div>
    `)}
    ${section('05','Experimentation & business impact','The Accountants page was approved',`
      <p class="qb-lead">The redesigned end-to-end experience entered a live, full-traffic A/B test against the existing QuickBooks website experience.</p>
      <div class="qb-outcomes"><div class="qb-stat"><strong>5</strong><span>accountants</span><p>Prototype-based research participants.</p></div><div class="qb-stat"><strong>3</strong><span>weeks</span><p>Time into the planned three-month experiment when sufficient performance evidence was available.</p></div><div class="qb-stat qb-approved"><strong>Approved</strong><span>as the new page</span><p>The redesigned experience was approved as the new QuickBooks Accountants page.</p></div></div>
      <p>After three weeks, the available data showed that the new experience was outperforming the control beyond expectations. That evidence supported approval of the redesigned page.</p>

    `,'qb-impact')}
    ${section('06','Designing within the Bolt framework','Applying Bolt to customer support',`
      <p class="qb-lead">I migrated page designs to Intuit’s Bolt framework, balancing each page’s purpose with consistent visual and interaction patterns across the website.</p>
      <p class="qb-body">The Support redesign shows how that approach adapts to a different task. The earlier page introduces resource categories beneath a large banner. The Bolt-based page puts product selection above direct paths to help articles, video tutorials, community answers and contact options.</p>
      <div class="qb-pair qb-support">${image('support-retired','Retired QuickBooks Support page with a green support hero and resource categories','Before · Retired Support page')}${image('support-bolt','Bolt-based QuickBooks Support page with product tabs and four support paths','After · Bolt-based Support design')}</div>
    `)}
    ${section('07','Supporting web experiences & campaigns','Self-Employed, partners and retail offers',`
      <p class="qb-lead">Beyond Accountants, I worked on pages for different audiences, support needs and promotional contexts. The shared patterns adapted to the purpose of each page.</p>
      <div class="qb-supporting">
        <div><p class="qb-label">Customer Support</p><h3>Choose a product. Find a way forward.</h3><p>The comparison above shows the move to Bolt. Open either image to inspect the entire page, including the learning and additional resource sections.</p><a href="#qb-06">Compare the support pages ↑</a></div>
        <div><p class="qb-label">QuickBooks Self-Employed</p><h3>A distinct audience and product</h3>${image('self-employed','Self-Employed page with receipts, product features, pricing and tax offers','Historical design · A page for independent contractors, freelancers and sole proprietors.')}<p>The product demonstration, plan and tax offer are organized around the Self-Employed audience.</p></div>
        <div><p class="qb-label">Partner experiences</p><h3>Product choice within a partner offer</h3>${image('partner','QuickBooks partner offer page with a customer photo and product comparison','Historical design · Partner offer and product comparison.')}<p>The partner experience combines an offer with a comparison of QuickBooks plans, using familiar feature and pricing patterns.</p></div>
        <div><p class="qb-label">Promotional campaigns</p><h3>QuickBooks meets Staples</h3>${image('staples','Staples QuickBooks offer page with joint branding and a pricing comparison','Historical design · Retail partnership offer.')}<p>Staples branding and the promotional offer frame the same product selection task in a retail partnership context.</p></div>
      </div>
      <p class="qb-secondary">These are original historical designs. Current QuickBooks pages may have been replaced or redirected and do not represent the work shown here. Prices and offers belong to the archived screenshots.</p>
    `)}
    ${section('08','Project reflection','What the two tests showed',`
      <p class="qb-lead">The interviews let me walk through the proposed experience with accountants. The live test showed how the full page performed against the existing site.</p>

      <p class="qb-body">The supporting pages show how the same attention to product discovery can adapt to customer support, a different product audience and commercial partnerships.</p>
      <a href="#case-study">Back to top ↑</a>
    `,'qb-reflection')}`;

  const dialog = document.createElement('dialog');
  dialog.className = 'qb-viewer';
  dialog.setAttribute('aria-labelledby','qb-viewer-title');
  dialog.innerHTML = '<header><p id="qb-viewer-title"></p><div><a target="_blank" rel="noopener">Original source image ↗</a><button class="qb-fit" type="button" aria-pressed="false">Fit width</button><form method="dialog"><button autofocus>Close ×</button></form></div></header><div class="qb-view-scroll" tabindex="0"><img alt=""></div>';
  document.body.append(dialog);
  const fullImage = dialog.querySelector('img');
  const fitButton = dialog.querySelector('.qb-fit');
  fitButton.addEventListener('click',()=>{
    const fit = fitButton.getAttribute('aria-pressed') !== 'true';
    fitButton.setAttribute('aria-pressed',String(fit)); dialog.classList.toggle('qb-fit-width',fit);
    fitButton.textContent = fit ? 'Actual size' : 'Fit width';
  });
  dialog.addEventListener('click',e=>{if(e.target === dialog) dialog.close()});
  article.addEventListener('click',e=>{
    const button = e.target.closest('[data-original]');
    if (!button) return;
    const index = Number(button.dataset.original);
    const original = project.images[index-1];
    fullImage.src = new URL('presentation/original-'+index+'.webp',base);
    fullImage.alt = button.querySelector('img').alt;
    fullImage.width = original.width; fullImage.height = original.height;
    dialog.querySelector('a').href = original.src;
    dialog.querySelector('#qb-viewer-title').textContent = button.closest('figure').querySelector('figcaption').textContent;
    dialog.classList.remove('qb-fit-width');fitButton.setAttribute('aria-pressed','false');fitButton.textContent='Fit width';
    dialog.showModal(); dialog.querySelector('.qb-view-scroll').scrollTo(0,0);
  });
}
