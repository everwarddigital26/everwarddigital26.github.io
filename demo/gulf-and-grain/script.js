(() => {
  const nav = document.getElementById('navigation');
  const toggle = document.querySelector('.mobile-toggle');
  const closeNav = () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
  };
  toggle.addEventListener('click', () => {
    if (toggle.getAttribute('aria-expanded') === 'true') closeNav();
    else {
      nav.classList.add('open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Close navigation');
    }
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeNav));
  document.addEventListener('keydown', ev => {
    if (ev.key === 'Escape' && nav.classList.contains('open')) {
      closeNav();
      toggle.focus();
    }
  });
  window.matchMedia('(min-width: 761px)').addEventListener('change', closeNav);
  const form = document.getElementById('quote-form');
  const service = document.getElementById('service');
  const status = document.getElementById('form-status');
  const fields = ['name', 'email', 'service', 'message'].map(id => document.getElementById(id));
  form.querySelector('button[type="submit"]').disabled = false;
  function validate(field) {
    let error = '';
    if (!field.value.trim()) error = ({
      name:'Enter a name.', email:'Enter an email address.', service:'Choose a service.', message:'Add a few project details.'
    })[field.id];
    else if (field.id === 'email' && field.validity.typeMismatch) error = 'Enter a valid email address.';
    field.setAttribute('aria-invalid', error ? 'true' : 'false');
    document.getElementById(field.id + '-error').textContent = error;
    return !error;
  }
  fields.forEach(field => {
    field.addEventListener('input', () => {
      if (field.hasAttribute('aria-invalid')) validate(field);
      status.hidden = true;
    });
    field.addEventListener('change', () => {
      if (field.hasAttribute('aria-invalid')) validate(field);
      status.hidden = true;
    });
  });
  document.querySelectorAll('.service-select').forEach(button => button.addEventListener('click', () => {
    service.value = button.dataset.service;
    if (service.hasAttribute('aria-invalid')) validate(service);
    status.hidden = true;
    document.getElementById('quote').scrollIntoView();
    service.focus({preventScroll:true});
  }));
  form.addEventListener('submit', event => {
    event.preventDefault();
    status.hidden = true;
    const errors = fields.filter(field => !validate(field));
    if (errors.length) {
      errors[0].focus();
      return;
    }
    status.hidden = false;
    status.textContent = 'Your demo request passed validation. No information was sent or stored.';
    form.reset();
    fields.forEach(field => {
      field.removeAttribute('aria-invalid');
      document.getElementById(field.id + '-error').textContent = '';
    });
  });
})();
