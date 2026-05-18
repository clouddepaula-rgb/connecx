/* ================================================================
   PORTFOLIO PRIVADO — Gabriel de Paula
   Script: i18n, Supabase fetch, render dinâmico, scroll reveal
   ================================================================ */

// ─── TRANSLATIONS ─────────────────────────────────────────
const i18n = {
  pt: {
    nav_tag:"Portfólio Privado", nav_cta:"Falar comigo",
    hero_badge:"⚡ Desenvolvedor Full Stack · Vibe Coder",
    hero_h1_line1:"Construo o digital", hero_h1_line2:"que outros apenas prometem.",
    hero_sub:"Gabriel de Paula. Desenvolvedor que une IA, velocidade e código real\npara entregar landing pages, apps e sistemas do zero — sem enrolação.",
    hero_cta1:"Ver projetos →", hero_cta2:"Falar no WhatsApp",
    stat1_num:"20+", stat1_label:"Projetos entregues",
    stat2_num:"5", stat2_label:"IAs no processo",
    stat3_num:"3x", stat3_label:"Velocidade tradicional",
    footer_copy:"© 2026 Gabriel de Paula · Connecx", code_status:"Rodando em produção",
    skills_label:"Stack & Habilidades", skills_h2:"Tecnologia como vantagem competitiva.",
    skills_p:"Cada ferramenta aqui tem um propósito. Usadas juntas, entregam resultado acima do padrão.",
    ai_bar_label:"IAs no processo:",
    proj_label:"Projetos", proj_h2:"O que já foi construído.", proj_sub:"Clique em um projeto para ver ao vivo.",
    visit_live:"Visitar ao vivo ↗",
    apps_label:"Aplicações", apps_h2:"Aplicações reais em produção.", apps_sub:"Soluções completas — do banco de dados à interface.",
    process_label:"Processo", process_h2:"Da ideia ao ar — sem burocracia.",
    cta_label:"Contato", cta_h2:"Gostou do que viu?\nVamos construir juntos.",
    cta_p:"Me conta sua ideia. Orçamento rápido, resposta no mesmo dia.",
    cta_btn:"Falar no WhatsApp →", cta_note:"Resposta rápida. Orçamento sem enrolação.",
    view_project:"Ver projeto →", view_app:"Ver aplicação →",
  },
  en: {
    nav_tag:"Private Portfolio", nav_cta:"Talk to me",
    hero_badge:"⚡ Full Stack Developer · Vibe Coder",
    hero_h1_line1:"I build the digital", hero_h1_line2:"others only promise.",
    hero_sub:"Gabriel de Paula. Developer combining AI, speed and real code\nto deliver landing pages, apps and systems from scratch — no nonsense.",
    hero_cta1:"See projects →", hero_cta2:"Chat on WhatsApp",
    stat1_num:"20+", stat1_label:"Projects delivered",
    stat2_num:"5", stat2_label:"AIs in the process",
    stat3_num:"3x", stat3_label:"Traditional speed",
    footer_copy:"© 2026 Gabriel de Paula · Connecx", code_status:"Running in production",
    skills_label:"Stack & Skills", skills_h2:"Technology as a competitive advantage.",
    skills_p:"Every tool here has a purpose. Used together, they deliver above-standard results.",
    ai_bar_label:"AIs in the process:",
    proj_label:"Projects", proj_h2:"What has already been built.", proj_sub:"Click a project to see it live.",
    visit_live:"Visit live ↗",
    apps_label:"Applications", apps_h2:"Real applications in production.", apps_sub:"Complete solutions — from database to interface.",
    process_label:"Process", process_h2:"From idea to live — no bureaucracy.",
    cta_label:"Contact", cta_h2:"Liked what you saw?\nLet's build together.",
    cta_p:"Tell me your idea. Quick quote, same-day response.",
    cta_btn:"Chat on WhatsApp →", cta_note:"Fast response. No-nonsense quote.",
    view_project:"View project →", view_app:"View application →",
  },
  es: {
    nav_tag:"Portafolio Privado", nav_cta:"Hablar conmigo",
    hero_badge:"⚡ Desarrollador Full Stack · Vibe Coder",
    hero_h1_line1:"Construyo lo digital", hero_h1_line2:"que otros solo prometen.",
    hero_sub:"Gabriel de Paula. Desarrollador que une IA, velocidad y código real\npara entregar landing pages, apps y sistemas desde cero — sin rodeos.",
    hero_cta1:"Ver proyectos →", hero_cta2:"Chatear en WhatsApp",
    stat1_num:"20+", stat1_label:"Proyectos entregados",
    stat2_num:"5", stat2_label:"IAs en el proceso",
    stat3_num:"3x", stat3_label:"Velocidad tradicional",
    footer_copy:"© 2026 Gabriel de Paula · Connecx", code_status:"Corriendo en producción",
    skills_label:"Stack y Habilidades", skills_h2:"Tecnología como ventaja competitiva.",
    skills_p:"Cada herramienta aquí tiene un propósito. Usadas juntas, entregan resultados por encima del estándar.",
    ai_bar_label:"IAs en el proceso:",
    proj_label:"Proyectos", proj_h2:"Lo que ya fue construido.", proj_sub:"Haz clic en un proyecto para verlo en vivo.",
    visit_live:"Visitar en vivo ↗",
    apps_label:"Aplicaciones", apps_h2:"Aplicaciones reales en producción.", apps_sub:"Soluciones completas — de la base de datos a la interfaz.",
    process_label:"Proceso", process_h2:"De la idea al aire — sin burocracia.",
    cta_label:"Contacto", cta_h2:"¿Te gustó lo que viste?\nConstruyamos juntos.",
    cta_p:"Cuéntame tu idea. Presupuesto rápido, respuesta el mismo día.",
    cta_btn:"Chatear en WhatsApp →", cta_note:"Respuesta rápida. Presupuesto sin rodeos.",
    view_project:"Ver proyecto →", view_app:"Ver aplicación →",
  }
};

// ─── LANGUAGE SWITCHER ────────────────────────────────────
let currentLang = 'pt';
function applyLang(lang) {
  currentLang = lang;
  const t = i18n[lang];
  document.documentElement.setAttribute('data-lang', lang);
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') el.placeholder = t[key];
      else el.innerHTML = t[key].replace(/\n/g, '<br>');
    }
  });
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });
  localStorage.setItem('portfolio_lang', lang);
}
document.getElementById('langSwitcher').addEventListener('click', e => {
  const btn = e.target.closest('.lang-btn');
  if (btn) applyLang(btn.getAttribute('data-lang'));
});
applyLang(localStorage.getItem('portfolio_lang') || 'pt');

// ─── NAV SCROLL ──────────────────────────────────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => { nav.classList.toggle('scrolled', window.scrollY > 60); }, { passive: true });

// ─── NAV LOGO ────────────────────────────────────────────
const navLogoEl = document.getElementById('navLogoText');
if (navLogoEl && !navLogoEl.innerHTML) navLogoEl.innerHTML = 'gabriel<span>depaula</span>';

// ─── MOBILE MENU ─────────────────────────────────────────
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const spans = navToggle.querySelectorAll('span');
    const isOpen = navLinks.classList.contains('open');
    spans[0].style.transform = isOpen ? 'rotate(45deg) translate(5px,5px)' : '';
    spans[1].style.opacity = isOpen ? '0' : '';
    spans[2].style.transform = isOpen ? 'rotate(-45deg) translate(5px,-5px)' : '';
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.querySelectorAll('span').forEach(s => { s.style.transform=''; s.style.opacity=''; });
    });
  });
}

// ─── SCROLL REVEAL ───────────────────────────────────────
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('in'); observer.unobserve(entry.target); }});
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ─── SMOOTH SCROLL ──────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior:'smooth', block:'start' }); }
  });
});

// ─── INIT DINÂMICO ──────────────────────────────────────
document.addEventListener('DOMContentLoaded', async () => { await loadDynamicPortfolio(); });

async function loadDynamicPortfolio() {
  const [config, siteConfig, skills, processSteps, projects, apps] = await Promise.all([
    ConnecxDB.getPortfolioConfig(),
    ConnecxDB.getSiteConfig(),
    ConnecxDB.getPortfolioSkills(),
    ConnecxDB.getPortfolioProcess(),
    ConnecxDB.getPortfolioPrivado(),
    ConnecxDB.getPortfolioApps()
  ]);

  // WhatsApp dinâmico
  const waNumber = (config && config.whatsapp_number) || (siteConfig && siteConfig.whatsapp_number) || '5513988169425';
  const waMessage = (config && config.whatsapp_message) || (siteConfig && siteConfig.whatsapp_message) || 'Oi Gabriel, vi seu portfólio!';
  const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(waMessage)}`;
  ['navCtaBtn','heroWhatsappBtn','ctaWhatsappBtn'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.href = waUrl;
  });

  // Override i18n PT com dados do CMS
  if (config) {
    Object.keys(config).forEach(key => {
      if (i18n.pt[key] !== undefined) i18n.pt[key] = config[key];
    });
    if (config.footer_copy) i18n.pt.footer_copy = config.footer_copy;
    // Social links
    if (config.social_linkedin) {
      const el = document.getElementById('footerLinkedin');
      if (el) el.href = config.social_linkedin.startsWith('http') ? config.social_linkedin : 'https://' + config.social_linkedin;
    }
    if (config.social_instagram) {
      const el = document.getElementById('footerInstagram');
      if (el) el.href = config.social_instagram.startsWith('http') ? config.social_instagram : 'https://' + config.social_instagram;
    }
    if (config.social_email) {
      const el = document.getElementById('footerEmail');
      if (el) { let m = config.social_email; if (!m.startsWith('mailto:') && m.includes('@')) m = 'mailto:' + m; el.href = m; }
    }
  }

  // Render seções
  if (skills && skills.length > 0) {
    skills.forEach((s,i) => { i18n.pt[`sk${i+1}_title`] = s.title; i18n.pt[`sk${i+1}_desc`] = s.description; });
    renderSkills(skills);
  }
  if (processSteps && processSteps.length > 0) {
    processSteps.forEach((s,i) => { i18n.pt[`step${i+1}_title`] = s.title; i18n.pt[`step${i+1}_desc`] = s.description; });
    renderProcess(processSteps);
  }
  if (projects && projects.length > 0) renderProjects(projects);
  if (apps && apps.length > 0) renderApps(apps);

  applyLang(currentLang);
}

// ─── RENDER: SKILLS ─────────────────────────────────────
function renderSkills(skills) {
  const grid = document.getElementById('skillsGrid');
  if (!grid) return;
  grid.innerHTML = skills.map((s,i) => `
    <div class="skill-card reveal" style="--d:${(i*.06).toFixed(2)}s">
      <div class="skill-icon">${s.icon}</div>
      <h3 data-i18n="sk${i+1}_title">${s.title}</h3>
      <p data-i18n="sk${i+1}_desc">${s.description}</p>
      <div class="skill-tools">
        ${s.tools.split(',').map(t => `<span>${t.trim()}</span>`).join('')}
      </div>
    </div>
  `).join('');
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ─── RENDER: PROCESS ────────────────────────────────────
function renderProcess(steps) {
  const container = document.getElementById('processSteps');
  if (!container) return;
  container.innerHTML = steps.map((s,i) => `
    <div class="process-step reveal" style="--d:${(i*.06).toFixed(2)}s">
      <div class="step-num">${s.step_num}</div>
      <h4 data-i18n="step${i+1}_title">${s.title}</h4>
      <p data-i18n="step${i+1}_desc">${s.description}</p>
    </div>
    ${i < steps.length - 1 ? '<div class="process-arrow">→</div>' : ''}
  `).join('');
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ─── RENDER: PROJECTS ───────────────────────────────────
function renderProjects(projects) {
  const tabsContainer = document.getElementById('projectTabs');
  if (!tabsContainer) return;
  window.portfolioProjects = projects;
  tabsContainer.innerHTML = projects.map((p,i) => `
    <button class="project-tab ${i===0?'active':''}" data-project="${i}">
      <span class="tab-num">${(i+1).toString().padStart(2,'0')}</span>
      <span class="tab-info">
        <strong>${p.title}</strong>
        <small>${p.subtitle||p.category||''}</small>
      </span>
    </button>
  `).join('');
  setupProjectTabs(projects);
  if (projects.length > 0) loadProjectIframe(projects[0]);
}

function loadProjectIframe(project) {
  const iframe = document.getElementById('portfolioIframe');
  const loader = document.getElementById('iframeLoader');
  const urlEl = document.getElementById('browserUrl');
  const visitBtn = document.getElementById('browserVisitBtn');
  if (!iframe) return;
  const url = project.url_href || project.url_display || '';
  const displayUrl = project.url_display || url.replace(/^https?:\/\//, '');
  if (urlEl) urlEl.textContent = displayUrl;
  if (visitBtn) {
    if (url) { visitBtn.href = url.startsWith('http') ? url : 'https://'+url; visitBtn.style.display=''; }
    else visitBtn.style.display = 'none';
  }
  if (url && loader) {
    loader.style.display = 'flex'; iframe.style.opacity = '0';
    iframe.src = url.startsWith('http') ? url : 'https://'+url;
  }
}

function setupProjectTabs(projects) {
  const tabs = document.querySelectorAll('.project-tab');
  const iframe = document.getElementById('portfolioIframe');
  const loader = document.getElementById('iframeLoader');
  if (iframe && !iframe._listenerAdded) {
    iframe._listenerAdded = true;
    iframe.addEventListener('load', () => { if (loader) loader.style.display='none'; iframe.style.opacity='1'; scalePortfolioIframe(); });
  }
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const idx = parseInt(tab.getAttribute('data-project'));
      tabs.forEach(t => t.classList.remove('active')); tab.classList.add('active');
      const project = (projects||window.portfolioProjects)?.[idx];
      if (project) loadProjectIframe(project);
    });
  });
}

function scalePortfolioIframe() {
  const wrapper = document.querySelector('.iframe-wrapper');
  const iframe = document.getElementById('portfolioIframe');
  if (!wrapper || !iframe) return;
  const wW = wrapper.clientWidth, wH = wrapper.clientHeight;
  if (wW < 600) { iframe.style.width='100%'; iframe.style.height='100%'; iframe.style.transform='scale(1)'; }
  else { const scale = wW/1280; iframe.style.width='1280px'; iframe.style.transform=`scale(${scale})`; if(scale>0) iframe.style.height=`${wH/scale}px`; }
}
window.addEventListener('load', scalePortfolioIframe);
window.addEventListener('resize', scalePortfolioIframe);

// ─── RENDER: APPS ───────────────────────────────────────
function renderApps(apps) {
  const grid = document.getElementById('appsGrid');
  if (!grid) return;
  grid.innerHTML = apps.map((app,i) => {
    const url = app.url_href || app.url_display || '';
    const displayUrl = app.url_display || url.replace(/^https?:\/\//, '') || '';
    const techPills = (app.tech_stack || '').split(',').filter(t=>t.trim()).map(t => `<span>${t.trim()}</span>`).join('');
    return `
    <div class="app-card reveal" style="--d:${(i*.08).toFixed(2)}s">
      <div class="app-card-header">
        <div class="app-icon">${app.icon || '🚀'}</div>
        <div>
          <h3>${app.title}</h3>
          <span class="app-category">${app.category || ''}</span>
        </div>
      </div>
      <p class="app-desc">${app.description || ''}</p>
      ${techPills ? `<div class="app-tech">${techPills}</div>` : ''}
      <div class="app-footer">
        <span class="app-url">${displayUrl}</span>
        ${url ? `<a href="${url.startsWith('http')?url:'https://'+url}" target="_blank" rel="noopener" class="app-link">${i18n[currentLang].view_app || 'Ver →'}</a>` : ''}
      </div>
    </div>`;
  }).join('');
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}
