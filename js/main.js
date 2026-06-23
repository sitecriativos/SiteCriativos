/* =====================================================
   SITE CRIATIVOS — CRO JavaScript Engine
   Gatilhos de conversão, UX e interatividade
   ===================================================== */

'use strict';

/* ── DOM HELPERS ── */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ══════════════════════════════════════════════════════
   1. NAVBAR — sticky com comportamento de scroll
   ══════════════════════════════════════════════════════ */
(function initNavbar() {
  const navbar  = $('#navbar');
  const urgBar  = $('#urgencyBar');
  const burger  = $('#hamburger');
  const links   = $('#navLinks');

  if (!navbar) return;

  function updateNavbar() {
    const scrollY = window.scrollY;
    const barH = urgBar && urgBar.style.display !== 'none' ? urgBar.offsetHeight : 0;

    if (scrollY > 60) {
      navbar.classList.add('scrolled');
      navbar.style.top = '0';
    } else {
      navbar.classList.remove('scrolled');
      navbar.style.top = barH + 'px';
    }
  }

  window.addEventListener('scroll', updateNavbar, { passive: true });
  updateNavbar();

  // Hamburger menu
  burger && burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    links.classList.toggle('open');
    document.body.style.overflow = links.classList.contains('open') ? 'hidden' : '';
  });

  // Fechar menu ao clicar em link
  $$('a', links).forEach(a => {
    a.addEventListener('click', () => {
      burger.classList.remove('active');
      links.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
})();

/* ══════════════════════════════════════════════════════
   2. SCROLL ANIMATIONS — reveal on scroll
   ══════════════════════════════════════════════════════ */
(function initReveal() {
  // Auto-add data-reveal para seções e cards
  const autoRevealSels = [
    '.pain-card', '.step-card', '.portfolio-card',
    '.testimonial-card', '.faq-item', '.trust-logo-item',
    '.plan-card', '.section-label', '.section-headline',
    '.section-sub'
  ];

  autoRevealSels.forEach(sel => {
    $$(sel).forEach((el, i) => {
      if (!el.hasAttribute('data-reveal')) {
        el.setAttribute('data-reveal', '');
        el.style.transitionDelay = (i * 80) + 'ms';
      }
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  $$('[data-reveal]').forEach(el => observer.observe(el));
})();

/* ══════════════════════════════════════════════════════
   3. BENEFIT ITEMS — entrada lateral
   ══════════════════════════════════════════════════════ */
(function initBenefits() {
  const items = $$('.benefit-item');
  if (!items.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay || 0);
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  items.forEach(el => observer.observe(el));
})();

/* ══════════════════════════════════════════════════════
   4. COUNTER ANIMATION — métricas
   ══════════════════════════════════════════════════════ */
(function initCounters() {
  const counters = $$('.ss-metric-val');
  if (!counters.length) return;

  function animateCounter(el) {
    const target = parseInt(el.dataset.target || 0);
    const duration = 1500;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutCubic
      const ease = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * ease);
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
})();

/* ══════════════════════════════════════════════════════
   5. BILLING TOGGLE — mensal / anual
   ══════════════════════════════════════════════════════ */
(function initBillingToggle() {
  const toggle    = $('#billingToggle');
  const lblM      = $('#lblMonthly');
  const lblA      = $('#lblAnnual');
  const prices    = $$('.price-value');
  const annNotes  = $$('.price-annual-note');

  if (!toggle) return;

  let isAnnual = false;

  function updatePrices() {
    prices.forEach(el => {
      const val = isAnnual ? el.dataset.annual : el.dataset.monthly;
      // Animar troca de preço
      el.style.transform = 'scale(.8)';
      el.style.opacity = '0';
      setTimeout(() => {
        el.textContent = val;
        el.style.transform = 'scale(1)';
        el.style.opacity = '1';
      }, 180);
    });
    annNotes.forEach(el => {
      el.style.display = isAnnual ? 'block' : 'none';
    });
    lblM.classList.toggle('active', !isAnnual);
    lblA.classList.toggle('active', isAnnual);
  }

  // Estilo inicial
  prices.forEach(el => { el.style.transition = 'transform .2s, opacity .2s'; });
  lblM.classList.add('active');

  toggle.addEventListener('click', () => {
    isAnnual = !isAnnual;
    toggle.classList.toggle('active', isAnnual);
    updatePrices();
  });
})();

/* ══════════════════════════════════════════════════════
   6. FAQ ACCORDION
   ══════════════════════════════════════════════════════ */
(function initFAQ() {
  $$('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item    = btn.closest('.faq-item');
      const isOpen  = item.classList.contains('open');

      // Fechar todos
      $$('.faq-item.open').forEach(el => {
        el.classList.remove('open');
        el.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });

      // Abrir o clicado (se não estava aberto)
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
})();

/* ══════════════════════════════════════════════════════
   7. BACK TO TOP
   ══════════════════════════════════════════════════════ */
(function initBackToTop() {
  const btn = $('#backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* ══════════════════════════════════════════════════════
   8. FORMULÁRIO DE CONTATO — validação + envio
   ══════════════════════════════════════════════════════ */
(function initContactForm() {
  const form    = $('#contactForm');
  const success = $('#formSuccess');
  const submitBtn = $('#submitBtn');
  if (!form) return;

  // Máscara de telefone
  const phoneInput = $('#whatsapp');
  if (phoneInput) {
    phoneInput.addEventListener('input', function () {
      let v = this.value.replace(/\D/g, '').substring(0, 11);
      if (v.length > 6) {
        v = v.replace(/^(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
      } else if (v.length > 2) {
        v = v.replace(/^(\d{2})(\d{0,5})/, '($1) $2');
      } else if (v.length > 0) {
        v = v.replace(/^(\d{0,2})/, '($1');
      }
      this.value = v;
    });
  }

  form.addEventListener('submit', async function (e) {
    e.preventDefault();

    // Validação básica
    const name  = $('#name').value.trim();
    const email = $('#email').value.trim();
    const phone = $('#whatsapp').value.trim();
    const plan  = $('#plan').value;

    if (!name || !email || !phone || !plan) {
      shakeForm();
      showToast('Preencha todos os campos obrigatórios.', 'error');
      return;
    }

    if (!isValidEmail(email)) {
      showToast('Por favor, insira um e-mail válido.', 'error');
      return;
    }

    // Simular envio
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';

    // Salvar lead na tabela
    try {
      await fetch('tables/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name, email, phone, plan,
          business: $('#business').value.trim(),
          created: new Date().toISOString()
        })
      });
    } catch (_) { /* silently fail — mostrar sucesso de qualquer forma */ }

    // Simular delay de processamento
    await delay(1200);

    form.style.display = 'none';
    success.style.display = 'block';

    // Enviar evento de conversão (se gtag disponível)
    if (typeof gtag === 'function') {
      gtag('event', 'generate_lead', { event_category: 'form', event_label: plan });
    }
  });

  function shakeForm() {
    form.style.animation = 'shake .4s ease';
    setTimeout(() => form.style.animation = '', 400);
  }
})();

/* ══════════════════════════════════════════════════════
   9. URGÊNCIA DINÂMICA — vagas disponíveis
   ══════════════════════════════════════════════════════ */
(function initUrgency() {
  // Simula número de vagas que "diminui" com o tempo
  // Base: leitura de localStorage para consistência por sessão
  const storageKey = 'wp_slots_pro';
  let slots = parseInt(localStorage.getItem(storageKey) || '5');

  // Diminui a cada nova visita (min: 1)
  if (!sessionStorage.getItem('wp_visited')) {
    slots = Math.max(1, slots - 1);
    localStorage.setItem(storageKey, slots);
    sessionStorage.setItem('wp_visited', '1');
  }

  const slotsText = $('#proSlotsText');
  if (slotsText) {
    slotsText.innerHTML = `Apenas <strong>${slots} vaga${slots > 1 ? 's' : ''}</strong> disponível${slots > 1 ? 'is' : ''} este mês`;
  }

  const urgBar = $('#urgencyBar');
  if (urgBar) {
    urgBar.querySelector('span').innerHTML =
      `⚡ Vagas limitadas este mês — <strong>${slots} cliente${slots > 1 ? 's' : ''}</strong> ${slots > 1 ? 'restam' : 'resta'}. Garanta a sua agora.`;
  }
})();

/* ══════════════════════════════════════════════════════
   10. TOAST NOTIFICATIONS
   ══════════════════════════════════════════════════════ */
function showToast(message, type = 'info') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  toast.innerHTML = `
    <i class="fas fa-${type === 'error' ? 'circle-exclamation' : 'circle-check'}"></i>
    <span>${message}</span>
  `;

  const styles = {
    position: 'fixed', bottom: '24px', left: '50%',
    transform: 'translateX(-50%) translateY(80px)',
    background: type === 'error' ? '#ef4444' : '#10b981',
    color: '#fff', padding: '12px 20px',
    borderRadius: '50px', fontSize: '.875rem', fontWeight: '600',
    display: 'flex', alignItems: 'center', gap: '8px',
    zIndex: '9999', boxShadow: '0 8px 24px rgba(0,0,0,.3)',
    transition: 'transform .3s cubic-bezier(.34,1.56,.64,1)',
    fontFamily: 'Inter, sans-serif', whiteSpace: 'nowrap',
    maxWidth: 'calc(100vw - 48px)'
  };
  Object.assign(toast.style, styles);
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.style.transform = 'translateX(-50%) translateY(0)';
  });

  setTimeout(() => {
    toast.style.transform = 'translateX(-50%) translateY(80px)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

/* ══════════════════════════════════════════════════════
   11. SMOOTH SCROLL para links internos
   ══════════════════════════════════════════════════════ */
(function initSmoothScroll() {
  $$('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const navbarH = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - navbarH;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();

/* ══════════════════════════════════════════════════════
   12. ACTIVE NAV LINKS — highlight no scroll
   ══════════════════════════════════════════════════════ */
(function initActiveNav() {
  const sections = $$('section[id]');
  const navLinks = $$('.navbar__links a');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(s => observer.observe(s));
})();

/* ══════════════════════════════════════════════════════
   13. PLANO HIGHLIGHT ao clicar nos CTAs
   ══════════════════════════════════════════════════════ */
(function initPlanCTAHighlight() {
  $$('.plan-cta').forEach(btn => {
    btn.addEventListener('click', function () {
      const card = this.closest('.plan-card');
      const planName = card.querySelector('.plan-name')?.textContent;
      const planSelect = $('#plan');
      if (planSelect && planName) {
        planSelect.value = planName.toLowerCase().trim();
      }
    });
  });
})();

/* ══════════════════════════════════════════════════════
   14. TIMER PSICOLÓGICO — oferta expira em X horas
   ══════════════════════════════════════════════════════ */
(function initOfferTimer() {
  const timerKey  = 'wp_timer_end';
  const duration  = 24 * 60 * 60 * 1000; // 24h

  let endTime = parseInt(localStorage.getItem(timerKey) || '0');
  if (!endTime || endTime < Date.now()) {
    endTime = Date.now() + duration;
    localStorage.setItem(timerKey, endTime);
  }

  // Criar o elemento do timer
  const timerEl = document.createElement('div');
  timerEl.id = 'offerTimer';
  timerEl.className = 'offer-timer';
  timerEl.innerHTML = `
    <i class="fas fa-clock"></i>
    <span>Preço especial de lançamento expira em: </span>
    <strong id="timerDisplay">--:--:--</strong>
  `;

  // Inserir acima da seção de planos
  const plansSection = $('#planos');
  if (plansSection) {
    plansSection.insertAdjacentElement('beforebegin', timerEl);
  }

  // Injetar estilo do timer
  const style = document.createElement('style');
  style.textContent = `
    .offer-timer {
      background: linear-gradient(90deg, rgba(245,158,11,.15), rgba(239,68,68,.1));
      border: 1px solid rgba(245,158,11,.3);
      border-radius: 50px;
      padding: 10px 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      font-size: .85rem;
      color: #fbbf24;
      font-family: 'Inter', sans-serif;
      max-width: 500px;
      margin: 0 auto 24px;
    }
    .offer-timer strong { font-size: 1rem; letter-spacing: .06em; font-family: 'Syne', sans-serif; }
    .offer-timer i { color: #f97316; }
    @keyframes shake {
      0%,100%{transform:translateX(0)}
      20%,60%{transform:translateX(-6px)}
      40%,80%{transform:translateX(6px)}
    }
    .navbar__links a.active { color: #60a5fa; }
  `;
  document.head.appendChild(style);

  function updateTimer() {
    const remaining = endTime - Date.now();
    if (remaining <= 0) {
      timerEl.remove();
      return;
    }
    const h  = String(Math.floor(remaining / 3600000)).padStart(2, '0');
    const m  = String(Math.floor((remaining % 3600000) / 60000)).padStart(2, '0');
    const s  = String(Math.floor((remaining % 60000) / 1000)).padStart(2, '0');
    const disp = $('#timerDisplay');
    if (disp) disp.textContent = `${h}:${m}:${s}`;
  }

  updateTimer();
  setInterval(updateTimer, 1000);
})();

/* ══════════════════════════════════════════════════════
   15. EXIT INTENT — popup antes de sair
   ══════════════════════════════════════════════════════ */
(function initExitIntent() {
  let shown = sessionStorage.getItem('wp_exit_shown');
  if (shown) return;

  function createModal() {
    const overlay = document.createElement('div');
    overlay.id = 'exitModal';
    overlay.style.cssText = `
      position:fixed;inset:0;background:rgba(0,0,0,.7);z-index:9000;
      display:grid;place-items:center;padding:24px;
      backdrop-filter:blur(8px);animation:fadeIn .3s ease;
    `;

    overlay.innerHTML = `
      <div style="
        background:linear-gradient(160deg,#111827,#1e3a8a);
        border:1px solid rgba(37,99,235,.4);border-radius:24px;
        padding:40px 36px;max-width:480px;width:100%;text-align:center;
        position:relative;box-shadow:0 24px 64px rgba(0,0,0,.5),0 0 60px rgba(37,99,235,.2);
        font-family:'Inter',sans-serif;
      ">
        <button onclick="document.getElementById('exitModal').remove()" style="
          position:absolute;top:16px;right:16px;background:rgba(255,255,255,.1);
          border:none;color:#9ca3af;width:32px;height:32px;border-radius:50%;
          font-size:1.1rem;cursor:pointer;display:grid;place-items:center;
        ">×</button>
        <div style="font-size:2.5rem;margin-bottom:12px;">⚠️</div>
        <h3 style="font-family:'Syne',sans-serif;font-size:1.4rem;font-weight:800;margin-bottom:12px;color:#fff;">
          Espera! Antes de sair...
        </h3>
        <p style="font-size:.9rem;color:#9ca3af;line-height:1.6;margin-bottom:8px;">
          Sem um site profissional, você vai continuar <strong style="color:#f87171">perdendo clientes</strong> para o seu concorrente todos os dias.
        </p>
        <p style="font-size:.9rem;color:#d1d5db;margin-bottom:24px;">
          Que tal começar hoje com uma <strong style="color:#60a5fa">consulta gratuita</strong>?
        </p>
        <a href="https://wa.me/5511953429077?text=Ol%C3%A1%2C%20gostaria%20de%20uma%20consulta%20gratuita" target="_blank" onclick="document.getElementById('exitModal').remove()" style="
          display:inline-flex;align-items:center;gap:8px;
          background:linear-gradient(135deg,#2563eb,#06b6d4);
          color:#fff;font-weight:700;font-size:1rem;
          padding:14px 28px;border-radius:50px;text-decoration:none;
          box-shadow:0 8px 24px rgba(37,99,235,.4);
          transition:transform .2s;
        " onmouseover="this.style.transform='translateY(-2px)'" onmouseout="this.style.transform='translateY(0)'">
          <i class="fab fa-whatsapp" style="font-size:1.1rem;"></i>
          Quero minha consulta gratuita
        </a>
        <p style="font-size:.72rem;color:#4b5563;margin-top:12px;">
          Sem compromisso. Sem spam.
        </p>
      </div>
    `;

    const style = document.createElement('style');
    style.textContent = `@keyframes fadeIn{from{opacity:0}to{opacity:1}}`;
    document.head.appendChild(style);

    document.body.appendChild(overlay);
    overlay.addEventListener('click', e => {
      if (e.target === overlay) overlay.remove();
    });

    sessionStorage.setItem('wp_exit_shown', '1');
  }

  // Desktop: mouseout do viewport
  document.addEventListener('mouseleave', function handler(e) {
    if (e.clientY <= 0) {
      document.removeEventListener('mouseleave', handler);
      setTimeout(createModal, 300);
    }
  });

  // Mobile: back button / visibilidade
  let pageHide = false;
  window.addEventListener('pagehide', () => { pageHide = true; });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && !pageHide && !sessionStorage.getItem('wp_exit_shown')) {
      sessionStorage.setItem('wp_exit_shown', '1');
    }
  });
})();

/* ══════════════════════════════════════════════════════
   UTILIDADES
   ══════════════════════════════════════════════════════ */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/* ══════════════════════════════════════════════════════
   16. PARALLAX SUTIL no hero
   ══════════════════════════════════════════════════════ */
(function initParallax() {
  const orb1 = $('.hero__orb--1');
  const orb2 = $('.hero__orb--2');
  if (!orb1 || !orb2) return;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    orb1.style.transform = `translateY(${scrollY * 0.3}px)`;
    orb2.style.transform = `translateY(${scrollY * 0.15}px)`;
  }, { passive: true });
})();

/* ══════════════════════════════════════════════════════
   17. INDICADOR DE PROGRESSO DE LEITURA
   ══════════════════════════════════════════════════════ */
(function initReadingProgress() {
  const bar = document.createElement('div');
  bar.style.cssText = `
    position:fixed;top:0;left:0;height:3px;width:0;
    background:linear-gradient(90deg,#2563eb,#06b6d4);
    z-index:1001;transition:width .1s linear;border-radius:0 3px 3px 0;
  `;
  document.body.prepend(bar);

  window.addEventListener('scroll', () => {
    const total  = document.body.scrollHeight - window.innerHeight;
    const pct    = total > 0 ? (window.scrollY / total) * 100 : 0;
    bar.style.width = pct + '%';
  }, { passive: true });
})();

console.log('%c🚀 WebPro CRO Engine iniciado', 'color:#60a5fa;font-size:12px;font-weight:bold;');
