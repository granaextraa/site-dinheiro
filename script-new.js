// Newsletter Forms
const newsletterHero = document.getElementById('newsletterHero');
const newsletterCTA = document.getElementById('newsletterCTA');
const headerCTA = document.querySelector('.cta-header');

// Smooth scroll to CTA section
headerCTA.addEventListener('click', () => {
    const ctaSection = document.querySelector('.cta-section');
    ctaSection.scrollIntoView({ behavior: 'smooth' });
    ctaSection.querySelector('input').focus();
});

// Newsletter form submission
function handleNewsletterSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const email = form.querySelector('input[type="email"]').value;

    // Visual feedback
    const button = form.querySelector('button');
    const originalText = button.textContent;
    button.textContent = '✓ Inscrito com Sucesso!';
    button.style.pointerEvents = 'none';

    // Reset after 3 seconds
    setTimeout(() => {
        button.textContent = originalText;
        button.style.pointerEvents = 'auto';
        form.reset();
    }, 3000);

    // Prevent actual submission (ou integrar com backend)
    console.log('Email inscrito:', email);
}

newsletterHero.addEventListener('submit', handleNewsletterSubmit);
newsletterCTA.addEventListener('submit', handleNewsletterSubmit);

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar tip cards
document.querySelectorAll('.tip-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Observar benefit cards
document.querySelectorAll('.benefit-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Observar proof stats
document.querySelectorAll('.proof-stat').forEach(stat => {
    stat.style.opacity = '0';
    stat.style.transform = 'translateY(20px)';
    stat.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(stat);
});

// Analytics event (use Google Analytics ou similar)
function trackEvent(eventName, eventData = {}) {
    console.log('Event:', eventName, eventData);
    // gtag('event', eventName, eventData);
}

// Track form submissions
newsletterHero.addEventListener('submit', () => {
    trackEvent('newsletter_signup_hero');
});

newsletterCTA.addEventListener('submit', () => {
    trackEvent('newsletter_signup_cta');
});

// Track button clicks
headerCTA.addEventListener('click', () => {
    trackEvent('header_cta_click');
});

// Lazy load optimization (opcional)
document.addEventListener('DOMContentLoaded', () => {
    console.log('🌱 Landing page EconomizeBR loaded successfully!');
});
