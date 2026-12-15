const projects={
  shop: {
    title: 'Kraftique Bliss',
    meta: 'E-COMMERCE & WEBSITE INTERN · APRIL 2026–PRESENT',
    intro: 'Kraftique Bliss sells clothing, bags and home décor made with Indian textiles.',
    role: 'I update the product listings and adjust the layout of pages in the shop.',
    detail: 'I review how shoppers interact with the site to help decide which content and layouts to change.',
    links: [['Visit the shop', 'https://www.kraftiquebliss.com/']],
    images: [['kraftique-bliss.jpg', 'Woven bags and bangles from the Kraftique Bliss storefront']],
    note: 'Photo from the Kraftique Bliss homepage.'
  },
  smile: {
    title: 'Smile Bright',
    meta: 'WEB DESIGN · NONPROFIT',
    intro: 'Smile Bright is a student-run nonprofit that teaches teenagers about dental health.',
    role: 'I designed the group’s website in Wix.',
    detail: '',
    links: [['Visit Smile Bright', 'https://porfoliodesigns.wixsite.com/smile-bright']],
    images: [['smile-bright.png', 'Smile Bright website design']],
    note: 'My original Smile Bright website design.'
  },
polipatch:{title:'PoliPatch',meta:'STUDENT PROJECT · EDITORIAL & WEB DESIGN',intro:'A digital political publication with editorial layouts and organized story categories.',role:'I designed the publication’s layouts and the way stories are grouped. The project brings together typography, photography, and a structure for browsing different viewpoints.',detail:'The website presents articles, featured stories, and space for discussion. The screenshot shows the student design, including sample content.',links:[['Visit project','https://polipatch.org/']],images:[['polipatch.png','Full PoliPatch student website design']],note:'Original project screenshot from aanya.studio. Sample content is part of the original student project.'},
environment:{title:'Environmental Science Study Guide',meta:'STUDENT PROJECT · WEB DESIGN · WIX',intro:'An environmental science study guide organized into eight units, with quizzes and learning resources.',role:'I built the study guide in Wix, bringing the unit content, study materials, and quizzes together in one website.',detail:'This project gave me practice organizing a larger collection of educational content and designing a consistent structure for students to explore.',links:[['Visit study guide','https://porfoliodesigns.wixsite.com/apesstudyguide']],images:[['environment.png','Full Environmental Science Study Guide website design']],note:'Original project screenshot from aanya.studio.'},
social:{title:'Design around campus',meta:'CAL POLY GrC & HER CAMPUS · SOCIAL MEDIA DESIGN',intro:'Graphics and short-form content for two campus communities.',role:'As Social Media Marketing Manager for Cal Poly’s Graphic Communication department from March to June 2026, I created content for Instagram, LinkedIn, and Facebook, working with faculty and student groups on event promotion. I also contributed branded graphics and short-form content to Her Campus.',detail:'The work below includes department announcements, event promotions, and student-facing social content.',links:[['Her Campus profile','https://www.hercampus.com/author/aanya-shah/']],images:[['grc-1.png','Cal Poly GrC social graphic'],['grc-2.png','Cal Poly GrC social graphic'],['grc-3.png','Cal Poly GrC social graphic'],['grc-4.png','Cal Poly GrC social graphic'],['her-campus-1.png','Her Campus Cal Poly social graphic'],['her-campus-2.jpg','Her Campus Cal Poly social graphic'],['her-campus-3.jpg','Her Campus Cal Poly social graphic']],note:'Original graphics from aanya.studio.'},
community:{title:'Active Circle',meta:'CO-FOUNDER & CEO · 2020–2025 · COMMUNITY & WEB DESIGN',intro:'A nonprofit I co-founded to bring people together through community activities.',role:'I organized fundraisers and community events, built partnerships, and designed the nonprofit’s website. I received the President’s Volunteer Service Award at the Gold level.',detail:'Active Circle began in May 2020. In 2024, my co-founder Nivriti Vira and I shared the story of starting the organization in India Currents.',links:[['Visit Active Circle','https://www.theactivecircle.org/'],['Read our story','https://indiacurrents.com/active-circle-a-middle-school-vision-turned-reality/']],images:[['active-circle.png','Early Active Circle website design from Aanya’s portfolio']],note:'An earlier website design from aanya.studio; the organization’s current website has since changed.'}
};
const dialog=document.querySelector('#project-dialog');let lastTrigger;
function escapeHTML(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
document.querySelectorAll('[data-project]').forEach(button=>button.addEventListener('click',()=>{const p=projects[button.dataset.project];lastTrigger=button;document.querySelector('#dialog-content').innerHTML=`<div class="project-meta">${escapeHTML(p.meta)}</div><h2 id="dialog-title">${escapeHTML(p.title)}</h2><p>${escapeHTML(p.intro)}</p><h3>My contribution</h3><p>${escapeHTML(p.role)}</p><p>${escapeHTML(p.detail)}</p><div class="project-links">${p.links.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${escapeHTML(t)}</a>`).join('')}</div><div class="project-gallery ${p.images.length===1?'single':''}">${p.images.map(([s,a])=>`<img src="assets/${s}" alt="${escapeHTML(a)}" loading="lazy">`).join('')}</div><p class="image-note">${escapeHTML(p.note)}</p>`;dialog.showModal();dialog.scrollTop=0;}));
document.querySelector('#close-dialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
dialog.addEventListener('close',()=>lastTrigger?.focus());
