const form = document.querySelector('#signup-form');
const message = document.querySelector('#form-message');

document.querySelector('#year').textContent = new Date().getFullYear();

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  message.textContent = 'Thanks for your interest! Signups aren’t open yet. Check back soon — we’re still building Phi.';
  message.classList.add('notice');
});
