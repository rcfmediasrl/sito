document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('is-open');
      body.classList.toggle('menu-open');
    });

    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        body.classList.remove('menu-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const slides = Array.from(document.querySelectorAll('.hero__slide'));
  const dots = Array.from(document.querySelectorAll('.hero__dot'));
  let currentSlide = 0;

  if (slides.length > 1) {
    const showSlide = index => {
      slides.forEach((slide, i) => slide.classList.toggle('is-active', i === index));
      dots.forEach((dot, i) => dot.classList.toggle('is-active', i === index));
      currentSlide = index;
    };

    setInterval(() => {
      const next = (currentSlide + 1) % slides.length;
      showSlide(next);
    }, 5500);
  }

  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    reveals.forEach(el => observer.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-visible'));
  }

  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');
  if (form) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.checkValidity()) {
        if (feedback) feedback.textContent = 'Compila correttamente i campi obbligatori e accetta la privacy policy.';
        form.reportValidity();
        return;
      }

      const data = new FormData(form);
      const nome = data.get('nome')?.toString().trim() || '';
      const email = data.get('email')?.toString().trim() || '';
      const telefono = data.get('telefono')?.toString().trim() || '';
      const citta = data.get('citta')?.toString().trim() || '';
      const messaggio = data.get('messaggio')?.toString().trim() || '';

      const subject = encodeURIComponent(`Richiesta contatto sito web - ${nome}`);
      const bodyLines = [
        `Nome: ${nome}`,
        `Email: ${email}`,
        `Telefono: ${telefono || 'Non indicato'}`,
        `Città: ${citta || 'Non indicata'}`,
        '',
        'Messaggio:',
        messaggio
      ];

      const body = encodeURIComponent(bodyLines.join('\n'));
      const mailto = `mailto:direzione@infogeneralsolutions.it?subject=${subject}&body=${body}`;

      if (feedback) feedback.textContent = 'Apertura del tuo client email in corso…';
      window.location.href = mailto;
    });
  }
});
