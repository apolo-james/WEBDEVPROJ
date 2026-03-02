// ===========================
// ORIGINAL: ACTIVE NAV LINK
// ===========================
const navLinks = document.querySelectorAll('nav a');

navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        navLinks.forEach(l => l.classList.remove('active-link'));
        this.classList.add('active-link');
    });
});

// ===========================
// ADDED: NAVBAR SCROLL EFFECT
// ===========================
const navbar = document.querySelector('nav');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(5, 3, 0, 0.98)';
    } else {
        navbar.style.background = '';
    }
});

// ===========================
// ADDED: NEWSLETTER FORM
// ===========================
const newsletterBtn = document.querySelector('.newsletter-form button');
const newsletterInput = document.querySelector('.newsletter-form input');

if (newsletterBtn && newsletterInput) {
    newsletterBtn.addEventListener('click', () => {
        if (newsletterInput.value && newsletterInput.value.includes('@')) {
            newsletterInput.value = '';
            newsletterInput.placeholder = "✓ You're on the list!";
            newsletterInput.style.borderColor = 'var(--gold)';
        } else {
            newsletterInput.style.borderColor = '#ff4444';
            newsletterInput.placeholder = 'Enter a valid email';
        }
    });
}
