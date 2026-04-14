// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Stats Counter Animation
const stats = document.querySelectorAll('.stat-item h3');
const speed = 200;

const animateStats = () => {
    stats.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText.replace('+', '').replace('M', '').replace('%', '').replace('/7', '');
            
            const inc = target / speed;

            if (count < target) {
                const newValue = Math.ceil(count + inc);
                const suffix = target === 150 ? 'M+' : (target === 98 ? '%' : (target === 15 ? '+' : '/7'));
                counter.innerText = newValue + suffix;
                setTimeout(updateCount, 1);
            } else {
                const suffix = target === 150 ? 'M+' : (target === 98 ? '%' : (target === 15 ? '+' : '/7'));
                counter.innerText = target + suffix;
            }
        };
        updateCount();
    });
};

// Intersection Observer for Stats
const observerOptions = {
    threshold: 0.5
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateStats();
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

const statsSection = document.querySelector('.stats');
if (statsSection) {
    observer.observe(statsSection);
}

// Simple reveal animation
const revealElements = document.querySelectorAll('.product-card, .hero-content, .hero-image');
const revealOnScroll = () => {
    revealElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }
    });
};

// Initial styles for reveal
revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.8s ease-out';
});

window.addEventListener('scroll', revealOnScroll);
revealOnScroll(); // Trigger once on load
