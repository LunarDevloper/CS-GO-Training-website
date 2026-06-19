const Nav = {
  init() {
    const toggle = document.querySelector('.nav-toggle');
    const nav = document.querySelector('.nav');

    const closeMenu = () => {
      if (!toggle || !nav) return;
      toggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('is-open');
    };

    if (toggle && nav) {
      toggle.addEventListener('click', () => {
        const isOpen = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!isOpen));
        nav.classList.toggle('is-open', !isOpen);
      });

      nav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeMenu);
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closeMenu();
      });

      window.addEventListener('resize', () => {
        if (window.innerWidth > 768) closeMenu();
      });
    }

    const backTop = document.querySelector('.footer-back-top');
    if (backTop) {
      backTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    const form = document.querySelector('.contact-form');
    if (form) {
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        form.reset();
        const submit = form.querySelector('.contact-submit');
        if (!submit) return;

        const original = submit.textContent;
        submit.textContent = 'Mensagem enviada!';
        submit.disabled = true;

        setTimeout(() => {
          submit.textContent = original;
          submit.disabled = false;
        }, 3000);
      });
    }
  },
};

export default Nav;
