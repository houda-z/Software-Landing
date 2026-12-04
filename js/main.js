const navLinks = document.querySelectorAll('.nav-link');
const navMenu = document.querySelector('.nav-menu');
const menuToggle = document.querySelector('.menu-toggle');

menuToggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.forEach((item) => item.classList.remove('active'));
    link.classList.add('active');
    navMenu.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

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
if (window.gsap && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  gsap.registerPlugin(ScrollTrigger);

  const targets = '.hero-content > *, .partners-list, .section-title, .business-card, .featured-content, .seo-traffic-media, .seo-traffic-content, .seo-guide-title, .guide-card, .works-intro, .work-feature, .work-item, .pricing-title, .plan, .testimonial, .news-card, .cta-box';

  gsap.utils.toArray(targets).forEach((element) => {
    gsap.from(element, {
      opacity: 0,
      y: 40,
      duration: 0.8,
      clearProps: 'all',
      scrollTrigger: { trigger: element, start: 'top 85%', once: true }
    });
  });
}