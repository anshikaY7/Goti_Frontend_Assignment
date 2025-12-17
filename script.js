/* -----------------------------------
   1. Smooth scroll for anchor links
----------------------------------- */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* -----------------------------------
   2. Button hover interaction
----------------------------------- */
const buttons = document.querySelectorAll('button, .btn');

buttons.forEach(btn => {
  btn.addEventListener('mouseenter', () => {
    btn.style.transform = 'translateY(-2px)';
    btn.style.transition = '0.2s ease';
  });

  btn.addEventListener('mouseleave', () => {
    btn.style.transform = 'translateY(0)';
  });
});

/* -----------------------------------
   3. Product card hover (Recently Viewed, Gifts, Reviews)
----------------------------------- */
const cards = document.querySelectorAll(
  '.product-card, .gift-card, .review-card'
);

cards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'translateY(-6px)';
    card.style.boxShadow = '0 12px 30px rgba(0,0,0,0.08)';
    card.style.transition = '0.25s ease';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'translateY(0)';
    card.style.boxShadow = 'none';
  });
});

/* -----------------------------------
   4. Image subtle zoom on hover
----------------------------------- */
const images = document.querySelectorAll('.product-card img, .gift-card img');

images.forEach(img => {
  img.addEventListener('mouseenter', () => {
    img.style.transform = 'scale(1.04)';
    img.style.transition = '0.3s ease';
  });

  img.addEventListener('mouseleave', () => {
    img.style.transform = 'scale(1)';
  });
});

/* -----------------------------------
   5. Click feedback (fake but premium)
----------------------------------- */
buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    btn.innerText = 'Added ✓';
    setTimeout(() => {
      btn.innerText = btn.dataset.text || 'Explore More →';
    }, 1200);
  });
});
