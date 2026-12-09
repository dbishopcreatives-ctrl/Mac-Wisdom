(() => {
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#primary-nav');
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    nav.classList.toggle('is-open', open);
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('is-open'); menu.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-label', 'Open navigation');
  }));
  document.querySelector('#year').textContent = new Date().getFullYear();
  const config = window.BISHOP_CONFIG || {};
  const social = document.querySelector('#social-links');
  const links = [
    ['Instagram', config.instagram], ['LinkedIn', config.linkedin], ['WhatsApp', config.whatsapp ? `https://wa.me/${config.whatsapp.replace(/\D/g, '')}` : '']
  ];
  links.filter(([, href]) => href).forEach(([label, href]) => {
    const a = document.createElement('a'); a.href = href; a.textContent = label; a.target = '_blank'; a.rel = 'noopener noreferrer'; social.append(a);
  });
  const form = document.querySelector('#inquiry-form');
  const status = document.querySelector('#form-status');
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const subject = encodeURIComponent(`BISHOP project inquiry — ${data.get('business') || data.get('name')}`);
    const body = encodeURIComponent(`Name: ${data.get('name')}\nBusiness: ${data.get('business') || 'Not provided'}\nEmail: ${data.get('email')}\n\nProject details:\n${data.get('message')}`);
    if (config.email) {
      window.location.href = `mailto:${config.email}?subject=${subject}&body=${body}`;
      status.textContent = 'Your email app should open with your inquiry ready to send.';
    } else {
      status.textContent = 'Your inquiry is ready. Add your professional email in config.js to enable one-click email sending.';
      const button = form.querySelector('button'); button.textContent = 'Email setup needed';
    }
  });
})();
