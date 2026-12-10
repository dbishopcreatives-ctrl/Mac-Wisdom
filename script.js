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
  const makeWhatsAppUrl = phone => `https://wa.me/${phone.replace(/\D/g, '')}`;
  const makePhoneUrl = phone => `tel:${phone.replace(/[^\d+]/g, '')}`;
  const social = document.querySelector('#social-links');
  const socialLinks = [
    ['Instagram', config.instagram],
    ['LinkedIn', config.linkedin],
    ...phoneList.map((phone, index) => [phoneList.length > 1 ? `WhatsApp ${index + 1}` : 'WhatsApp', makeWhatsAppUrl(phone)])
  ];
  socialLinks.filter(([, href]) => href).forEach(([label, href]) => {
    const a = document.createElement('a');
    a.href = href;
    a.textContent = label;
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
  if (config.phone) addContactLink('Call', makePhoneUrl(config.phone), config.phone);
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
