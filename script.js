/* =========================================
   Mimos do Coração — Scripts
   ========================================= */

(() => {
  'use strict';

  /* ---------- Menu mobile ---------- */
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      nav.classList.toggle('is-open');
      menuToggle.classList.toggle('is-open');
      const isOpen = nav.classList.contains('is-open');
      menuToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
    });

    // Fecha o menu ao clicar em um link (mobile)
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        menuToggle.classList.remove('is-open');
      });
    });
  }

  /* ---------- Header sombra ao rolar ---------- */
  const header = document.getElementById('header');
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 20) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Animação de entrada (fade-in) ---------- */
  const animatedElements = document.querySelectorAll(
    '.cat-card, .product, .plan, .gallery__item, .testimonial, .feature, .section__header'
  );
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

  /* ---------- Formulário de contato ---------- */
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');

  if (form && feedback) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const subject = form.subject.value;
      const message = form.message.value.trim();

      if (!name || !email) {
        showFeedback('Por favor, preencha pelo menos o nome e o contato.', false);
        return;
      }

      // Monta a mensagem para WhatsApp (substitua o número quando disponível)
      const text = encodeURIComponent(
        `Olá! Sou ${name}.\n` +
        `Contato: ${email}\n` +
        `Assunto: ${subject}\n` +
        (message ? `Mensagem: ${message}` : '')
      );
      const phone = ''; // ex: '244900000000' — atualize com o WhatsApp da loja
      const url = phone
        ? `https://wa.me/${phone}?text=${text}`
        : `https://wa.me/?text=${text}`;

      showFeedback('Pedido pronto para envio! Abrindo WhatsApp...', true);

      setTimeout(() => {
        window.open(url, '_blank');
        form.reset();
      }, 600);
    });
  }

  function showFeedback(message, success) {
    if (!feedback) return;
    feedback.textContent = message;
    feedback.hidden = false;
    feedback.style.background = success ? '#e8f5e9' : '#fde7eb';
    feedback.style.color = success ? '#2e7d32' : '#8e0e3f';
  }

  /* ---------- Ano dinâmico no footer (se existir) ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
