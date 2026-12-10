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
    nav.classList.remove('is-open');
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Open navigation');
  }));

  document.querySelector('#year').textContent = new Date().getFullYear();
  const config = window.BISHOP_CONFIG || {};
  const phoneList = Array.isArray(config.whatsapp) ? config.whatsapp : config.whatsapp ? [config.whatsapp] : [];
  const callList = Array.isArray(config.phone) ? config.phone : config.phone ? [config.phone] : [];
  const makeWhatsAppUrl = phone => `https://wa.me/${phone.replace(/\D/g, '')}`;
  const makePhoneUrl = phone => `tel:${phone.replace(/[^\d+]/g, '')}`;
  const social = document.querySelector('#social-links');
  const icons = {
    Instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.2"/></svg>',
    LinkedIn: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.93v5.68H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45C23.2 24 24 23.23 24 22.28V1.72C24 .77 23.2 0 22.22 0z"/></svg>',
    WhatsApp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" d="M20.3 11.6a8.3 8.3 0 0 1-12.2 7.3L4 20l1.2-4A8.3 8.3 0 1 1 20.3 11.6Z"/><path fill="currentColor" d="M9.2 7.5c-.3-.6-.6-.6-.9-.6h-.7c-.3 0-.7.1-1 .5s-1.3 1.3-1.3 3.1 1.3 3.6 1.5 3.8 2.5 4 6.1 5.2c3 .9 3.6.7 4.3.7s2.2-.9 2.5-1.8.3-1.6.2-1.8-.3-.3-.7-.5l-2.5-1.2c-.3-.1-.6-.2-.8.2s-.9 1.2-1.1 1.4-.4.2-.8.1a9.7 9.7 0 0 1-2.9-1.8 10.8 10.8 0 0 1-2-2.5c-.2-.4 0-.6.1-.8l.6-.7.4-.7c.1-.2 0-.5 0-.7L9.2 7.5z"/></svg>'
  };
  const socialLinks = [
    { label: 'Instagram', href: config.instagram, icon: icons.Instagram },
    { label: 'LinkedIn', href: config.linkedin, icon: icons.LinkedIn },
    ...phoneList.map((phone, index) => ({ label: phoneList.length > 1 ? `WhatsApp ${index + 1}` : 'WhatsApp', href: makeWhatsAppUrl(phone), icon: icons.WhatsApp }))
  ];
  socialLinks.filter(link => link.href).forEach(({ label, href, icon }) => {
    const a = document.createElement('a');
    a.href = href;
    a.setAttribute('aria-label', label);
    a.title = label;
    a.innerHTML = icon;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    social.append(a);
  });

  const contactLinks = document.querySelector('#contact-detail-links');
  const addContactLink = (label, href, text, external = false) => {
    const a = document.createElement('a');
    a.className = 'contact-detail-link';
    a.href = href;
    if (external) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
    const heading = document.createElement('strong');
    heading.textContent = label;
    const value = document.createElement('span');
    value.textContent = text;
    a.append(heading, value);
    contactLinks.append(a);
  };
  if (config.email) addContactLink('Email', `mailto:${config.email}`, config.email);
  phoneList.forEach(phone => addContactLink('WhatsApp', makeWhatsAppUrl(phone), phone, true));
  callList.forEach(phone => addContactLink('Call', makePhoneUrl(phone), phone));
  if (config.linkedin) addContactLink('LinkedIn', config.linkedin, 'Mac Wisdom on LinkedIn', true);
  if (config.instagram) addContactLink('Instagram', config.instagram, '@dbishopcreatives', true);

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
      form.querySelector('button').textContent = 'Email setup needed';
    }
  });
})();
