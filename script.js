// ============================================
// UDBHAV ACADEMY - INTERACTIVE FUNCTIONALITY
// ============================================

document.addEventListener('DOMContentLoaded', function () {

    // ============================================
    // AOS (Animate On Scroll) Initialization
    // ============================================
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        offset: 100,
        delay: 100
    });

    // ============================================
    // NAVIGATION FUNCTIONALITY
    // ============================================
    const navbar = document.getElementById('navbar');
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const navLinkItems = document.querySelectorAll('.nav-link');

    // Navbar scroll effect
    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Show/hide scroll to top button
        const scrollTopBtn = document.getElementById('scrollTop');
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    });

    // Mobile menu toggle
    menuToggle.addEventListener('click', function () {
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile menu when clicking on a link
    navLinkItems.forEach(link => {
        link.addEventListener('click', function () {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Active navigation link on scroll
    const sections = document.querySelectorAll('section[id]');

    function highlightNavigation() {
        const scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100;
            const sectionId = current.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinkItems.forEach(link => link.classList.remove('active'));
                if (navLink) {
                    navLink.classList.add('active');
                }
            }
        });
    }

    window.addEventListener('scroll', highlightNavigation);

    // ============================================
    // SMOOTH SCROLL
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));

            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============================================
    // SCROLL TO TOP BUTTON
    // ============================================
    const scrollTopBtn = document.getElementById('scrollTop');

    scrollTopBtn.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ============================================
    // CONTACT FORM HANDLING
    // ============================================
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');

    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        // Get form values
        const formData = {
            name: document.getElementById('name').value,
            phone: document.getElementById('phone').value,
            class: document.getElementById('class').value,
            board: document.getElementById('board').value,
            message: document.getElementById('message').value
        };

        // Validate phone number
        const phoneRegex = /^[0-9]{10}$/;
        if (!phoneRegex.test(formData.phone)) {
            alert('Please enter a valid 10-digit phone number');
            return;
        }

        // Show success message
        contactForm.style.display = 'none';
        formSuccess.style.display = 'block';

        // Log form data (In production, send to backend)
        console.log('Form submitted:', formData);

        // Create WhatsApp message
        const whatsappMessage = `New Enquiry from Udbhav Academy Website%0A%0AStudent Name: ${formData.name}%0APhone: ${formData.phone}%0AClass: ${formData.class}%0ABoard: ${formData.board}%0AMessage: ${formData.message || 'N/A'}`;

        // Optional: Open WhatsApp with pre-filled message
        // window.open(`https://wa.me/917007324800?text=${whatsappMessage}`, '_blank');

        // Reset form after 3 seconds
        setTimeout(() => {
            contactForm.reset();
            contactForm.style.display = 'block';
            formSuccess.style.display = 'none';
        }, 5000);
    });

    // ============================================
    // GALLERY LIGHTBOX (Simple Implementation)
    // ============================================
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach(item => {
        item.addEventListener('click', function () {
            // Simple alert - In production, use a proper lightbox library
            const imgSrc = this.querySelector('img').src;
            const imgAlt = this.querySelector('img').alt;

            // You can implement a modal lightbox here
            console.log('Gallery item clicked:', imgAlt);
            // For now, just add a subtle scale animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
    });

    // ============================================
    // DYNAMIC COUNTER ANIMATION
    // ============================================
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);

        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(start);
            }
        }, 16);
    }

    // Trigger counter animation when stats section is in view
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    const statsObserver = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const stats = entry.target.querySelectorAll('.stat h3, .result-stat h4');
                stats.forEach(stat => {
                    const text = stat.textContent;
                    const number = parseInt(text);

                    if (!isNaN(number)) {
                        stat.textContent = '0';
                        animateCounter(stat, number);
                    }
                });
                statsObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const heroStats = document.querySelector('.hero-stats');
    const reviewSummary = document.querySelector('.review-summary');
    const resultsStats = document.querySelector('.results-stats');

    if (heroStats) statsObserver.observe(heroStats);
    if (reviewSummary) statsObserver.observe(reviewSummary);
    if (resultsStats) statsObserver.observe(resultsStats);

    // ============================================
    // CALL TO ACTION TRACKING
    // ============================================
    const ctaButtons = document.querySelectorAll('.btn-primary, .btn-success');

    ctaButtons.forEach(button => {
        button.addEventListener('click', function (e) {
            const buttonText = this.textContent.trim();
            console.log('CTA clicked:', buttonText);

            // Add ripple effect
            const ripple = document.createElement('span');
            ripple.style.cssText = `
                position: absolute;
                width: 100px;
                height: 100px;
                background: rgba(255, 255, 255, 0.5);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;

            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);
        });
    });

    // Add ripple animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // ============================================
    // TESTIMONIALS CAROUSEL (Auto-rotate - Optional)
    // ============================================
    const testimonials = document.querySelectorAll('.testimonial-card');
    let currentTestimonial = 0;

    function highlightTestimonial() {
        testimonials.forEach((card, index) => {
            if (index === currentTestimonial) {
                card.style.transform = 'scale(1.05)';
                card.style.boxShadow = '0 16px 48px rgba(0, 102, 255, 0.25)';
            } else {
                card.style.transform = 'scale(1)';
                card.style.boxShadow = '';
            }
        });

        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    }

    // Optional: Auto-highlight testimonials every 5 seconds
    // setInterval(highlightTestimonial, 5000);

    // ============================================
    // COURSE CARD INTERACTIONS
    // ============================================
    const courseCards = document.querySelectorAll('.course-card');

    courseCards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.querySelector('.course-icon').style.transform = 'rotate(360deg)';
        });

        card.addEventListener('mouseleave', function () {
            this.querySelector('.course-icon').style.transform = 'rotate(0deg)';
        });
    });

    // Add transition to course icons
    document.querySelectorAll('.course-icon').forEach(icon => {
        icon.style.transition = 'transform 0.6s ease';
    });

    // ============================================
    // WHY US CARD ANIMATIONS
    // ============================================
    const whyCards = document.querySelectorAll('.why-card');

    const whyObserver = new IntersectionObserver(function (entries) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                whyObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    whyCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.5s ease ${index * 0.1}s`;
        whyObserver.observe(card);
    });

    // ============================================
    // FACULTY CARD HOVER EFFECTS
    // ============================================
    const facultyCards = document.querySelectorAll('.faculty-card');

    facultyCards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            const expertise = this.querySelectorAll('.faculty-expertise span');
            expertise.forEach((badge, index) => {
                setTimeout(() => {
                    badge.style.transform = 'translateY(-5px)';
                }, index * 100);
            });
        });

        card.addEventListener('mouseleave', function () {
            const expertise = this.querySelectorAll('.faculty-expertise span');
            expertise.forEach(badge => {
                badge.style.transform = 'translateY(0)';
            });
        });
    });

    // Add transition to badges
    document.querySelectorAll('.faculty-expertise span').forEach(badge => {
        badge.style.transition = 'transform 0.3s ease';
    });

    // ============================================
    // FORM INPUT ANIMATIONS
    // ============================================
    const formInputs = document.querySelectorAll('.form-group input, .form-group select, .form-group textarea');

    formInputs.forEach(input => {
        input.addEventListener('focus', function () {
            this.parentElement.querySelector('label').style.color = 'var(--primary-blue)';
        });

        input.addEventListener('blur', function () {
            if (!this.value) {
                this.parentElement.querySelector('label').style.color = '';
            }
        });
    });

    // ============================================
    // FLOATING ACTION BUTTONS ANIMATIONS
    // ============================================
    const fabButtons = document.querySelectorAll('.fab-btn');

    fabButtons.forEach((btn, index) => {
        btn.style.opacity = '0';
        btn.style.transform = 'translateX(100px)';

        setTimeout(() => {
            btn.style.transition = 'all 0.5s ease';
            btn.style.opacity = '1';
            btn.style.transform = 'translateX(0)';
        }, 1000 + (index * 200));
    });

    // ============================================
    // PHONE NUMBER FORMATTING
    // ============================================
    const phoneInput = document.getElementById('phone');

    phoneInput.addEventListener('input', function (e) {
        // Remove non-numeric characters
        let value = this.value.replace(/\D/g, '');

        // Limit to 10 digits
        if (value.length > 10) {
            value = value.slice(0, 10);
        }

        this.value = value;
    });

    // ============================================
    // LOADING ANIMATION (Optional)
    // ============================================
    window.addEventListener('load', function () {
        document.body.classList.add('loaded');

        // Trigger initial AOS refresh
        AOS.refresh();
    });

    // ============================================
    // PERFORMANCE MONITORING
    // ============================================
    console.log('%c🎓 Udbhav Academy Website', 'color: #0066ff; font-size: 20px; font-weight: bold;');
    console.log('%cBest Coaching in Malhaur, Lucknow', 'color: #ffcc00; font-size: 14px;');
    console.log('%cContact: 070073 24800', 'color: #333; font-size: 12px;');

    // Log page load time
    if (window.performance) {
        const loadTime = window.performance.timing.domContentLoadedEventEnd - window.performance.timing.navigationStart;
        console.log(`Page loaded in ${loadTime}ms`);
    }

    // ============================================
    // EMERGENCY CONTACT QUICK ACCESS
    // ============================================
    // Add keyboard shortcut Ctrl+C to call
    document.addEventListener('keydown', function (e) {
        if (e.ctrlKey && e.key === 'c' && !e.target.matches('input, textarea')) {
            e.preventDefault();
            if (confirm('Call Udbhav Academy at 070073 24800?')) {
                window.location.href = 'tel:07007324800';
            }
        }
    });

    // ============================================
    // LAZY LOADING FOR IMAGES (Native)
    // ============================================
    const images = document.querySelectorAll('img[loading="lazy"]');

    if ('loading' in HTMLImageElement.prototype) {
        // Browser supports lazy loading
        images.forEach(img => {
            img.src = img.dataset.src || img.src;
        });
    } else {
        // Fallback for older browsers
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }

    // ============================================
    // THEME PREFERENCE (Optional Dark Mode)
    // ============================================
    // Check for saved theme preference or default to light mode
    const currentTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);

    // Optional: Add theme toggle button functionality here

    // ============================================
    // ANALYTICS & TRACKING (Placeholder)
    // ============================================
    function trackEvent(category, action, label) {
        console.log('Event tracked:', { category, action, label });

        // In production, integrate with Google Analytics or similar
        // gtag('event', action, {
        //     event_category: category,
        //     event_label: label
        // });
    }

    // Track important user interactions
    document.querySelectorAll('a[href^="tel:"]').forEach(link => {
        link.addEventListener('click', () => {
            trackEvent('Contact', 'Phone Call', 'Click to Call');
        });
    });

    document.querySelectorAll('a[href^="https://wa.me"]').forEach(link => {
        link.addEventListener('click', () => {
            trackEvent('Contact', 'WhatsApp', 'Click to WhatsApp');
        });
    });

    // ============================================
    // ACCESSIBILITY ENHANCEMENTS
    // ============================================
    // Add skip to main content link
    const skipLink = document.createElement('a');
    skipLink.href = '#home';
    skipLink.className = 'skip-link';
    skipLink.textContent = 'Skip to main content';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 0;
        background: var(--primary-blue);
        color: white;
        padding: 8px;
        text-decoration: none;
        z-index: 9999;
    `;

    skipLink.addEventListener('focus', function () {
        this.style.top = '0';
    });

    skipLink.addEventListener('blur', function () {
        this.style.top = '-40px';
    });

    document.body.insertBefore(skipLink, document.body.firstChild);

    // ============================================
    // CONSOLE EASTER EGG
    // ============================================
    setTimeout(() => {
        console.log('%c💡 Tip: Press Ctrl+C on the page to quick call us!',
            'color: #ffcc00; font-size: 12px; font-style: italic;');
    }, 3000);

});

// ============================================
// SERVICE WORKER (Progressive Web App - Optional)
// ============================================
if ('serviceWorker' in navigator) {
    // Uncomment to enable PWA
    // window.addEventListener('load', () => {
    //     navigator.serviceWorker.register('/sw.js')
    //         .then(registration => console.log('SW registered'))
    //         .catch(error => console.log('SW registration failed'));
    // });
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function () {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}
