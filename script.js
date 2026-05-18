/* =========================================
   Mimos do Coração — Scripts
   Foco: conversão (urgência + feedback)
   ========================================= */

(() => {
  'use strict';

  /* ===========================
     Configurações
     =========================== */
  const CONFIG = {
    // Atualize com o número real da loja (formato internacional, sem +)
    whatsappNumber: '', // ex: '244900000000'
    // Duração da promoção em horas (countdown)
    promoHours: 6,
  };

  /* ===========================
     Menu mobile
     =========================== */
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      menuToggle.classList.toggle('is-open', open);
      menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      document.body.style.overflow = open ? 'hidden' : '';
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        menuToggle.classList.remove('is-open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ===========================
     Header sombra ao rolar
     =========================== */
  const header = document.getElementById('header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 20);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ===========================
     Countdown promocional
     =========================== */
  const countdownEl = document.getElementById('countdown');
  if (countdownEl) {
    // Persiste o término no localStorage para que não reinicie a cada refresh
    const KEY = 'mdc_promo_end';
    let end = parseInt(localStorage.getItem(KEY) || '0', 10);
    const now = Date.now();
    if (!end || end < now) {
      end = now + CONFIG.promoHours * 60 * 60 * 1000;
      localStorage.setItem(KEY, String(end));
    }

    const pad = (n) => String(n).padStart(2, '0');
    const tick = () => {
      const diff = Math.max(0, end - Date.now());
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      countdownEl.textContent = `${pad(h)}:${pad(m)}:${pad(s)}`;
      if (diff <= 0) {
        countdownEl.textContent = 'encerrada';
        clearInterval(timer);
      }
    };
    tick();
    const timer = setInterval(tick, 1000);
  }

  /* ===========================
     Animações de entrada
     =========================== */
  const animatedSelectors = [
    '.cat-card', '.product', '.plan',
    '.gallery__item', '.testimonial', '.feature',
    '.section__header', '.newsletter'
  ];
  const animatedElements = document.querySelectorAll(animatedSelectors.join(','));
  animatedElements.forEach((el) => el.classList.add('fade-in'));

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );
    animatedElements.forEach((el) => observer.observe(el));
  } else {
    animatedElements.forEach((el) => el.classList.add('is-visible'));
  }

  /* ===========================
     Validação do formulário (campo a campo)
     =========================== */
  const setFieldState = (input, state) => {
    const field = input.closest('.field');
    if (!field) return;
    field.classList.remove('field--filled', 'field--error');
    if (state === 'filled') field.classList.add('field--filled');
    if (state === 'error') field.classList.add('field--error');
  };

  document.querySelectorAll('.field input, .field textarea, .field select').forEach((input) => {
    input.addEventListener('blur', () => {
      if (input.value.trim()) setFieldState(input, 'filled');
      else setFieldState(input, '');
    });
    input.addEventListener('input', () => {
      if (input.closest('.field')?.classList.contains('field--error') && input.value.trim()) {
        setFieldState(input, 'filled');
      }
    });
  });

  /* ===========================
     Máscara simples para WhatsApp/telefone
     =========================== */
  const phoneInput = document.getElementById('phone');
  if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
      let v = e.target.value.replace(/[^\d+\s]/g, '');
      // garante prefixo +244 se o usuário digitar só dígitos
      if (v && !v.startsWith('+')) {
        if (v.startsWith('244')) v = '+' + v;
        else if (/^\d/.test(v)) v = '+244 ' + v;
      }
      e.target.value = v;
    });
  }

  /* ===========================
     Formulário de contato → WhatsApp
     =========================== */
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');

  if (form && feedback) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = form.name.value.trim();
      const phone = form.phone.value.trim();
      const subject = form.subject.value;
      const message = form.message.value.trim();

      let hasError = false;
      if (!name) { setFieldState(form.name, 'error'); hasError = true; }
      if (!phone) { setFieldState(form.phone, 'error'); hasError = true; }

      if (hasError) {
        showFeedback('Por favor, preencha o nome e o WhatsApp.', 'error');
        return;
      }

      const text = encodeURIComponent(
        `🌹 Olá, Mimos do Coração!\n` +
        `Sou ${name}.\n` +
        `Contato: ${phone}\n` +
        `Tipo de mimo: ${subject}\n` +
        (message ? `Mensagem: ${message}` : '')
      );
      const url = CONFIG.whatsappNumber
        ? `https://wa.me/${CONFIG.whatsappNumber}?text=${text}`
        : `https://wa.me/?text=${text}`;

      // Estado de loading
      const btn = form.querySelector('button[type="submit"]');
      const original = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = '⏳ Enviando...';

      showFeedback('✓ Pedido pronto! Abrindo WhatsApp...', 'success');

      setTimeout(() => {
        window.open(url, '_blank');
        form.reset();
        document.querySelectorAll('.field').forEach(f =>
          f.classList.remove('field--filled', 'field--error')
        );
        btn.disabled = false;
        btn.innerHTML = original;
        setTimeout(() => { feedback.hidden = true; }, 3000);
      }, 700);
    });
  }

  function showFeedback(message, type) {
    if (!feedback) return;
    feedback.textContent = message;
    feedback.hidden = false;
    feedback.classList.remove('form-feedback--success', 'form-feedback--error');
    feedback.classList.add(`form-feedback--${type}`);
  }

  /* ===========================
     Newsletter
     =========================== */
  const newsletter = document.getElementById('newsletterForm');
  if (newsletter) {
    newsletter.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('newsletterEmail');
      const email = emailInput.value.trim();
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!valid) {
        emailInput.closest('.field').classList.add('field--error');
        emailInput.focus();
        return;
      }

      const btn = newsletter.querySelector('button');
      const original = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = '✓ Cadastrado!';
      btn.style.background = 'var(--c-success)';

      setTimeout(() => {
        newsletter.reset();
        emailInput.closest('.field').classList.remove('field--error', 'field--filled');
        btn.disabled = false;
        btn.innerHTML = original;
        btn.style.background = '';
      }, 2500);
    });
  }

  /* ===========================
     Ano dinâmico no footer
     =========================== */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
