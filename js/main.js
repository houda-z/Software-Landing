const billingSwitch = document.querySelector('.billing-switch');
const prices = document.querySelectorAll('.plan-price');

billingSwitch.addEventListener('click', () => {
  const isAnnual = billingSwitch.getAttribute('aria-checked') !== 'true';
  billingSwitch.setAttribute('aria-checked', String(isAnnual));

  prices.forEach((price) => {
    price.textContent = isAnnual ? price.dataset.annual : price.dataset.monthly;
  });
});