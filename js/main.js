/* ===========================
   EZS — Main JavaScript
   FIND Real Estate style interactions
   =========================== */

(function() {
    'use strict';

    // --- Mobile Navigation ---
    const navToggle = document.getElementById('navToggle');
    const mobileMenu = document.getElementById('mobileMenu');

    if (navToggle && mobileMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            mobileMenu.classList.toggle('active');
        });

        // Close on link click
        mobileMenu.querySelectorAll('.mobile-link').forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                mobileMenu.classList.remove('active');
            });
        });
    }

    // --- Nav scroll effect ---
    const nav = document.getElementById('nav');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;
        if (currentScroll > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
        lastScroll = currentScroll;
    }, { passive: true });

    // --- Smooth scroll for anchor links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const offset = 72;
                const position = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top: position, behavior: 'smooth' });
            }
        });
    });

    // --- Scroll Animations (FIND style: fade up on scroll) ---
    const animElements = document.querySelectorAll('.anim-up');

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -60px 0px'
    };

    const animObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Stagger delay based on position in parent
                const siblings = entry.target.parentElement.querySelectorAll('.anim-up');
                let delay = 0;
                siblings.forEach((sib, i) => {
                    if (sib === entry.target) delay = i * 100;
                });

                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, Math.min(delay, 400));

                animObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animElements.forEach(el => animObserver.observe(el));

    // --- Service Tabs (FIND style: accordion interaction) ---
    const serviceTabs = document.querySelectorAll('.service-tab');

    serviceTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            serviceTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
        });
    });

    // --- Dropdown keyboard accessibility ---
    document.querySelectorAll('.nav-dropdown').forEach(dropdown => {
        const button = dropdown.querySelector('.nav-link-dropdown');
        const menu = dropdown.querySelector('.nav-dropdown-menu');

        if (button && menu) {
            button.addEventListener('click', (e) => {
                e.stopPropagation();
                const isOpen = menu.style.opacity === '1';
                // Close all
                document.querySelectorAll('.nav-dropdown-menu').forEach(m => {
                    m.style.opacity = '';
                    m.style.visibility = '';
                    m.style.transform = '';
                });
                if (!isOpen) {
                    menu.style.opacity = '1';
                    menu.style.visibility = 'visible';
                    menu.style.transform = 'translateY(0)';
                }
            });
        }
    });

    // Close dropdowns on outside click
    document.addEventListener('click', () => {
        document.querySelectorAll('.nav-dropdown-menu').forEach(m => {
            m.style.opacity = '';
            m.style.visibility = '';
            m.style.transform = '';
        });
    });

    // --- Hero parallax (subtle) ---
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        window.addEventListener('scroll', () => {
            const scroll = window.scrollY;
            if (scroll < window.innerHeight) {
                const opacity = 1 - (scroll / (window.innerHeight * 0.8));
                const translateY = scroll * 0.3;
                heroContent.style.opacity = Math.max(opacity, 0);
                heroContent.style.transform = `translateY(${translateY}px)`;
            }
        }, { passive: true });
    }

    // --- Hide scroll indicator on scroll ---
    const scrollIndicator = document.querySelector('.hero-scroll-indicator');
    if (scrollIndicator) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                scrollIndicator.style.opacity = '0';
            } else {
                scrollIndicator.style.opacity = '1';
            }
        }, { passive: true });
    }

})();
