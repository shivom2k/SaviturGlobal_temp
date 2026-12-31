

'use strict';
// Single edit point for approved contact details and the optional form receiver.
const CONFIG = Object.freeze({
  businessEmail: 'info@saviturglobal.in',
  address: 'Ludhiana, Punjab, India',
  linkedin: 'https://www.linkedin.com/in/ca-neha-bb06b2134/',
  testimonialPost: 'https://www.linkedin.com/feed/update/urn:li:activity:7471247631944421376'
});
// Both forms submit to Web3Forms; each form has its own access key in the HTML.
const FORM_ENDPOINT = 'https://api.web3forms.com/submit';
const CAREERS_FORM_ENDPOINT = 'https://api.web3forms.com/submit';
const EMBEDDED_ASSETS = Object.freeze({"industry.webp":"/assets/industry.webp","career.webp":"/assets/career.webp","office.webp":"/assets/office.webp","harbour.webp":"/assets/harbour.webp","operations.webp":"/assets/operations.webp","staircase.webp":"/assets/staircase.webp","consultation.webp":"/assets/consultation.webp","people.webp":"/assets/people.webp","bridge.webp":"/assets/bridge.webp","tower.webp":"/assets/tower.webp","team.webp":"/assets/team.webp","banner-about.jpg":"/assets/banner-about.webp","banner-risk.jpg":"/assets/banner-risk.webp","client-words.png":"/assets/client-words.webp","hero-infrastructure.jpg":"/assets/hero-infrastructure.webp","hero-risk.jpg":"/assets/hero-risk.webp","neha-chawla.jpg":"/assets/neha-chawla.webp","practice-infrastructure.jpg":"/assets/practice-infrastructure.webp","practice-risk.jpg":"/assets/practice-risk.webp","recognition-certificate.jpg":"/assets/recognition-certificate.webp","savitur-logo.png":"/assets/savitur-logo.webp","careers-banner.webp":"/assets/careers-banner.webp"});
const assetUrl = filename => EMBEDDED_ASSETS[filename] || '';
const routes = {
  '/': { title:"Business Advisory & Consulting Firm | Savitur Global", description:"Savitur Global supports governance, risk assessment, process improvement and infrastructure planning with practical, evidence-led business advisory services." },
  '/about-us/': { title:"About Savitur Global | Chartered Accountant-Led Advisory", description:"Discover Savitur Global's story, from CA Neha Chawla's professional journey to a multidisciplinary advisory firm established in Ludhiana in August 2023." },
  '/risk-business-advisory/': { title:"Risk & Business Advisory Services | Savitur Global", description:"Explore internal audit, risk assessment, financial controls, business process improvement, ERP/SAP support and forensic investigations with Savitur Global." },
  '/government-infrastructure-advisory/': { title:"Government & Infrastructure Advisory | Savitur Global", description:"Plan infrastructure projects with Savitur's support for DPR preparation, financial modelling, government schemes, bank appraisal and grant documentation." },
  '/industries/': { title:"Industries We Serve | Business Advisory | Savitur Global", description:"See how Savitur approaches business risks, controls and project needs in textiles, automotive, food processing, construction and financial services sectors." },
  '/careers/': { title:"Careers at Savitur Global | Build Your Advisory Career", description:"Find out what Savitur Global values in advisory professionals: independent thinking, ownership and continuous learning. Learn how to submit your interest." },
  '/contact-us/': { title:"Contact Savitur Global | Advisory Enquiries in Ludhiana", description:"Contact Savitur Global in Ludhiana about Risk & Business Advisory or Government & Infrastructure Advisory. Share your business concern or project enquiry." }
};
const iconPaths={
  arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
  left:'<path d="m15 18-6-6 6-6"/>',right:'<path d="m9 18 6-6-6-6"/>',up:'<path d="m6 14 6-6 6 6"/>',chevron:'<path d="m6 9 6 6 6-6"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',close:'<path d="m5 5 14 14M19 5 5 19"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  magnify:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  shield:'<path d="M12 2 20 5v6c0 5-3 8-8 11-5-3-8-6-8-11V5z"/><path d="m8.6 12 2.2 2.2 4.7-4.7"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  layers:'<rect x="3" y="3" width="18" height="6" rx="1"/><path d="M5 12h14M5 16h14M5 20h14"/>',
  users:'<circle cx="9" cy="8" r="3"/><path d="M2 20v-2a7 7 0 0 1 14 0v2H2zM17 6a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5"/>',
  document:'<path d="M6 2h8l5 5v15H6z"/><path d="M14 2v6h5M9 13h7M9 17h7"/>',
  chart:'<path d="M4 20V4M4 20h17M8 16l4-5 3 2 5-7"/>',
  puzzle:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 3v6a2 2 0 1 1 0 4v8M3 12h6a2 2 0 1 1 4 0h8"/>',
  branch:'<rect x="3" y="3" width="7" height="6" rx="1"/><rect x="14" y="3" width="7" height="6" rx="1"/><rect x="9" y="15" width="7" height="6" rx="1"/><path d="M6.5 9v3h6v3M17.5 9v3h-5"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  clipboard:'<rect x="5" y="5" width="14" height="17" rx="2"/><rect x="9" y="2" width="6" height="5" rx="1"/><path d="M9 12h6M9 16h6"/>',
  briefcase:'<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M9 7V4h6v3M3 13h18"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 4 6 4 9s-1 6-4 9c-3-3-4-6-4-9s1-6 4-9"/>',
  compass:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2.4 5.2-4.6 1.8 2.2-4.9z"/>',
  building:'<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h2m2 0h2M9 11h2m2 0h2M9 15h2m2 0h2M11 21v-3h2v3"/>',
  light:'<path d="M9 18h6m-5 3h4M8 15a7 7 0 1 1 8 0l-1 3H9z"/>',
  sliders:'<path d="M4 5h16M4 12h16M4 19h16"/><circle cx="9" cy="5" r="2" fill="currentColor" stroke="white"/><circle cx="16" cy="12" r="2" fill="currentColor" stroke="white"/><circle cx="10" cy="19" r="2" fill="currentColor" stroke="white"/>',
  folder:'<path d="M3 6h7l2 3h9v11H3z"/>',
  network:'<circle cx="12" cy="4" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="M12 6v7M12 13l-7 4M12 13l7 4"/>'
};
const icon=(name,extra='')=>`<svg class="line-icon ${extra}" viewBox="0 0 24 24" aria-hidden="true" focusable="false" stroke="currentColor" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${iconPaths[name]||iconPaths.document}</svg>`;
const arrow=()=>icon('arrow');
const cta=(label,service='',otherClass='')=>`<a href="/contact-us/" class="btn ${otherClass}" ${service?`data-prefill="${service}"`:''}>${label} ${arrow()}</a>`;
const link=(label,path,otherClass='')=>`<a class="text-link ${otherClass}" href="${path}">${label} ${arrow()}</a>`;
const head=(title,description)=>`<div class="section-head reveal"><div class="accent-line"></div><h2>${title}</h2>${description?`<p class="section-intro">${description}</p>`:''}</div>`;
const wrap=(classes,content)=>`<section class="section ${classes||''}"><div class="container">${content}</div></section>`;
function pageHero({eyebrow,title,description,photo,button='',service='',taglineBefore=true}){
  return `<section class="page-hero page-hero--photo"><div class="page-hero__image"><img src="${assetUrl(photo)}" alt="" fetchpriority="high"></div><div class="page-hero__inner container"><div class="small-label">${eyebrow}</div><h1>${title}</h1>${taglineBefore?'<div class="tagline">Let\'s Build Stronger, Smarter Businesses Together.</div>':''}${description?`<p>${description}</p>`:''}${!taglineBefore?'<div class="tagline">Let\'s Build Stronger, Smarter Businesses Together.</div>':''}${button?cta(button,service):''}</div></section>`;
}
const card=(number,title,content,iconName='document')=>`<article class="card reveal"><div class="card-number">${number}</div><div class="icon-frame">${icon(iconName)}</div><h3>${title}</h3><p>${content}</p></article>`;
const textCard=(title,body,iconName='document')=>`<article class="card reveal"><div class="icon-frame">${icon(iconName)}</div><h3>${title}</h3><p>${body}</p></article>`;
const faq=items=>`<div class="faq-stack">${items.map((item,i)=>`<details class="faq reveal"><summary>${item[0]}</summary><div class="answer"><p>${item[1]}</p></div></details>`).join('')}</div>`;
const finalCTA=(title,desc,button,service='')=>wrap('',`<div class="cta-panel reveal"><div><h2>${title}</h2><p>${desc}</p></div>${cta(button,service)}</div>`);

// The Home Page content below is transcribed from Savitur_Home_Page_Formatted.docx.
// Other page views and their content remain unchanged.
const homeCopy = {"heroTitle": "Clarity. Control. Confidence.", "heroSubheading": "“Strengthening Businesses Through Insight-Driven Advisory.”", "heroBody1": "Savitur Global Advisians LLP is a business advisory and consulting firm committed to helping organisations strengthen governance, manage risks, improve business performance and make informed investment decisions through practical, evidence-led advisory.", "heroButton1": "Explore Our Services", "heroButton2": "Discuss Your Requirement", "valueStrip": ["Strategic Insights", "Stronger Governance", "Better Business & Project Decisions"], "approachEyebrow": "OUR APPROACH", "approachTitle": "From Understanding Challenges to Delivering Solutions.", "approachIntro": "Every organisation is different. Our approach is designed to understand its unique requirements and deliver solutions aligned with its business objectives.", "approach": [{"number": "01", "name": "Understand", "description": "Business Objectives, Operating Environment and Challenges."}, {"number": "02", "name": "Assess", "description": "Processes, Systems, Risks and Opportunities."}, {"number": "03", "name": "Advise", "description": "Insightful and Practical Recommendations."}, {"number": "04", "name": "Strengthen", "description": "Implementation Support, Hands-on Training, Guidance and Capability Building."}, {"number": "05", "name": "Evolve", "description": "Continuous Improvement and Sustainable Business Performance."}], "practicesEyebrow": "OUR ADVISORY PRACTICES", "risk": {"title": "Risk & Business Advisory", "intro": "Strengthening governance, managing risks and improving business performance through effective controls and processes.", "list": ["Internal Audit & Risk Assessment", "Internal Financial Controls (IFC) & Risk Management", "System Design, Development & SOP Documentation", "Business Process Reviews & Reengineering", "Forensic Audit & Investigations", "ERP / SAP Advisory & Implementation Support", "Governance, Training & Capability Building"], "link": "Explore Risk & Business Advisory →"}, "infrastructure": {"title": "Government & Infrastructure Advisory", "intro": "Supporting infrastructure and industrial projects through financial modelling, project appraisal and investment evaluation.", "list": ["Infrastructure Project Planning & Appraisal", "Detailed Project Reports (DPR)", "Project Financial Modelling & Projections", "Financial Feasibility & Viability Assessment", "CAPEX Evaluation & Project Cost Analysis", "Bank Appraisals & Financing Documentation"], "link": "Explore Government & Infrastructure Advisory →"}, "audienceEyebrow": "WHO WE WORK WITH", "audienceTitle": "Partnering with Those Who Lead, Govern and Build.", "audience": ["Business owners, promoters, boards of directors, CEOs and senior management teams.", "Audit Committees, CFOs, finance heads and key organisational stakeholders.", "Government departments, Special Purpose Vehicles (SPVs), project promoters, infrastructure developers and implementing agencies."], "whyEyebrow": "WHY CHOOSE SAVITUR?", "whyTitle": "Professional Expertise. Practical Insights. Meaningful Outcomes.", "whyIntro": "We combine professional knowledge, business understanding and a hands-on approach to deliver advisory solutions that create lasting value.", "why": [{"title": "1. Professional & Multidisciplinary Expertise", "description": "Led by Chartered Accountant expertise and supported by a multidisciplinary team with diverse professional and industry experience."}, {"title": "2. Business-Centric Approach", "description": "We look beyond financial statements and compliance requirements to understand business operations, identify risks and address the challenges that affect performance."}, {"title": "3. Insight-Driven Solutions", "description": "Our recommendations are supported by structured analysis, professional judgement and a clear understanding of business objectives."}, {"title": "4. System Development, Implementation & Capability Building", "description": "Where systems and processes are missing, we help design and establish them. We go beyond recommendations by supporting implementation, training teams and strengthening organisational capabilities for sustainable improvements."}, {"title": "5. Commitment to Excellence", "description": "We strive to deliver consistent quality and maintain professional standards."}], "recognitionTitle": "RECOGNITION", "recognitionBody": "Savitur Global Advisians LLP was recognised by Great Companies in the Business Consulting Excellence category, as one of the Top SME Businesses of the Year 2026.", "recognitionButton": "View Recognition →", "testimonialsEyebrow": "CLIENT WORDS", "testimonialsTitle": "In our clients’ words.", "testimonialsIntro": "Experiences shared by people we have worked with.", "quotes": [{"quote": "“We are always thankful to Savitur Global Advisors for their valuable feedback and support for our business. It's always worth to work with the Savitur team to improve and develop ourselves. Thanks Savitur Team for joining with us.”", "byline": "Mangesh Joshi, BVG India Ltd."}, {"quote": "“I had the pleasure of working closely with Savitur Global Advisors during their engagement at Satara Mega Food Park. Their team demonstrated exceptional professionalism, deep business understanding, and a result-oriented approach throughout the assignment...”", "byline": "Sandesh Potekar, Satara Mega Food Park engagement"}], "testimonialsLink": "Read on LinkedIn", "industriesTitle": "Industries We Serve", "industries": ["Textile", "Automotive", "Food Processing & FMCG", "Steel", "Paper", "Infrastructure & Construction", "Government & Public Sector", "Stock Exchange", "Dealerships", "Financial Services"]};
const homeSafe = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[char]));
const homeTextLink = (label, href) => `<a class="text-link" href="${href}">${homeSafe(label)}</a>`;

function home(){
 const h=homeCopy, esc=homeSafe;
 const label=text=>`<div class="sv-label">${esc(text)}</div>`;
 const clean=text=>esc(text.replace(/ →$/,''));
 const practice=[[h.risk,'people.webp','/risk-business-advisory/'],[h.infrastructure,'bridge.webp','/government-infrastructure-advisory/']];
 const dots=text=>esc(text).replaceAll('.','<span class="sv-dot">.</span>');
 const controls=name=>`<div class="sv-controls"><button type="button" data-delta="-1" aria-label="Previous ${name}">${icon('left')}</button><button type="button" data-delta="1" aria-label="Next ${name}">${icon('right')}</button></div>`;
 const discuss=`<button type="button" class="sv-btn sv-clear" data-discuss>${h.heroButton2}</button>`;
 const top=`<section class="sv-hero" aria-roledescription="carousel" aria-label="Savitur Global Advisians LLP">
 <div class="sv-pics" aria-hidden="true">${['tower.webp',...practice.map(p=>p[1])].map((src,i)=>`<img class="${i?'':'selected'}" alt="" src="${assetUrl(src)}" fetchpriority="${i?'low':'high'}">`).join('')}</div>
 <div class="sv-wrap sv-deck">
 <div class="sv-stories" aria-live="polite" aria-atomic="true">
 <div class="sv-story selected">
 ${label('Savitur Global Advisians LLP')}
 <h1>${dots(h.heroTitle).replace(' Confidence',' <br>Confidence')}</h1>
 <p>${esc(h.heroSubheading)}</p>
 <div class="sv-actions"><a href="/?section=home-services" class="sv-btn" data-explore>${esc(h.heroButton1)}${icon('chevron')}</a>${discuss}</div>
 </div>
 ${practice.map(([s,photo,url])=>`<div class="sv-story" hidden>
 ${label(h.practicesEyebrow)}
 <h2>${esc(s.title)}</h2><p>${esc(s.intro)}</p>
 <div class="sv-actions"><a href="${url}" class="sv-btn">${clean(s.link)}</a></div></div>`).join('')}
 </div>
 <div class="sv-rail"><div class="sv-tabs">${h.valueStrip.map((v,i)=>`<button type="button" aria-label="${esc(v)}" aria-pressed="${i===0}" data-story="${i}"><span>${esc(v)}</span></button>`).join('')}</div>${controls('slide')}</div>
 </div></section>`;
 const services=`<section id="home-services" class="sv-wrap sv-block">
 <div class="sv-intro"><h2 class="sv-title">${esc(h.practicesEyebrow.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase()))}</h2><p>${esc(h.heroBody1)}</p></div>
 <div class="sv-practices">${practice.map(([s,photo,url])=>`<article class="sv-practice">
 <a href="${url}" class="sv-photo" tabindex="-1" aria-hidden="true"><img alt="" loading="lazy" src="${assetUrl(photo)}"></a>
 <h3><a href="${url}">${esc(s.title)}</a></h3><p>${esc(s.intro)}</p>
 <ul>${s.list.map(item=>`<li>${esc(item)}</li>`).join('')}</ul><a href="${url}" class="sv-link">${clean(s.link)}</a>
 </article>`).join('')}</div></section>`;
 const approach=`<section class="sv-tint"><div class="sv-wrap sv-block">
 ${label(h.approachEyebrow)}<div class="sv-intro"><h2>${esc(h.approachTitle)}</h2><p>${esc(h.approachIntro)}</p></div>
 <div class="sv-flow">${h.approach.map(s=>`<article><span>${s.number}</span><h3>${esc(s.name)}</h3><p>${esc(s.description)}</p></article>`).join('')}</div></div></section>`;
 const audience=`<section class="sv-wrap sv-block sv-split sv-audience">
 <div class="sv-photo"><img alt="A group of business professionals in discussion" loading="lazy" src="${assetUrl('team.webp')}"></div>
 <div>${label(h.audienceEyebrow)}<h2>${esc(h.audienceTitle)}</h2>
 <ul>${h.audience.map((a,i)=>`<li>${icon(['users','chart','building'][i])}<p>${esc(a)}</p></li>`).join('')}</ul></div></section>`;
 const strengths=`<section class="sv-night"><div class="sv-wrap sv-block sv-split">
 <div>${label(h.whyEyebrow)}<h2>${dots(h.whyTitle)}</h2><p>${esc(h.whyIntro)}</p></div>
 <div class="sv-list">${h.why.map((s,i)=>`<details name="savitur-strengths" ${i===0?'open':''}><summary>${esc(s.title)}</summary><p>${esc(s.description)}</p></details>`).join('')}</div></div></section>`;
 const industries=`<section class="sv-wrap sv-block sv-industries"><h2 class="sv-title"><a href="/industries/">${esc(h.industriesTitle)}</a></h2>
 <div class="sv-sectors">${h.industries.map((name,i)=>`<a href="/industries/?section=sector-${i+1}">${esc(name)}${icon('right')}</a>`).join('')}</div></section>`;
 const clients=`<section class="sv-tint"><div class="sv-wrap sv-block sv-split sv-clients"><div>
 ${label(h.testimonialsEyebrow)}<h2>${esc(h.testimonialsTitle)}</h2><p>${esc(h.testimonialsIntro)}</p>
 <div aria-live="polite">${h.quotes.map((s,i)=>`<figure ${i?'hidden':''}><blockquote>${esc(s.quote)}</blockquote><figcaption>${esc(s.byline)}</figcaption></figure>`).join('')}</div>
 <div class="sv-quote-actions">${controls('testimonial')}<a class="sv-link" target="_blank" rel="noopener noreferrer" href="${CONFIG.testimonialPost}">${esc(h.testimonialsLink)}</a></div></div>
 <button type="button" class="sv-evidence" data-client aria-label="Enlarge original client comments"><img loading="lazy" src="${assetUrl('client-words.png')}" width="615" height="737" alt="Original LinkedIn comments from Mangesh Joshi and Sandesh Potekar">${icon('magnify')}</button></div></section>`;
 const award=`<section class="sv-wrap sv-block sv-split sv-award"><button type="button" class="sv-certificate" id="home-recognition-image" data-open-recognition aria-label="View the full recognition certificate"><img src="${assetUrl('recognition-certificate.jpg')}" alt="Great Companies Certificate of Recognition awarded to Savitur Global Advisians LLP in 2026" loading="lazy"></button>
 <div>${label(h.recognitionTitle)}<h2>${esc(h.recognitionBody)}</h2><button type="button" class="sv-link" data-open-recognition>${clean(h.recognitionButton)}</button></div></section>`;
 return top+services+approach+audience+strengths+industries+clients+award;
}

function setupHome(){
 const get=selector=>app.querySelector(selector), all=selector=>[...app.querySelectorAll(selector)];
 const hero=get('.sv-hero'), slides=all('.sv-story'), tabs=all('[data-story]'), photos=all('.sv-pics img'), quotes=all('.sv-clients figure');
 let story=0, quote=0;
 function select(n){
   story=(n+slides.length)%slides.length;
   slides.forEach((slide,i)=>{
    const active=i===story;
    slide.hidden=!active;
    slide.classList.toggle('selected',active);
    photos[i].classList.toggle('selected',active);
    tabs[i].setAttribute('aria-pressed',active);
   });
 }
 tabs.forEach((b,i)=>b.addEventListener('click',()=>select(i)));
 all('.sv-hero [data-delta]').forEach(b=>b.addEventListener('click',()=>select(story+Number(b.dataset.delta))));
 all('.sv-clients [data-delta]').forEach(b=>b.addEventListener('click',()=>{
   quote=(quote+Number(b.dataset.delta)+quotes.length)%quotes.length;
   quotes.forEach((q,i)=>q.hidden=quote!==i);
 }));
 let start;
 hero.addEventListener('touchstart',e=>start=e.touches[0],{passive:true});
 hero.addEventListener('touchend',e=>{
  if(!start)return;
  const t=e.changedTouches[0], dx=t.clientX-start.clientX;
  if(Math.abs(dx)>55&&Math.abs(dx)>1.7*Math.abs(t.clientY-start.clientY))select(story+(dx<0?1:-1));
  start=null;
 },{passive:true});
 get('[data-explore]').addEventListener('click',e=>{
   if(e.ctrlKey||e.metaKey||e.shiftKey)return;
   e.preventDefault();const section=get('#home-services');
   section.tabIndex=-1;section.focus({preventScroll:true});section.scrollIntoView({behavior:reducedMotion?'instant':'smooth'});
 });
 get('[data-client]').addEventListener('click',()=>{
  const d=document.createElement('dialog');
  d.className='sv-zoom';d.setAttribute('aria-label','Original client comments');
  d.innerHTML=`<button aria-label="Close" class="sv-close">${icon('close')}</button><img src="${assetUrl('client-words.png')}" alt="Client comments on LinkedIn">`;
  app.appendChild(d);d.addEventListener('click',e=>{if(e.target===d||e.target.closest('button'))d.close()});
  d.onclose=()=>d.remove();d.showModal();
 });
}

function showHomeEnquiry(){
 closeMenu();
 let d=document.getElementById('sv-enquiry');
 const slot=app.querySelector('.reach-form');
 if(!d){
  d=document.createElement('dialog');d.id='sv-enquiry';d.setAttribute('aria-labelledby','sv-dialog-title');
  d.innerHTML='<button class="sv-close" type="button" aria-label="Close enquiry">'+icon('close')+'</button>';
  app.append(d);
  if(!slot){d.insertAdjacentHTML('beforeend',enquiryFields());initContactForm();}
  d.querySelector('.sv-close').onclick=()=>d.close();
  d.addEventListener('click',e=>{
    if(e.target!==d)return;
    const r=d.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();
  });
  d.addEventListener('close',()=>{
   if(slot && !d.open && d.querySelector('.sv-contact')){
     slot.append(d.querySelector('.sv-contact'));slot.style.removeProperty('min-height');
   }
  });
 }
 if(slot && slot.firstElementChild){
   slot.style.minHeight=slot.offsetHeight+'px';
   d.append(slot.firstElementChild);
 }
 d.querySelector('#full-name').autofocus=true;
 d.showModal();
}
document.addEventListener('click',e=>{
 if(!document.body.classList.contains('sv-home'))return;
 const c=e.target.closest('.header-cta,.footer-conversation .btn,[data-discuss]');
 if(c && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey){
  e.preventDefault();
  const choice=c.dataset.prefill || app.querySelector('.practice-cover [data-prefill]')?.dataset.prefill;
  showHomeEnquiry();
  if(choice){pendingContactService=choice;prefillForm();}
 }
});


function about(){
 return `<section class="ab-cover" aria-label="About Savitur">
 <img class="ab-cover-image" src="${assetUrl('consultation.webp')}" alt="" fetchpriority="high">
 <div class="sv-wrap">
 <div class="sv-label">ABOUT SAVITUR</div>
 <h1>Built on Experience<span class="sv-dot">.</span> <br>Driven by <br>Entrepreneurial Vision<span class="sv-dot">.</span></h1>
 <p>Savitur Global Advisians LLP was born from a belief that businesses need more than professional advice; they need practical insights, dependable expertise and solutions that create lasting value.</p>
 <a href="/about-us/?section=leadership" class="sv-btn" data-leader>Meet our leadership ${icon('chevron')}</a>
 </div></section>
 <section class="sv-wrap sv-block ab-intro"><p>Savitur Global Advisians LLP is a Chartered Accountant-led professional advisory firm bringing together expertise across Risk &amp; Business Advisory, Government & Infrastructure Advisory, financial consulting and business transformation.</p><div><p>Our multidisciplinary team combines financial knowledge, analytical thinking, industry understanding and technology capabilities to address complex organisational challenges.</p>
<p>Whether it involves establishing systems from the ground up, strengthening existing processes, evaluating an investment or improving financial and operational performance, our focus remains on delivering practical value.</p></div></section>
 <section class="sv-tint"><div class="sv-wrap sv-block">
 <div class="ab-head"><div><div class="sv-label">OUR STORY</div><h2>The Making of Savitur &amp; the Leader Behind It</h2></div><p>Every institution begins with a vision. Savitur's story is deeply rooted in professional experience, entrepreneurial ambition and the belief that businesses deserve practical expertise and meaningful advisory.</p></div>
 <div class="ab-journal">
 <div class="ab-events">
 <article><h3>2012</h3><p>The journey began in 2012, when Neha Chawla qualified as a Chartered Accountant. Her subsequent professional experience at Grant Thornton, where she worked until 2019, provided a strong foundation in understanding businesses, financial processes and organisational challenges.</p></article>
<article><h3>2020</h3><p>In 2020, driven by an entrepreneurial vision, she took the independent route and established her own professional practice in Ludhiana. What began as an individual venture gradually developed into a growing advisory practice, built on client relationships, professional commitment and a hands-on approach.</p></article>
<article><h3>2023</h3><p>This journey culminated in the establishment of Savitur Global Advisians LLP on 20 August 2023, marking the transition from an individual practice to a professional institution with a broader vision and multidisciplinary capabilities.</p></article>
<article><h3>Today</h3><p>Since its establishment, Savitur has continued to expand its expertise, strengthen its team and broaden its advisory offerings. Today, the firm operates across Risk &amp; Business Advisory and Government & Infrastructure Advisory, supported by capabilities in financial consulting, ERP advisory, business process improvement and forensic assignments.</p><p>What started as an entrepreneurial aspiration has evolved into a growing team of professionals united by a common purpose: helping businesses and institutions become stronger, smarter and future-ready.</p></article>
 <p class="ab-future">And this is just the beginning.</p></div>
 <aside><img loading="lazy" src="${assetUrl('staircase.webp')}" alt="" width="1122" height="1402">
 <h3>From Professional Foundations to Building a Growing Advisory Firm.</h3><p>What began as a professional journey in 2012 evolved into an entrepreneurial venture in 2020 and the establishment of Savitur Global Advisians LLP in 2023. Today, we continue to expand our capabilities, build our team and create meaningful impact across businesses and institutions.</p></aside>
 </div></div></section>
 <section class="sv-night"><div class="sv-wrap sv-block sv-split">
 <div><div class="sv-label">WHAT WE BELIEVE</div><h2>The principles that shape how we think<span class="sv-dot">.</span></h2></div>
 <div class="sv-list"><details name="savitur-principle" open><summary>Understand Before Advising</summary><p>Every organisation has its own challenges, priorities and aspirations. We believe meaningful solutions begin with understanding the business, its people and the environment in which it operates.</p></details>
<details name="savitur-principle"><summary>Make Expertise Practical</summary><p>Professional knowledge creates value when it translates into solutions that work in the real world. We focus on making complex matters simpler, recommendations actionable and insights relevant to business needs.</p></details>
<details name="savitur-principle"><summary>Build Lasting Relationships</summary><p>We value our clients' trust and believe in building relationships through transparency, responsiveness and consistent delivery. Their objectives and satisfaction remain central to our engagements.</p></details>
<details name="savitur-principle"><summary>Build for the Long Term</summary><p>We believe sustainable success comes from strong foundations, informed decisions and continuous improvement. Our focus is on helping organisations build capabilities that support lasting growth and resilience.</p></details></div>
 </div></section>
 <section class="sv-wrap ab-founder" id="leadership" tabindex="-1">
 <div class="fx">
 <div class="fx-top">
 <figure class="fx-photo"><a href="${CONFIG.linkedin}" target="_blank" rel="noopener noreferrer" aria-label="View CA Neha Chawla on LinkedIn"><img src="${assetUrl('neha-chawla.jpg')}" width="925" height="1081" alt="CA Neha Chawla, Founder and Managing Partner" loading="eager"><div class="fx-cap"><b>CA Neha Chawla</b><span>View LinkedIn Profile ↗</span></div></a></figure>
 <div class="fx-intro"><div class="sv-label">The person behind Savitur</div>
 <h2>CA Neha Chawla <i>|</i> Founder</h2>
 <p class="fx-lead">With 15+ years of professional experience, Neha Chawla is the Founder and Managing Partner of Savitur Global Advisians LLP.</p>
 <p class="fx-pull">A Chartered Accountant and <em>first-generation entrepreneur</em>, she is also the <em>first woman in her family</em> to venture into entrepreneurship, taking a path that reflects her ambition, determination and belief in building something of her own.</p>
 <p class="fx-story">Her professional journey began in <em>2012</em>, followed by experience at <em>Grant Thornton</em> until <em>2019</em>. Driven by an entrepreneurial vision, she established her independent professional practice in Ludhiana in <em>2020</em> and subsequently founded Savitur Global Advisians LLP in <em>August 2023</em>, with the ambition of building a multidisciplinary professional advisory firm.</p></div></div>
 <div class="fx-cards">
 <div><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#ff971b" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h18v12H3zM8 8V5h8v3M3 13h18"/></svg><p>Her experience spans <em>Risk Assessment</em>, <em>Internal Audit</em>, <em>Financial Management</em>, <em>Business Process Improvement</em>, <em>ERP Advisory</em> and <em>Infrastructure-related financial assignments</em>.</p></div>
 <div><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#ff971b" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM2 20c0-4 3-6 7-6s7 2 7 6M16 4a3.5 3.5 0 010 7M18 14c2.5 1 4 3 4 6"/></svg><p>Beyond building the firm, she is passionate about <em>developing professional talent</em>, <em>encouraging entrepreneurship</em> and creating opportunities for individuals to grow through meaningful professional engagements.</p></div></div>
 <div class="fx-awards">
 <div><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#ff971b" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15a6 6 0 100-12 6 6 0 000 12zM8.5 14L7 22l5-3 5 3-1.5-8"/></svg><p>Her entrepreneurial journey has received recognition through the <em>Great Companies SME Business Awards 2026</em> and the <em>Great Companies 7th International Women Entrepreneur Award 2025</em>.</p></div>
 <div><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#ff971b" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5M22 9v6"/></svg><p>She is also an alumna of the <em>Goldman Sachs 10,000 Women Programme</em> at <em>IIM Bangalore</em>.</p></div></div></div>
 </section>
 <section class="sv-tint"><div class="sv-wrap sv-block ab-global">
 <div class="ab-head"><div><div class="sv-label">From Ludhiana to Global Client Relationships.</div><h2>Rooted in India<span class="sv-dot">.</span> Connected Across Borders<span class="sv-dot">.</span></h2></div><div><p>What began as an entrepreneurial journey in Ludhiana, Punjab has grown into a practice serving businesses across India and international markets.</p>
<p>Savitur works with clients across geographies, including the United Kingdom and South Africa, bringing professional expertise and practical business insights to diverse business environments.</p>
<p>Our growing international client relationships reflect the trust businesses place in our expertise and our commitment to delivering quality advisory services, irrespective of geographical boundaries.</p></div></div>
 <div class="ab-countries"><h3>Our Client Reach</h3>
 <div><svg aria-hidden="true" viewBox="0 0 192 84" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round">
<path d="M8 78h176M20 78v-5h152v5M35 73V47h33v26m56 0V47h33v26M68 73V39h56v34M72 73V43h48v30M81 73V59q0-7 15-13 15 6 15 13v14M85 73V60q0-6 11-10 11 4 11 10v13M92 73v-8q0-3 4-5 4 2 4 5v8M74 39v-5h44v5M77 34C69 18 91 16 96 7c5 9 27 11 19 27M96 7V2"/>
<path d="M40 47v-9h20v9M42 38q-2-6 8-11 10 5 8 11M50 27v-4M132 47v-9h20v9M134 38q-2-6 8-11 10 5 8 11M142 27v-4"/>
<g id="abMinaret"><path d="M22 73l2-44h6l2 44M22 60h10M23 45h8M22 29h10M24 29v-6l3-4 3 4v6M27 19v-3"/></g>
<use href="#abMinaret" x="138"/>
<g id="abWindow"><path d="M40 70v-7l3-3 3 3v7ZM40 57v-4l3-3 3 3v4Z"/></g>
<use href="#abWindow" x="10"/><use href="#abWindow" x="20"/><use href="#abWindow" x="90"/><use href="#abWindow" x="100"/><use href="#abWindow" x="110"/>
<path stroke="var(--flame)" stroke-width="2.3" d="M72 78h48"/>
</svg>
<span>India</span></div><div>
<svg aria-hidden="true" viewBox="0 0 192 84" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round">
<path d="M8 78h176M28 78V45h19v33M26 45h23M29 45V34l3-7 3 7v5h5v-5l3-7 3 7v11M32 27v-5m11 5v-5M32 51v18m5-18v18m5-18v18M47 55h86v23M47 62h86M47 59h86M47 53l7-7h58l8 7M56 46v-4m12 4v-4m12 4v-4m12 4v-4m12 4v-4M18 78V55l10-6M18 55h10M131 78V32h22v46m-24-46h26l-4-7h-18ZM133 25v-6h18v6M135 19l7-13 7 13M142 6V1M129 53h26M129 56h26M135 60v14m4-14v14m6-14v14m4-14v14M153 66q11-3 24 0m-24 4q11-3 24 0m-22 8q6-14 20 0"/>
<circle cx="142" cy="42.5" r="7.6"/><path stroke="var(--flame)" stroke-width="2" d="M142 37v6l4 2"/>
<path d="M53 75v-9m6 9v-9m6 9v-9m6 9v-9m6 9v-9m6 9v-9m6 9v-9m6 9v-9m6 9v-9m6 9v-9m6 9v-9m6 9v-9m6 9v-9"/>
</svg>
<span>United Kingdom</span></div><div>
<svg aria-hidden="true" viewBox="0 0 192 84" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round">
<circle cx="146" cy="31" r="12" stroke="var(--flame)" stroke-width="2"/>
<path d="M6 54l15-12 9-15 9 10 10 10 11-7 6-12 7-6h20l3-2 12 2h13l4 12 8 7 12 7 7-5 15-3 15 10M17 54l13-12 2-10m10 23 13-5 8-6 7-12 3-6m3 18 4-11 5-6m5-1-2 12m24-12 5 14 6 6m-18-19 2 9 5 5M8 72h176M19 78h154M27 82h54m48 0h22"/>
<path d="M14 72v-8h9v-7h9v15m0-11h10v11m0-16h6v16m0-10h10V51h9v21m0-14h9v14m0-20h6v20m0-8h11V48h8v24m0-14h9v14m0-17h10v17m0-8h10V51h8v21m0-11h12V49h7v23m0-15h10v15m0-9h9v9M61 56v9m35-12v12m38-10v7m19-8v6M23 68h4m26 0h5"/>
</svg><span>South Africa</span></div></div></div></section>
 <section class="ab-end"><div class="sv-wrap"><div><h2>The next conversation starts here<span class="sv-dot">.</span></h2><p>If you want to understand the thinking and experience behind Savitur, we welcome a conversation about your organisation.</p></div><a class="sv-btn" href="/contact-us/">Speak With Savitur</a></div></section>`;
}
// Updated Risk & Business Advisory and Government & Infrastructure Advisory pages.
// Publishable content below is directly transcribed from the two approved Word files.
const updatedRisk = {
  "eyebrow": "Risk &amp; Business Advisory",
  "title": "Look Deeper. Build Stronger. Perform Better.",
  "tagline": "Let's Build Stronger, Smarter Businesses Together.",
  "heroBody": "We help organisations build effective business systems, strengthen governance, manage risks and improve operational performance. We deliver practical solutions that help businesses operate with greater structure, accountability and efficiency.",
  "heroButton": "Discuss Your Risk Requirement",
  "issuesEyebrow": "WHAT BRINGS CLIENTS TO US",
  "issuesTitle": "The Signs Your Business Shouldn&#x27;t Ignore",
  "issuesDescription": "Small gaps can indicate larger organisational challenges",
  "issues": [
    {
      "number": "01",
      "name": "Undefined Business Processes",
      "body": "Business operations depend on individual knowledge rather than documented systems and procedures."
    },
    {
      "number": "02",
      "name": "Weak Internal Controls",
      "body": "Approvals and controls exist on paper but are bypassed or inconsistently followed."
    },
    {
      "number": "03",
      "name": "Inventory Discrepancies",
      "body": "Differences between physical inventory, operational records and financial data remain unexplained."
    },
    {
      "number": "04",
      "name": "Unclear Roles &amp; Responsibilities",
      "body": "Overlapping duties, ownership gaps and lack of accountability across departments."
    },
    {
      "number": "05",
      "name": "Excessive Manual Intervention",
      "body": "Heavy dependence on spreadsheets, manual workarounds and disconnected systems."
    },
    {
      "number": "06",
      "name": "Ineffective Management Reporting",
      "body": "Management decisions are made without timely, accurate or meaningful business information."
    },
    {
      "number": "07",
      "name": "Recurring Operational Inefficiencies",
      "body": "Delays, process bottlenecks, duplication of work and avoidable costs affect business performance."
    },
    {
      "number": "08",
      "name": "Unmonitored Business Risks",
      "body": "Risks are identified informally but are not documented, assessed or tracked to resolution."
    },
    {
      "number": "09",
      "name": "Inadequate ERP Utilisation",
      "body": "Business systems are not configured or used effectively, resulting in parallel records and unreliable information."
    },
    {
      "number": "10",
      "name": "Lack of Process Documentation",
      "body": "Policies, SOPs and workflows are missing, outdated or not followed by employees."
    },
    {
      "number": "11",
      "name": "Unresolved Audit Observations",
      "body": "Previously identified gaps continue to recur without effective corrective action."
    },
    {
      "number": "12",
      "name": "Overdependence on Key Individuals",
      "body": "Critical business activities rely on specific employees, creating operational disruptions when they are unavailable."
    }
  ],
  "servicesEyebrow": "SERVICES",
  "servicesTitle": "Services built around real operating questions.",
  "servicesDesc": "Focused support for risks and controls.",
  "services": [
    {
      "number": "01",
      "title": "Risk Management &amp; Internal Financial Controls",
      "question": "Are business risks identified, assessed and adequately controlled?",
      "body": "We help organisations identify key business risks and design, document and evaluate internal control frameworks to strengthen governance and financial reporting.",
      "what": "What We Do",
      "bullets": [
        "Risk identification and assessment",
        "Risk and Control Matrix (RCM) development",
        "Internal Financial Controls (IFC) design and testing"
      ],
      "valueLabel": "VALUE FOR MANAGEMENT",
      "value": "Better risk visibility, reliable financial controls and stronger governance.",
      "id": "risk-risk-management-internal-financial-controls"
    },
    {
      "number": "02",
      "title": "Internal Audit",
      "question": "Are your business processes and controls working effectively?",
      "body": "We conduct independent reviews of financial and operational activities, examining transactions, records and controls to identify gaps and recommend improvements.",
      "what": "What We Do",
      "bullets": [
        "Process walkthroughs and transaction testing",
        "Financial, operational and compliance reviews",
        "Inventory verification and reconciliation"
      ],
      "valueLabel": "VALUE FOR MANAGEMENT",
      "value": "Independent insights, stronger controls and timely identification of operational and financial discrepancies.",
      "id": "risk-internal-audit"
    },
    {
      "number": "03",
      "title": "Business Process Review &amp; Improvement",
      "question": "Are your business processes efficient and clearly defined?",
      "body": "We evaluate workflows across departments to identify bottlenecks, control gaps and opportunities to improve operational efficiency.",
      "what": "What We Do",
      "bullets": [
        "Procurement, inventory and supply chain reviews",
        "Sales, finance and operational process reviews",
        "Workflow mapping and process improvement"
      ],
      "valueLabel": "VALUE FOR MANAGEMENT",
      "value": "Streamlined operations, improved coordination and greater process efficiency.",
      "id": "risk-business-process-review-improvement"
    },
    {
      "number": "04",
      "title": "System Design, Development &amp; SOPs",
      "question": "Does your business have the systems and processes needed to operate effectively?",
      "body": "We design and develop business systems, establish structured workflows and document procedures to bring consistency and accountability to operations.",
      "what": "What We Do",
      "bullets": [
        "Design and development of departmental systems",
        "SOPs, policies and process documentation",
        "Delegation of Authority and internal control frameworks",
        "Employee training on developed systems, processes and SOPs",
        "Implementation support and process adoption"
      ],
      "valueLabel": "VALUE FOR MANAGEMENT",
      "value": "Structured operations, clearly defined responsibilities, trained employees and reduced dependence on individuals.",
      "id": "risk-system-design-development-sops"
    },
    {
      "number": "05",
      "title": "ERP / SAP Advisory &amp; Implementation Support",
      "question": "Is your ERP implementation aligned with your business requirements?",
      "body": "We act as a bridge between management and SAP implementation consultants, helping organisations translate business requirements into system processes and ensuring that ERP solutions are aligned with operational needs",
      "what": "What We Do",
      "bullets": [
        "AS-IS process study and assessment of existing business practices",
        "TO-BE process design and business requirement documentation",
        "Preparation and review of business process blueprints",
        "Coordination between management, process owners and SAP implementation consultants",
        "Review of proposed SAP solutions against business requirements",
        "Process validation",
        "Go-live coordination and post-implementation review"
      ],
      "valueLabel": "VALUE FOR MANAGEMENT",
      "value": "Clear translation of business requirements into ERP processes, better coordination with implementation consultants, improved management oversight and smoother adoption of the implemented system.",
      "id": "risk-erp-sap-advisory-implementation-support"
    },
    {
      "number": "06",
      "title": "Forensic Audit &amp; Investigations",
      "question": "Do unexplained transactions or suspected irregularities require deeper examination?",
      "body": "We undertake focused financial and operational investigations to examine discrepancies, identify unusual transactions and establish the underlying facts.",
      "what": "What We Do",
      "bullets": [
        "Transaction and ledger analysis",
        "Investigation of suspected financial and operational irregularities",
        "Identification of discrepancies and control failures"
      ],
      "valueLabel": "VALUE FOR MANAGEMENT",
      "value": "Evidence-based findings, clarity on irregularities and recommendations to prevent recurrence.",
      "id": "risk-forensic-audit-investigations"
    }
  ],
  "findingEyebrow": "WHAT A USEFUL FINDING LOOKS LIKE",
  "findingTitle": "What a useful finding must show.",
  "findingDesc": "Make every finding actionable.",
  "finding": [
    {
      "number": "01",
      "name": "Process",
      "text": "Document how work actually flows."
    },
    {
      "number": "02",
      "name": "Gap",
      "text": "Identify the exception or weak control."
    },
    {
      "number": "03",
      "name": "Root cause",
      "text": "Trace what enables the breakdown."
    },
    {
      "number": "04",
      "name": "Risk",
      "text": "Explain the exposure and implications."
    },
    {
      "number": "05",
      "name": "Action",
      "text": "Specify a workable corrective step."
    },
    {
      "number": "06",
      "name": "Owner",
      "text": "Name responsibility for follow-through."
    }
  ],
  "ctaTitle": "Turn a control concern into a clear brief.",
  "ctaDesc": "Describe the process, risk or ERP issue you want examined, and we can discuss a focused advisory response.",
  "ctaButton": "Discuss Your Risk Requirement"
};
const updatedInfrastructure = {
  "eyebrow": "GOVERNMENT &amp; INFRASTRUCTURE ADVISORY",
  "title": "Stronger Project Proposals. Clearer Financial Perspectives.",
  "tagline": "Let's Build Stronger, Smarter Businesses Together.",
  "heroBody": "We support businesses, project promoters and institutions in planning, evaluating and presenting infrastructure projects. Our advisory combines project cost assessment, financial modelling, Detailed Project Reports (DPRs) and appraisal documentation to help develop financially viable and well-supported project proposals.",
  "heroButton": "Discuss Your Infrastructure Requirements",
  "issueEyebrow": "WHAT SLOWS PROJECT DECISIONS",
  "issueKicker": "Where project decisions lose momentum.",
  "issueTitle": "Where Project Decisions Lose Momentum.",
  "issueDesc": "Strong projects need more than an idea. They need sound assumptions and supporting documentation.",
  "issues": [
    {
      "number": "01",
      "text": "Project costs based on estimates that have not been adequately evaluated."
    },
    {
      "number": "02",
      "text": "Financial projections that do not reflect realistic operating assumptions."
    },
    {
      "number": "03",
      "text": "DPRs that lack sufficient financial or technical justification."
    },
    {
      "number": "04",
      "text": "Unclear project viability, cash flows or funding requirements."
    },
    {
      "number": "05",
      "text": "Government scheme eligibility and eligible expenditure not adequately assessed."
    },
    {
      "number": "06",
      "text": "Bank appraisal documents with gaps in financial information or supporting evidence."
    },
    {
      "number": "07",
      "text": "Project cost revisions not supported by updated financial projections."
    },
    {
      "number": "08",
      "text": "Grant utilisation and expenditure records that are not organised for compliance review."
    }
  ],
  "servicesTitle": "Six areas of project support.",
  "services": [
    {
      "number": "01",
      "title": "Government Schemes &amp; Subsidy Advisory",
      "question": "Which government schemes apply to your project?",
      "body": "We evaluate project investments against Central and State government schemes to identify applicable incentives and eligibility requirements.",
      "what": "What We Do",
      "bullets": [
        "Scheme eligibility assessment",
        "Evaluation of eligible project expenditure",
        "Review of subsidy conditions and documentation"
      ],
      "valueLabel": "VALUE",
      "value": "Clarity on scheme applicability, eligibility and compliance requirements.",
      "id": "infrastructure-government-schemes-subsidy-advisory"
    },
    {
      "number": "02",
      "title": "DPR Preparation, Review &amp; Financial Modelling",
      "question": "Is your project financially viable?",
      "body": "We prepare and review Detailed Project Reports (DPRs), supported by financial models covering investment, operating costs, revenue projections and project viability.",
      "what": "What We Do",
      "bullets": [
        "DPR preparation and revision",
        "CAPEX and project cost assessment",
        "Financial projections and viability analysis"
      ],
      "valueLabel": "VALUE",
      "value": "A well-supported project proposal with realistic financial assumptions.",
      "id": "infrastructure-dpr-preparation-review-financial-modelling"
    },
    {
      "number": "03",
      "title": "Business Planning &amp; Project Structuring",
      "question": "Does your project have a sustainable business model?",
      "body": "We evaluate project economics, operating assumptions and investment requirements to develop practical business plans and financial structures.",
      "what": "What We Do",
      "bullets": [
        "Business plan development",
        "Working capital and cash flow assessment",
        "Evaluation of financing requirements and alternative"
      ],
      "valueLabel": "VALUE",
      "value": "A clear financial roadmap for project development and operations.",
      "id": "infrastructure-business-planning-project-structuring"
    },
    {
      "number": "04",
      "title": "Government Applications &amp; Project Approvals",
      "question": "Are your project submissions complete and consistent?",
      "body": "We prepare and organise applications, supporting documents and responses required by government departments and implementing agencies.",
      "what": "What We Do",
      "bullets": [
        "Scheme and project applications",
        "Supporting documents and presentations",
        "Responses to departmental queries and observations"
      ],
      "valueLabel": "VALUE",
      "value": "Accurate submissions and better preparedness for appraisal and review.",
      "id": "infrastructure-government-applications-project-approvals"
    },
    {
      "number": "05",
      "title": "Bank Appraisal &amp; Project Financing Documentation",
      "question": "Is your project ready for lender appraisal?",
      "body": "We develop financial projections and appraisal reports to present project investment, funding requirements and repayment capacity to banks and financial institutions.",
      "what": "What We Do",
      "bullets": [
        "Bank appraisal reports",
        "Means of Finance and repayment analysis",
        "Projected financial statements and supporting schedules"
      ],
      "valueLabel": "VALUE",
      "value": "A coherent financial case for consideration by lending institutions.",
      "id": "infrastructure-bank-appraisal-project-financing-documentation"
    },
    {
      "number": "06",
      "title": "Grant Compliance &amp; Disbursement Documentation Support",
      "question": "Are your grant utilisation records ready for review?",
      "body": "We assist implementing agencies in reviewing project expenditure and compiling financial records required under grant conditions.",
      "what": "What We Do",
      "bullets": [
        "Grant utilisation and expenditure review",
        "Utilisation certificates and supporting schedules",
        "Grant compliance documentation"
      ],
      "valueLabel": "VALUE",
      "value": "Transparent expenditure records and improved compliance preparedness.",
      "id": "infrastructure-grant-compliance-disbursement-documentation-support"
    }
  ],
  "journeyTitle": "One project. Connected steps.",
  "journeyDesc": "Our integrated advisory approach supports projects from conceptualisation to grant disbursement.",
  "journeyPreface": "We understand project needs, build practical solutions and help put them into practice.",
  "journey": [
    {
      "number": "01",
      "name": "Scheme",
      "text": "Check programme relevance and conditions."
    },
    {
      "number": "02",
      "name": "DPR",
      "text": "Connect costs, rationale and projections."
    },
    {
      "number": "03",
      "name": "Appraisal",
      "text": "Prepare the financing information for review."
    },
    {
      "number": "04",
      "name": "Applications and Compliance",
      "text": "Organise submissions, responses and records."
    }
  ],
  "sectorsTitle": "Focused on distinct project requirements.",
  "sectorsDesc": "Our initial focus covers Food Processing, Agriculture Infrastructure and Cold Chain, with requirements shaped by each project’s assets, investment stage and programme rules.",
  "sectors": [
    "Food Processing",
    "Agriculture Infrastructure",
    "Cold Chain"
  ],
  "checklistTitle": "Come prepared for a useful first discussion.",
  "checklistDesc": "A few essentials help frame the next requirement.",
  "checklist": [
    "Project location and proposed activity",
    "Investment size and current stage",
    "Cost estimates and technical assumptions",
    "Funding plan or schemes already considered",
    "Deadlines and outstanding document requests"
  ],
  "ctaTitle": "Bring clarity to your investment case.",
  "ctaDesc": "Share your project stage and documentation challenge so we can discuss the support your next decision requires.",
  "ctaButton": "Discuss Your Infrastructure Requirement"
};
// Service page layouts. Keep the two original content objects as the sole copy source.
function practiceView(c, riskPage){
 const service = riskPage ? 'Risk & Business Advisory' : 'Government & Infrastructure Advisory';
 const action = caption => `<a class="sv-btn" href="/contact-us/" data-discuss data-prefill="${service}" aria-haspopup="dialog">${caption} ${arrow()}</a>`;
 const heading = (eyebrow,title,body) => `<div class="practice-heading">
 <div>${eyebrow?`<div class="sv-label">${eyebrow}</div>`:''}<h2 class="${eyebrow?'':'sv-title'}">${title}</h2></div>
 ${body?`<p>${body}</p>`:''}</div>`;
 const section = (type,contents) => `<section class="${type}"><div class="sv-wrap sv-block">${contents}</div></section>`;
 const hero = `<section class="ab-cover practice-cover">
 <img class="ab-cover-image" src="${assetUrl(riskPage?'operations.webp':'harbour.webp')}" alt="" fetchpriority="high">
 <div class="sv-wrap"><div class="sv-label">${c.eyebrow}</div>
 <h1>${c.title.replaceAll('.','<span class="sv-dot">.</span>')}</h1>
 <div class="practice-line">${c.tagline}</div><p>${c.heroBody}</p>${action(c.heroButton)}</div></section>`;
 const issues = section('practice-signs',
 heading(c.issuesEyebrow||c.issueKicker,c.issuesTitle||c.issueTitle,c.issuesDescription||c.issueDesc)+
 `<div class="sign-list">${c.issues.map(item=>`<article><span class="practice-index">${item.number}</span><div>
 ${item.name?`<h3>${item.name}</h3>`:''}<p>${item.body||item.text}</p></div></article>`).join('')}</div>`);
 const services = section('sv-tint practice-offer',
 heading(c.servicesEyebrow,c.servicesTitle,c.servicesDesc)+
 `<div class="sx"><div class="sx-grid">${c.services.map(item=>`<button type="button" class="sx-card" aria-haspopup="dialog" data-open="${item.id}"><b>${item.number}</b><span class="sx-name">${item.title}</span><span class="sx-q">${item.question}</span><span class="sx-more">View details <i aria-hidden="true">→</i></span></button>`).join('')}</div>${c.services.map(item=>`<dialog class="sx-panel" id="${item.id}" aria-labelledby="title-${item.id}">
<button type="button" class="sx-x" aria-label="Close">&times;</button>
<div class="sx-head"><small>${item.number} · ${item.title}</small><h3 id="title-${item.id}">${item.question}</h3></div>
<div class="sx-cols"><div class="sx-main"><p class="sx-desc">${item.body}</p>
<div class="sx-value"><strong>${item.valueLabel}</strong><p>${item.value}</p></div></div><div class="sx-body"><h4>${item.what}</h4><ul>${item.bullets.map(s=>`<li>${s}</li>`).join('')}</ul></div></div></dialog>`).join('')}</div>`);
 const steps = section('sv-night practice-steps',
 heading(c.findingEyebrow,c.findingTitle||c.journeyTitle,c.findingDesc||c.journeyDesc)+
 (c.journeyPreface?`<p class="practice-preface">${c.journeyPreface}</p>`:'')+
 `<div class="sv-flow">${(c.finding||c.journey).map(item=>`<article><span>${item.number}</span><h3>${item.name}</h3><p>${item.text}</p></article>`).join('')}</div>`);
 const focus = riskPage?'':section('practice-focus',
 `<div class="practice-pair"><div>${heading('',c.sectorsTitle,c.sectorsDesc)}
 <div class="practice-areas">${c.sectors.map((s,i)=>`<div>${icon(['layers','branch','globe'][i])}${s}</div>`).join('')}</div></div>
 <div>${heading('',c.checklistTitle,c.checklistDesc)}
 <div class="practice-checks">${c.checklist.map(text=>`<label><input type="checkbox"><span>${text}</span></label>`).join('')}</div></div></div>`);
 const end=`<section class="ab-end ${riskPage?'':'sv-tint'}"><div class="sv-wrap"><div><h2>${c.ctaTitle}</h2><p>${c.ctaDesc}</p></div>${action(c.ctaButton)}</div></section>`;
 return hero+issues+services+steps+focus+end;
}
function risk(){return practiceView(updatedRisk,true)}
function infrastructure(){return practiceView(updatedInfrastructure,false)}

// Industries page — approved text from Industries Page content.docx. Other pages are unchanged.
const industrySectors = [
  {
    "title": "01. Textile",
    "body": "Review of procurement, raw material consumption, yarn and fabric movement, processing yields, job-work operations, wastage, inventory, production costs and financial controls."
  },
  {
    "title": "02. Automotive",
    "body": "Review of procurement, spare-parts inventory, workshop operations, job cards, warranty claims, OEM incentives, dealer settlements and receivables."
  },
  {
    "title": "03. Food Processing & FMCG",
    "body": "Review of raw material procurement, batch-wise production yields, material consumption, inventory, expiry and damage, distribution, sales returns and financial performance."
  },
  {
    "title": "04. Steel",
    "body": "Review of raw material procurement, weighbridge records, furnace input-output, melting losses, scrap generation, finished goods, freight costs and inventory reconciliation."
  },
  {
    "title": "05. Paper",
    "body": "Review of raw material procurement, pulp and waste-paper consumption, production yields, chemical usage, energy costs, finished goods and cost accounting."
  },
  {
    "title": "06. Infrastructure & Construction",
    "body": "Review of contract terms, site access, material movement, contractor RA bills against recorded measurements, project costs against approved budgets and independent material test results."
  },
  {
    "title": "07. Government & Public Sector",
    "body": "Review of procurement and tendering, purchase approvals, expenditure against sanctioned budgets, fund utilisation, financial records and accountability controls."
  },
  {
    "title": "08. Stock Exchanges",
    "body": "Review of access rights, transaction controls, system audit trails, reconciliations, reporting processes and governance requirements under the agreed engagement mandate."
  },
  {
    "title": "09. Dealerships",
    "body": "Review of vehicle and spare-parts sales, procurement, workshop job cards, labour billing, warranty claims, incentive settlements, discounts and receivables."
  },
  {
    "title": "10. Financial Services",
    "body": "Review of client-fund segregation, bank and ledger reconciliations, transaction authorisations, interest calculations, user access rights and financial reporting controls."
  }
];
// Shared banner and section treatments for the additional pages.
function firmCover(photo,eyebrow,title,description,tagline='',button=''){
 return `<section class="ab-cover practice-cover firm-cover">
  <img class="ab-cover-image" src="${assetUrl(photo)}" alt="" fetchpriority="high">
  <div class="sv-wrap"><div class="sv-label">${eyebrow}</div>
  <h1>${title.replaceAll('.','<span class="sv-dot">.</span>')}</h1>
  ${tagline==='before'?'<div class="practice-line">Let\'s Build Stronger, Smarter Businesses Together.</div>':''}
  <p>${description}</p>
  ${tagline==='after'?'<div class="practice-line">Let\'s Build Stronger, Smarter Businesses Together.</div>':''}
  ${button?industryEnquiry(button):''}</div></section>`;
}
const industryEnquiry=label=>`<a href="/contact-us/" class="sv-btn" data-discuss aria-haspopup="dialog">${label} ${arrow()}</a>`;
function industries(){
 const hero=firmCover('industry.webp','INDUSTRIES & CONTEXT','Understand the Industry. Strengthen the Business.',
 'Every industry has its own operational realities, financial dynamics and business challenges. Our advisory combines industry understanding with practical insights to help organisations strengthen processes, manage risks and make informed decisions.','before','Discuss Your Industry Requirements');
 const context=`<section class="sv-wrap sv-block practice-heading sector-context">
 <div><div class="sv-label">WHY SECTOR CONTEXT MATTERS</div><h2>Context changes what needs attention</h2></div><p>The risks, processes and controls that matter in one industry may be very different in another. We bring an understanding of industry-specific operations to our audit, business advisory and infrastructure engagements.</p></section>`;
 const sectors=`<section class="sv-tint"><div class="sv-wrap sv-block sector-detail">
 <h2 class="sv-title">Industries in context</h2>
 <div class="sector-list">${industrySectors.map((item,i)=>`<article tabindex="-1" id="sector-${i+1}">
 <h3><span class="practice-index">${homeSafe(item.title.slice(0,3))}</span> ${homeSafe(item.title.slice(4))}</h3>
 <p>${homeSafe(item.body)}</p></article>`).join('')}</div></div></section>`;
 const paths=[
 ['shield','Risk &amp; Business Advisory','Operational control reviews of processes, records, systems and oversight.','/risk-business-advisory/'],
 ['document','Government & Infrastructure Advisory','Infrastructure project planning, DPR and funding documentation for proposed investments.','/government-infrastructure-advisory/']
 ];
 const choice=`<section class="sv-night"><div class="sv-wrap sv-block">
 <div class="practice-heading"><div><h2 class="sv-title">Which practice fits your question?</h2></div><p>Use the decision you face to choose a deeper service explanation.</p></div>
 <div class="sector-choices">${paths.map(([symbol,title,body,url])=>`<article>
 ${icon(symbol)}<h3>${title}</h3><p>${body}</p><a href="${url}" class="sv-link" aria-label="Learn More — ${title}">Learn More ${arrow()}</a></article>`).join('')}</div></div></section>`;
 return hero+context+sectors+choice+`<section class="ab-end"><div class="sv-wrap"><div><h2>Bring your sector question into focus.</h2><p>Share the process, transaction or project decision behind your concern, and we can discuss the most useful starting point.</p></div>${industryEnquiry('Discuss Your Requirement')}</div></section>`;
}

function careers(){
 const hero=firmCover('career.webp','CAREERS AT SAVITUR','Build a Career That Makes a Difference.',
 'At Savitur Global Advisians LLP, we value curious minds, sound judgement and practical thinking. We welcome professionals who want to look beyond routine work, understand real business challenges and contribute meaningful ideas.');
 const values=[
 ['<circle cx="24" cy="24" r="18"/><path d="M24 6v4m0 28v4M6 24h4m28 0h4"/><path stroke="var(--accent)" d="m15 33 5-13 13-5-5 13Z"/><path d="m20 20 8 8"/>','Think Independently','Ask thoughtful questions, challenge assumptions and bring fresh perspectives.'],
 ['<path d="M4 41h40M9 40V30h10v-8h10v-8M19 30v10m10-18v18"/><path stroke="var(--accent)" d="M29 18V4l14 4-14 5"/>','Take Ownership','Approach every responsibility with integrity, accountability and attention to detail.'],
 ['<path d="M24 40c-6-5-12-6-20-6V13c8 0 14 1 20 6 6-5 12-6 20-6v21c-8 0-14 1-20 6Zm0-21v21"/><path stroke="var(--accent)" d="M24 11V4m-8 9-4-6m20 6 4-6"/>','Keep Learning','Strengthen your expertise, expand your understanding and stay curious.']
 ];
 return hero+`<section class="sv-wrap sv-block career-values"><h2 class="sv-title">What We Value</h2>
 <div>${values.map(([art,title,body])=>`<article><svg aria-hidden="true" viewBox="0 0 48 48" stroke="currentColor" fill="none" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${art}</svg><h3>${title}</h3><p>${body}</p></article>`).join('')}</div></section>
 <section class="sv-night" id="careers-apply"><div class="sv-wrap sv-block careers-panel">
 <div><h2 class="sv-title">Your Next Step Starts Here.</h2><p>If you are passionate about advisory work and committed to professional growth, we would be pleased to hear from you.</p></div>
 <div><p>Send your resume and a brief introduction to <a href="mailto:hr@saviturglobal.in">hr@saviturglobal.in</a>.</p><button class="sv-btn" type="button" data-open-application aria-haspopup="dialog">Apply Now ${arrow()}</button></div></div></section>`;
}

function enquiryFields(){
 return `<div class="sv-contact"><h2 id="sv-dialog-title">Send an enquiry</h2><p class="form-description">Choose a service and tell us what you need.</p><form id="contact-form" method="POST" action="https://api.web3forms.com/submit" novalidate><input type="hidden" name="access_key" value="47710820-8d79-4d80-973f-c024b8d7c311"><input type="hidden" name="subject" value="New Enquiry - Savitur Global Website"><input type="checkbox" name="botcheck" style="display:none" tabindex="-1" aria-hidden="true"><div class="form-field"><label for="full-name">Full Name *</label><input id="full-name" name="full_name" required autocomplete="name" aria-describedby="full-name-error"><div id="full-name-error" class="form-error" role="alert"></div></div><div class="form-field"><label for="company-name">Company Name *</label><input id="company-name" name="company_name" required autocomplete="organization" aria-describedby="company-name-error"><div id="company-name-error" class="form-error" role="alert"></div></div><div class="form-field"><label for="business-email">Business Email *</label><input id="business-email" name="business_email" type="email" required autocomplete="email" aria-describedby="business-email-error"><div id="business-email-error" class="form-error" role="alert"></div><div class="form-hint">Business address.</div></div><div class="form-field"><label for="service-required">Service Required *</label><select id="service-required" name="service_required" required aria-describedby="service-required-error"><option value="">Choose a service</option><option value="Risk & Business Advisory">Risk &amp; Business Advisory</option><option value="Government & Infrastructure Advisory">Government & Infrastructure Advisory</option><option value="General Enquiry">General Enquiry</option></select><div id="service-required-error" class="form-error" role="alert"></div></div><div class="form-field"><label for="message">Message *</label><textarea id="message" name="message" required aria-describedby="message-error" placeholder="Briefly describe the issue or project."></textarea><div id="message-error" class="form-error" role="alert"></div></div><button class="btn" type="submit" id="send-enquiry">Submit Enquiry ${arrow()}</button><p class="form-note">Please do not send confidential documents through this form.</p><p class="form-note">We use your details to respond to your enquiry.</p><div id="form-status" role="status" aria-live="polite"></div></form></div>`;
}
function contact(){
 const hero=firmCover('office.webp','GET IN TOUCH','Tell us what needs attention.',
 'Use the form below to contact Savitur Global about your business concern or infrastructure project.','after');
 const form=`<section class="sv-wrap sv-block reach-layout"><div class="reach-form">${enquiryFields()}</div>
 <aside class="reach-info"><h2 class="sv-title">Contact details</h2><p>Reach us at our Ludhiana office.</p>
 <dl><div><dt>Company</dt><dd>Savitur Global Advisians LLP</dd></div><div><dt>Location</dt><dd>Ludhiana, Punjab, India</dd></div>
 <div><dt>Business Email</dt><dd><a href="mailto:${CONFIG.businessEmail}">${CONFIG.businessEmail}</a></dd></div></dl>
 </aside></section>`;
 const next=`<section class="sv-tint"><div class="sv-wrap sv-block reach-next">
 <div><h2 class="sv-title">What happens next</h2><p>After submission:</p></div>
 <div class="sv-flow"><article><span>01</span><p>You see confirmation after successful form submission.</p></article><article><span>02</span><p>We review your enquiry for the selected practice.</p></article><article><span>03</span><p>We contact you if further details or discussion are needed.</p></article></div>
 </div></section>`;
 return hero+form+next;
}


const views={'/':home,'/about-us/':about,'/risk-business-advisory/':risk,'/government-infrastructure-advisory/':infrastructure,'/industries/':industries,'/careers/':careers,'/contact-us/':contact};

let homeObserver=null, pendingContactService='', lastRoute='';
const app=document.getElementById('app');
document.getElementById('year').textContent=new Date().getFullYear();
const metaTag=document.querySelector('meta[name="description"]');
const canonicalTag=document.querySelector('link[rel="canonical"]');
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
// Clean, crawlable paths replace hash routing. Preserve legacy bookmarks using #/path.
if(location.protocol!=='file:'&&location.hash.startsWith('#/')){
 const legacy=location.hash.slice(1);
 const legacyURL=new URL(location.origin+legacy);
 const clean=legacyURL.pathname==='/'?'/':legacyURL.pathname.replace(/\/+$/,'')+'/';
 const currentPath=clean==='/infrastructure-advisory/'?'/government-infrastructure-advisory/':clean;
 if(Object.prototype.hasOwnProperty.call(routes,currentPath)){
  history.replaceState(null,'',currentPath+legacyURL.search);
 }
}
function getRoute(){
 const raw=location.protocol==='file:'?location.hash.slice(1).split('?')[0]||'/':location.pathname;
 const base=raw.replace(/\/index\.html$/i,'/');
 const route=base==='/'?'/':base.replace(/\/+$/,'')+'/';
 return {path:routes[route]?route:'/',section:new URLSearchParams(location.protocol==="file:"?location.hash.split("?")[1]||"":location.search).get('section')};
}
function initReveals(){if(homeObserver){homeObserver.disconnect();homeObserver=null;}const els=app.querySelectorAll('.reveal');if(!('IntersectionObserver'in window)||reducedMotion){els.forEach(x=>x.classList.add('is-visible'));return;}
 const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');observer.unobserve(e.target);}});},{threshold:.09,rootMargin:'0px 0px -20px 0px'});
 homeObserver=observer;els.forEach(x=>observer.observe(x));
}
function prefillForm(){const sel=document.getElementById('service-required');if(!sel)return;sel.value=[...sel.options].some(x=>x.value===pendingContactService)?pendingContactService:'';pendingContactService='';}
async function sendForm(url,options){
 const controller=new AbortController();
 const timeout=setTimeout(()=>controller.abort(),25000);
 try {
  const response=await fetch(url,{...options,signal:controller.signal});
  const result=await response.json();
  if(!response.ok||result.success!==true)throw new Error('Submission failed');
 }finally{clearTimeout(timeout);}
}
function showStatus(status){
 if(status.isConnected && status.getClientRects().length)status.scrollIntoView({block:'nearest',behavior:'instant'});
}
function initContactForm(){const form=document.getElementById('contact-form');if(!form)return;prefillForm();form.addEventListener('submit',async event=>{
 event.preventDefault();if(form.querySelector('button[type=submit]').disabled || form.elements.botcheck.checked)return;const fields=[...form.querySelectorAll('[required]')];let valid=true,firstInvalid=null;
 fields.forEach(field=>{const error=document.getElementById(field.id+'-error');let msg='';if(!field.value.trim())msg='This field is required.';else if(field.type==='email'&&(!field.validity.valid||!/^\S+@[^\s@]+\.[^\s@.]+$/.test(field.value.trim())))msg='Enter a valid business email address.';
 field.setAttribute('aria-invalid',String(Boolean(msg)));if(error)error.textContent=msg;if(msg){valid=false;if(!firstInvalid)firstInvalid=field;}
 });
 const status=document.getElementById('form-status');status.className='';status.textContent='';if(!valid){firstInvalid.focus();return;}
 const btn=document.getElementById('send-enquiry');btn.disabled=true;
 const payload=Object.fromEntries(new FormData(form).entries());
 // Web3Forms uses 'email' for reply-to; retain the original form field and label.
 payload.email=payload.business_email;
 try{
   await sendForm(FORM_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(payload)});
   status.className='form-message success';status.textContent='Thank you for contacting Savitur Global. Your enquiry has been received.';
   form.reset();
 }catch(_error){status.className='form-message error';status.textContent='We couldn’t send your enquiry. Please try again or use the verified contact details.';}
 finally{btn.disabled=false;showStatus(status);}
 });
 form.querySelectorAll('[required]').forEach(field=>field.addEventListener('input',()=>{if(field.getAttribute('aria-invalid')==='true'){field.setAttribute('aria-invalid','false');const err=document.getElementById(field.id+'-error');if(err)err.textContent='';}}));
}

// Recognition: display/download the ORIGINAL embedded certificate; no new certificate is generated.
const recognitionDialog = document.getElementById('recognition-dialog');
const applicationDialog = document.getElementById('application-dialog');
// Keep the download destination valid on every route, even while the dialog is closed.
document.getElementById('recognition-download').href=assetUrl('recognition-certificate.jpg');
function openRecognition(){
 const certificate=assetUrl('recognition-certificate.jpg');
 document.getElementById('recognition-full-image').src=certificate;
 document.getElementById('recognition-download').href=certificate;
 if(!recognitionDialog.open)recognitionDialog.showModal();
}
function openApplication(){
 if(!applicationDialog.open){applicationDialog.showModal();document.getElementById('application-name').focus({preventScroll:true});}
}
document.addEventListener('click',event=>{
 if(event.target.closest('[data-open-recognition]'))openRecognition();
 if(event.target.closest('[data-close-recognition]'))recognitionDialog.close();
 if(event.target.closest('[data-open-application]'))openApplication();
 if(event.target.closest('[data-close-application]'))applicationDialog.close();
});
[recognitionDialog,applicationDialog].forEach(dialog=>dialog.addEventListener('click',event=>{
 if(event.target===dialog)dialog.close();
}));

const applicationForm=document.getElementById('careers-application-form');
applicationForm.addEventListener('submit',async event=>{
 event.preventDefault();
 if(applicationForm.querySelector('button[type=submit]').disabled || applicationForm.elements.botcheck.checked)return;
 const required=[...applicationForm.querySelectorAll('[required]')];
 let firstInvalid=null;
 for(const input of required){
  const value=input.value.trim();
  let error=value?'':'This field is required.';
  if(!error&&!input.checkValidity())error='Please enter a valid URL.';
  if(!error&&input.id==='application-resume-link'){
   try{
    const url=new URL(value);
    if(!['drive.google.com','docs.google.com'].includes(url.hostname.toLowerCase())||!['http:','https:'].includes(url.protocol)||url.username||url.password||(!url.pathname.slice(1)&&!url.searchParams.has('id'))){
     error='Please enter a Google Drive resume/CV link.';
    }
   }catch(_error){error='Please enter a valid Google Drive URL.';}
  }
  input.setAttribute('aria-invalid',String(Boolean(error)));
  const errorEl=document.getElementById(input.id+'-error');if(errorEl)errorEl.textContent=error;
  if(error&&!firstInvalid)firstInvalid=input;
 }
 const status=document.getElementById('application-status');status.className='';status.textContent='';
 if(firstInvalid){firstInvalid.focus();return;}
 const button=document.getElementById('submit-application');button.disabled=true;
 const payload=Object.fromEntries(new FormData(applicationForm).entries());
 // The exact Google Drive URL is sent with the other applicant details.
 payload.resume_cv_google_drive_link=payload.resume_cv_google_drive_link.trim();
 try{
  await sendForm(CAREERS_FORM_ENDPOINT,{
   method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
   body:JSON.stringify(payload)
  });

  status.className='form-message success';
  status.textContent='Your application has been submitted successfully.';
  applicationForm.reset();
 }catch(_error){
  status.className='form-message error';
  status.textContent='We couldn’t submit your application. Please try again or contact hr@saviturglobal.in.';
 }finally{button.disabled=false;showStatus(status);}
});
applicationForm.querySelectorAll('[required]').forEach(input=>{
 input.addEventListener('input',()=>{
  input.setAttribute('aria-invalid','false');
  const errorEl=document.getElementById(input.id+'-error');if(errorEl)errorEl.textContent='';
 });
});

function closeMenu(){document.querySelector('.primary-nav').classList.remove('is-open');document.querySelector('.menu-toggle').setAttribute('aria-expanded','false');document.body.classList.remove('nav-open');document.querySelector('.services-menu').classList.remove('is-open');document.querySelector('.nav-dropdown-trigger').setAttribute('aria-expanded','false');}
function renderRoute(){
 const {path,section}=getRoute(), info=routes[path];
 document.title=info.title;metaTag.setAttribute('content',info.description);
  if(canonicalTag)canonicalTag.href='https://saviturglobal.in'+path;
  for(const [key,value] of Object.entries({title:info.title,description:info.description,url:canonicalTag.href})){
   document.querySelector('meta[property="og:'+key+'"]').content=value;
  }
  const ld=document.getElementById('page-schema');
  const schema=JSON.parse(ld.textContent);
  Object.assign(schema, {name:info.title,description:info.description,url:canonicalTag.href,
   '@type':path==='/about-us/'?'AboutPage':path==='/contact-us/'?'ContactPage':'WebPage'});
  ld.textContent=JSON.stringify(schema);
 document.body.classList.toggle('sv-about',path==='/about-us/');
 const advisory = path==='/risk-business-advisory/' || path==='/government-infrastructure-advisory/';
 document.body.classList.toggle('sv-advisory',advisory || ['/industries/','/careers/','/contact-us/'].includes(path));
 document.body.classList.toggle('career-cover',path==='/careers/');
 document.body.classList.toggle('reach-cover',path==='/contact-us/');
 if(applicationDialog.open)applicationDialog.close();
 if(recognitionDialog.open)recognitionDialog.close();
 document.body.classList.toggle('sv-infra',path==='/government-infrastructure-advisory/');
 document.body.classList.add('sv-home');
 if(lastRoute || app.dataset.page!==path)app.innerHTML=views[path]();
 app.dataset.page=path;
 if(advisory && section){
   const selected=document.getElementById(section);
   if(selected && selected.matches('.sx-panel'))openService(selected.id);
 }
 lastRoute=path;
 if(path==='/')setupHome();
  else if(path==='/about-us/')app.querySelector('[data-leader]').addEventListener('click',event=>{
   if(event.metaKey||event.ctrlKey||event.altKey||event.shiftKey)return;
   event.preventDefault();const leader=app.querySelector('#leadership');
   leader.focus({preventScroll:true});leader.scrollIntoView({behavior:reducedMotion?'instant':'smooth'});
  });
  document.querySelectorAll('.header-cta,.footer-conversation .btn').forEach(el=>el.setAttribute('aria-haspopup','dialog'));
 if(path==='/industries/' && section?.startsWith('sector-')){
  document.getElementById(section)?.classList.add('is-destination');
 }
 document.querySelectorAll('[data-route]').forEach(el=>{const active=el.getAttribute('data-route')===path;el.classList.toggle('is-current',active);if(active)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current');});
 const serviceDropdown=document.querySelector('.nav-dropdown-trigger');serviceDropdown.classList.toggle('is-current',path==='/risk-business-advisory/'||path==='/government-infrastructure-advisory/');
 closeMenu();initReveals();if(path==='/contact-us/')initContactForm();
 if(section){requestAnimationFrame(()=>requestAnimationFrame(()=>{const target=document.getElementById(section);if(target?.matches('.sector-list article'))target.focus({preventScroll:true});if(target)target.scrollIntoView({behavior:reducedMotion?'auto':'smooth',block:'start'});}));}
 else window.scrollTo({top:0,behavior:'auto'});
}
window.addEventListener('popstate',renderRoute);
window.addEventListener('scroll',()=>{const back=document.querySelector('.back-top');back.classList.toggle('is-visible',window.scrollY>550);},{passive:true});
document.addEventListener('click',event=>{
 const prefill=event.target.closest('[data-prefill]');if(prefill&&!event.defaultPrevented)pendingContactService=prefill.dataset.prefill;
 const toggle=event.target.closest('.menu-toggle');if(toggle){const nav=document.querySelector('.primary-nav');const isOpen=!nav.classList.contains('is-open');nav.classList.toggle('is-open',isOpen);toggle.setAttribute('aria-expanded',String(isOpen));document.body.classList.toggle('nav-open',isOpen);}
 const drop=event.target.closest('.nav-dropdown-trigger');if(drop){const parent=drop.closest('.services-menu');const open=!parent.classList.contains('is-open');parent.classList.toggle('is-open',open);drop.setAttribute('aria-expanded',String(open));}
// Keep internal links as real URLs and update the address bar without a full reload.
const linkEl=event.target.closest('a[href^="/"]');
if(linkEl&&!event.defaultPrevented&&event.button===0&&!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey&&!linkEl.hasAttribute('download')&&linkEl.target!=='_blank'){
 const destination=new URL(linkEl.getAttribute('href'),location.href);
 const desiredPath=destination.pathname==='/'?'/':destination.pathname.replace(/\/+$/,'')+'/';
 if(destination.origin===location.origin&&Object.prototype.hasOwnProperty.call(routes,desiredPath)){
  event.preventDefault();
  const desiredURL=desiredPath+destination.search;
  if(location.protocol==='file:'){
   if(location.hash!=='#'+desiredURL)history.pushState(null,'','#'+desiredURL);
   renderRoute();return;
  }
  const now=getRoute();
  if(desiredURL!==location.pathname+location.search){
   history.pushState(null,'',desiredURL);
   renderRoute();
  }else{
   closeMenu();
   if(destination.searchParams.has('section'))renderRoute();
   else if(now.path==='/contact-us/'&&prefill)prefillForm();
   else window.scrollTo({top:0,behavior:reducedMotion?'auto':'smooth'});
  }
 }
}
 if(!event.target.closest('.services-menu')){const menu=document.querySelector('.services-menu');menu.classList.remove('is-open');document.querySelector('.nav-dropdown-trigger').setAttribute('aria-expanded','false');}
});
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu();});
document.querySelector('.back-top').addEventListener('click',()=>window.scrollTo({top:0,behavior:reducedMotion?'auto':'smooth'}));
document.querySelector('.skip-link').addEventListener('click',event=>{event.preventDefault();app.focus();app.scrollIntoView({behavior:reducedMotion?'auto':'smooth',block:'start'});});
renderRoute();

  

// Service popups (Risk and Government advisory pages)
function openService(id){
 const d=document.getElementById(id);if(!d||d.open)return;
 d.showModal();d.scrollTop=0;
}
document.addEventListener('click',e=>{
 const card=e.target.closest('.sx-card');if(card){openService(card.dataset.open);return;}
 const d=e.target.closest('.sx-panel');if(!d)return;
 if(e.target.closest('.sx-x')){d.close();return;}
 if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}
});

/* Even line endings with bounded word spacing. Keep ordinary, natively
   justified text when it already fits. For tight measures, choose line
   breaks against the browser's actual font metrics. */
(() => {
  'use strict';
  const selector = 'p, blockquote, .sx-q, .sx-body li';
  const candidates=new Set();
  let scheduled=false;
  const saved = new WeakMap(), measure = document.createRange();
  const breakpoints = new Map('account-ability account-ant action-able activ-i-ties agri-cul-ture alter-na-tive analyt-ical appli-ca-bility appli-cable appli-ca-tions aspi-ra-tion aspi-ra-tions assess-ment assign-ment assign-ments assump-tions atten-tion autho-ri-sa-tions avoid-able begin-ning bottle-necks bound-aries break-down busi-nesses calcu-la-tions capa-bil-i-ties capa-bility certifi-cates chal-lenge chal-lenges char-tered commit-ment commit-tees compa-nies compli-ance concep-tu-al-i-sa-tion condi-tions confi-den-tial config-ured confir-ma-tion consid-er-a-tion consis-tency consis-tent consul-tants consump-tion contin-uous conver-sa-tion coor-di-na-tion correc-tive culmi-nated deci-sions dele-ga-tion deliv-ering demon-strated depart-mental depart-ments depend-able depen-dence deter-mi-na-tion devel-oped devel-opers devel-oping devel-op-ment differ-ences direc-tors disburse-ment discon-nected discrep-an-cies discus-sion disrup-tions distri-bu-tion docu-men-ta-tion docu-mented docu-ments dupli-ca-tion effec-tive effec-tively effi-ciency effi-cient eligi-bility encour-aging engage-ment engage-ments entre-pre-neur-ship entre-preneur entre-pre-neurial envi-ron-ment envi-ron-ments essen-tials estab-lish estab-lished estab-lishing estab-lish-ment esti-mates eval-u-ated eval-u-ating eval-u-a-tion exam-i-na-tion exam-ining excep-tion excep-tional expen-di-ture expe-ri-ence expe-ri-ences exper-tise expla-na-tion finan-cial finan-cially foun-da-tion foun-da-tions frame-works gener-a-tion geograph-ical geogra-phies gover-nance govern-ment grad-u-ally iden-ti-fi-ca-tion iden-ti-fied imple-men-ta-tion imple-mented imple-menting impli-ca-tions improve-ment improve-ments incen-tive incen-tives incon-sis-tently inde-pen-dent indi-vidual indi-vid-uals indus-trial infor-mally infor-ma-tion infra-struc-ture insti-tu-tion insti-tu-tions inte-grated inter-na-tional intro-duc-tion inven-tory inves-ti-ga-tion inves-ti-ga-tions invest-ment invest-ments irreg-u-lar-i-ties irre-spec-tive judge-ment justi-fi-ca-tion knowl-edge manage-ment mean-ingful measure-ments multi-dis-ci-plinary objec-tives obser-va-tions offer-ings oper-ating oper-a-tional oper-a-tions oppor-tu-ni-ties organ-i-sa-tion organ-i-sa-tional organ-i-sa-tions organ-ised over-lap-ping over-sight owner-ship perfor-mance perspec-tives prac-tical prac-tices prepa-ra-tion prepared-ness presen-ta-tions previ-ously prior-i-ties proce-dures procure-ment produc-tion profes-sional profes-sion-alism profes-sionals projec-tions qual-i-fied ques-tions ratio-nale real-istic real-i-ties receiv-ables recog-ni-tion recom-mend recom-men-da-tions recon-cil-i-a-tion recon-cil-i-a-tions recur-rence rela-tion-ships rele-vance repay-ment require-ment require-ments reso-lu-tion respon-si-bil-i-ties respon-si-bility respon-sive-ness revi-sions sanc-tioned satis-fac-tion sched-ules segre-ga-tion settle-ments solu-tions some-thing spread-sheets stake-holders stan-dards state-ments stream-lined strength-ening struc-ture struc-tured struc-tures submis-sion submis-sions subse-quent subse-quently suffi-cient sustain-able tech-nical tech-nology trans-ac-tion trans-ac-tions trans-for-ma-tion tran-si-tion trans-late trans-lates trans-la-tion trans-parency trans-parent unavail-able under-lying under-stand under-standing under-take unex-plained unre-li-able util-i-sa-tion vali-da-tion veri-fi-ca-tion visi-bility walk-throughs weigh-bridge work-flows'.split(' ').map(w => [w.replace(/-/g,''),w]));
  const texts = el => {
    const nodes=[], walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) nodes.push(walker.currentNode);
    return nodes;
  };
  function restore(el) {
    const original=saved.get(el);
    if (!original) return;
    saved.delete(el);
    if (el.textContent===original.text) { el.textContent=""; el.append(...original.children); }
  }
  function needsFit(el,size) {
    for (const node of texts(el)) {
      for (const m of node.data.matchAll(/ /g)) {
        measure.setStart(node,m.index);
        measure.setEnd(node,m.index+1);
        if (measure.getBoundingClientRect().width > size*.54) return true;
      }
    }
    return false;
  }

  // A single offscreen, unwrapped copy keeps the font weights and kerning.
  function prepare(el) {
    const css=getComputedStyle(el), size=parseFloat(css.fontSize);
    const width=el.getBoundingClientRect().width-parseFloat(css.paddingLeft)-parseFloat(css.paddingRight)
      -parseFloat(css.borderLeftWidth)-parseFloat(css.borderRightWidth);
    if (!el.clientWidth || width<size*5 || !needsFit(el,size)) return null;
    const probe=document.createElement('span');
    probe.className='sv-measure';
    probe.setAttribute('aria-hidden','true');
    const text=el.textContent;
    const children=Array.from(el.childNodes);
    for(const node of children) probe.appendChild(node.cloneNode(true));
    return {el,size,width,text,children,probe,tracking:parseFloat(css.letterSpacing)||0};
  }
  function metrics(item) {
    const {text,probe,size}=item;
    const nodes=texts(probe);
    const bounds=[];
    let start=0;
    for (const node of nodes) {
      bounds.push({node, start, end:start+node.length});
      start+=node.length;
    }
    const origin=probe.getBoundingClientRect().left;
    function at(pos) {
      const b=bounds.find(b=>pos<=b.end);
      measure.setStart(b.node,pos-b.start);
      measure.collapse(true);
      return measure.getBoundingClientRect().left-origin;
    }
    const stops=[{next:0,x:0,count:0}], n=text.length;
    let count=0;
    for (const m of text.matchAll(/\S+/g)) {
      const word=m[0], end=m.index+word.length;
      const raw=word.match(/[a-zA-Z]{9,}/);
      const cuts=end<n && raw && !word.includes('@') && breakpoints.get(raw[0].toLowerCase());
      if (cuts) {
        let pos=m.index+raw.index;
        for(const c of cuts) {
          if(c==='-') {
            const x=at(pos);
            stops.push({end:pos,next:pos,right:x+size*.43,x,count,hyphen:true});
          } else pos++;
        }
      }
      const next=end<n ? end+1 : end;
      stops.push({end,next,right:at(end),x:at(next),count});
      count++;
    }
    item.stops=stops;
    item.bounds=bounds;
  }

  // Compare complete paragraphs so an early break cannot strand a word
  // at the end or force a large gap on the following line.
  function choose(item) {
    const {size,stops,width}=item, last=stops.length-1;
    let best=null;
    for (const fraction of [1,.985,.97,.95,.925,.90,.875,.85,.8]) {
      const w=width*fraction;
      const cost=[0], prev=[];
      for (let j=1;j<=last;j++) {
        const b=stops[j];
        cost[j]=Infinity;
        for (let i=j-1;i>=0;i--) {
          const a=stops[i], natural=b.right-a.x, chars=b.end-a.next;
          const gaps=b.count-a.count-(i>0&&!a.hyphen?1:0);
          const slack=(w-natural)/size;
          if (slack < -chars*.019-gaps*.046) break;
          if (!isFinite(cost[i]) || (a.hyphen && b.hyphen && gaps===0)) continue;
          const final=j===last, spare=Math.max(0,slack);
          const expansion=final?0:Math.min(spare,chars*.014+gaps*.29);
          const extra=final?0:spare-expansion;
          const penalty=slack<0?Math.pow(slack/(chars*.017+gaps*.04),2)*2:
            Math.pow(expansion/(gaps*.29+chars*.014),2)*1.8;
          const tail=final && i>0 ? Math.max(0,.32-natural/w)*9 + (a.hyphen && gaps===0?6:0) : 0;
          const score=cost[i]+1.45+penalty+tail+extra*extra*2.3+extra*1.6+
            (b.hyphen?2.6:0)+(a.hyphen&&b.hyphen?5:0);
          if(score<cost[j]){
            cost[j]=score;
            prev[j]={i,j,gaps,chars,slack,extra,final};
          }
        }
      }
      const score=cost[last]+(1-fraction)*(12+last*1.8);
      if(!isFinite(score) || (best && score>=best.score))continue;
      const lines=[];
      for(let j=last;j>0;j=prev[j].i)lines.unshift(prev[j]);
      best={fraction,score,lines};
    }
    return best;
  }

  function compose(item) {
    const plan=choose(item);
    if (!plan) return;
    const {el,stops,bounds,text,size,children}=item;
    const fragment=document.createDocumentFragment();
    for(const line of plan.lines) {
      const a=stops[line.i],b=stops[line.j];
      const span=document.createElement('span');
      span.className='sv-type-line';
      for(const part of bounds) {
        const lo=Math.max(a.next,part.start), hi=Math.min(b.end,part.end);
        if (hi<=lo)continue;
        const s=text.slice(lo,hi);
        if(part.node.parentNode===item.probe)span.append(s);
        else {
          const inner=part.node.parentNode.cloneNode(false);
          inner.textContent=s;
          span.append(inner);
        }
      }
      if (b.hyphen) span.classList.add('sv-disc');
      const usable=plan.fraction*item.width-line.extra*size;
      span.style.width=(usable/item.width*100)+'%';
      if (!line.final || line.slack<0) {
        const amount=line.slack-line.extra;
        const spacing=amount<0 ? Math.max(-.020,(amount-.08)/(line.chars+line.gaps*2.3)):
          Math.min(.014,amount/(line.chars+line.gaps*16));
        span.style.letterSpacing=(item.tracking/size+spacing)+'em';
        if (amount<0) span.style.wordSpacing='-.052em';
        if(line.gaps>0)span.classList.add('sv-full');
      }
      fragment.append(span);
      if(b.next>b.end)fragment.append(text.slice(b.end,b.next));
    }
    if(fragment.textContent!==text)return;
    saved.set(el,{text,children});
    el.textContent=""; el.append(fragment);
  }
  function fit(elements) {
    const list=elements.filter(el=>el.isConnected);
    list.forEach(restore);
    const items=list.map(prepare).filter(Boolean);
    for(const item of items)item.el.appendChild(item.probe);
    try { for(const item of items)metrics(item); }
    finally { for (const item of items) item.probe.remove(); }
    for(const item of items) {
      compose(item);
    }
  }
  function queue(el) {
    candidates.add(el);
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      const batch = Array.from(candidates);
      candidates.clear();
      fit(batch);
    });
  }
  const widths = new WeakMap();
  const observer = window.ResizeObserver && new ResizeObserver(entries => {
    for (const {target} of entries) {
      const w = target.offsetWidth;
      if (w && widths.get(target) !== w) queue(target);
      widths.set(target,w);
    }
  });
  function watch(node) {
    if (node.nodeType !== 1) return;
    if (node.matches(selector)) {
      if (observer) observer.observe(node);
      queue(node);
    }
    node.querySelectorAll(selector).forEach(el => {
      if (observer) observer.observe(el);
      queue(el);
    });
  }
  function refresh() { document.querySelectorAll(selector).forEach(queue); }
  new MutationObserver(changes => {
    for (const change of changes) {
      if (change.type === 'attributes') watch(change.target);
      else change.addedNodes.forEach(watch);
    }
  }).observe(document.body, {subtree:true,childList:true,attributes:true,attributeFilter:['hidden','open']});
  watch(document.body);
  if (document.fonts) document.fonts.ready.then(refresh);
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(refresh, 120);
  });
})();
