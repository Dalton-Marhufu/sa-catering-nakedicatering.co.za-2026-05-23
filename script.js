// Nakedi Catering Services — Interactive JS

document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // ============ MOBILE NAV TOGGLE ============
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    if (navToggle) {
        navToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navLinks.classList.toggle('open');
        });
    }

    // Close nav on link click (mobile)
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinks.classList.remove('open');
        });
    });

    // ============ HERO SLIDER ============
    const slides = document.querySelectorAll('.hero-slide');
    const dotsContainer = document.getElementById('heroDots');
    let currentSlide = 0;
    let slideInterval;

    if (slides.length > 0) {
        // Create dots
        slides.forEach((_, i) => {
            const dot = document.createElement('span');
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        });
        updateDots();

        // Auto-advance
        startSlideTimer();

        // Pause on hover
        const slider = document.getElementById('heroSlider');
        slider.addEventListener('mouseenter', stopSlideTimer);
        slider.addEventListener('mouseleave', startSlideTimer);
    }

    function goToSlide(index) {
        slides.forEach(s => s.classList.remove('active'));
        currentSlide = (index + slides.length) % slides.length;
        slides[currentSlide].classList.add('active');
        updateDots();
    }

    function nextSlide() { goToSlide(currentSlide + 1); }

    function startSlideTimer() {
        stopSlideTimer();
        slideInterval = setInterval(nextSlide, 5000);
    }

    function stopSlideTimer() {
        if (slideInterval) clearInterval(slideInterval);
    }

    function updateDots() {
        const dots = dotsContainer.querySelectorAll('span');
        dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
    }

    // ============ TESTIMONIALS SLIDER ============
    const testCards = document.querySelectorAll('.testimonial-card');
    let currentTest = 0;

    if (testCards.length > 0) {
        document.getElementById('testNext').addEventListener('click', () => {
            testCards.forEach(c => c.classList.remove('active'));
            currentTest = (currentTest + 1) % testCards.length;
            testCards[currentTest].classList.add('active');
        });

        document.getElementById('testPrev').addEventListener('click', () => {
            testCards.forEach(c => c.classList.remove('active'));
            currentTest = (currentTest - 1 + testCards.length) % testCards.length;
            testCards[currentTest].classList.add('active');
        });

        // Auto-advance testimonials every 8 seconds
        setInterval(() => {
            document.getElementById('testNext').click();
        }, 8000);
    }

    // ============ NAV SCROLL EFFECT ============
    const nav = document.getElementById('nav');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            nav.style.background = 'rgba(26, 31, 46, 0.98)';
        } else {
            nav.style.background = 'rgba(26, 31, 46, 0.95)';
        }

        // Hide/show nav on scroll direction
        if (currentScroll > lastScroll && currentScroll > 200) {
            nav.style.transform = 'translateY(-100%)';
        } else {
            nav.style.transform = 'translateY(0)';
        }
        lastScroll = currentScroll;

        // Active nav link based on scroll
        updateActiveNav();
    });

    function updateActiveNav() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-links a');
        let current = '';

        sections.forEach(section => {
            const top = section.offsetTop - 150;
            if (window.pageYOffset >= top) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }

    // ============ COUNTER ANIMATION ============
    const counters = document.querySelectorAll('.stat-number');
    let countersAnimated = false;

    function animateCounters() {
        if (countersAnimated) return;
        countersAnimated = true;

        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-count'));
            const increment = Math.ceil(target / 40);
            let current = 0;

            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    counter.textContent = target + '+';
                    clearInterval(timer);
                } else {
                    counter.textContent = current;
                }
            }, 40);
        });
    }

    // Trigger counters when about section is visible
    const aboutSection = document.querySelector('.about');
    if (aboutSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        observer.observe(aboutSection);
    }

    // ============ CONTACT FORM ============
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const btn = this.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            btn.textContent = 'Sending...';
            btn.disabled = true;

            // Simulate send — in production, this would POST to a form handler
            setTimeout(() => {
                btn.textContent = '✓ Enquiry Sent!';
                btn.style.background = '#10b981';

                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.style.background = '';
                    btn.disabled = false;
                    this.reset();
                }, 3000);
            }, 1500);
        });
    }

    // ============ SMOOTH SCROLL FOR ANCHOR LINKS ============
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
});
