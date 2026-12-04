

const billingSwitch = document.querySelector('.billing-switch');
const prices = document.querySelectorAll('.plan-price');

billingSwitch.addEventListener('click', () => {
  const isAnnual = billingSwitch.getAttribute('aria-checked') !== 'true';
  billingSwitch.setAttribute('aria-checked', String(isAnnual));

  prices.forEach((price) => {
    price.textContent = isAnnual ? price.dataset.annual : price.dataset.monthly;
  });
});

const testimonials = [
  { quote: 'Now I an Manage my Remote Team in Easy Way', name: 'Alber Riera', role: 'CEO of Patah Hati Agency' },
  { quote: 'Our Traffic Grew Faster Than We Expected', name: 'Client Name', role: 'Example Company' }
];

const quoteText = document.querySelector('.testimonial-quote');
const nameText = document.querySelector('.testimonial-name');
const roleText = document.querySelector('.testimonial-role');
let currentIndex = 0;

function showTestimonial(step) {
  currentIndex = (currentIndex + step + testimonials.length) % testimonials.length;
  const item = testimonials[currentIndex];
  quoteText.textContent = item.quote;
  nameText.textContent = item.name;
  roleText.textContent = item.role;
}

document.querySelector('.arrow-prev').addEventListener('click', () => showTestimonial(-1));
document.querySelector('.arrow-next').addEventListener('click', () => showTestimonial(1));
const form = document.querySelector('.cta-form');
const message = document.querySelector('.cta-message');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  message.textContent = 'Thank you for subscribing!';
  form.reset();
});