document.addEventListener('DOMContentLoaded', () => {

    // 1. Loader Fade Out
    const loader = document.getElementById('loader');
    if (loader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                loader.style.opacity = '0';
                loader.style.visibility = 'hidden';
            }, 800); // 800ms elegant display time
        });
        
        // Fallback for slower assets
        setTimeout(() => {
            loader.style.opacity = '0';
            loader.style.visibility = 'hidden';
        }, 3000);
    }

    // 2. Mouse Glow Effect
    const mouseGlow = document.getElementById('mouse-glow');
    if (mouseGlow && window.matchMedia('(pointer: fine)').matches) {
        document.addEventListener('mousemove', (e) => {
            mouseGlow.style.opacity = '1';
            mouseGlow.style.left = `${e.clientX}px`;
            mouseGlow.style.top = `${e.clientY}px`;
        });

        document.addEventListener('mouseleave', () => {
            mouseGlow.style.opacity = '0';
        });
    }

    // 3. Sticky Navbar & Active Menu Link
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        // Sticky Navbar
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active Link on Scroll
        let current = '';
        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop - 150) {
                current = section.getAttribute('id') || '';
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // 4. Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });

        // Close menu on link click
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
            });
        });
    }

    // 5. Hero Background Parallax & Zoom on Load
    const heroBg = document.getElementById('hero-bg');
    if (heroBg) {
        // Zoom on load effect
        setTimeout(() => {
            heroBg.style.transform = 'scale(1.02)';
        }, 150);

        window.addEventListener('scroll', () => {
            const scrollVal = window.scrollY;
            heroBg.style.transform = `scale(${1.02 + scrollVal * 0.00015}) translateY(${scrollVal * 0.15}px)`;
        });
    }

    // 6. Scroll Reveal Animations (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal-fade-up, .reveal-fade-left, .reveal-fade-right, .floating-review');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // 7. Animated Counters
    const counters = document.querySelectorAll('.about-badge-val');
    const statsSection = document.querySelector('.about');
    
    if (counters.length > 0 && statsSection) {
        let countStarted = false;
        
        const countObserver = new IntersectionObserver((entries) => {
            const [entry] = entries;
            if (entry.isIntersecting && !countStarted) {
                countStarted = true;
                counters.forEach(counter => {
                    const target = parseInt(counter.getAttribute('data-target'), 10);
                    const duration = 2000; // 2 seconds
                    const increment = target / (duration / 16); // ~60fps
                    let current = 0;
                    
                    const updateCounter = () => {
                        current += increment;
                        if (current < target) {
                            counter.textContent = Math.ceil(current);
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.textContent = target;
                        }
                    };
                    updateCounter();
                });
            }
        }, {
            threshold: 0.2
        });
        
        countObserver.observe(statsSection);
    }

    // 8. Before & After Slider Logic (Drag and Move)
    const container = document.getElementById('image-comparison');
    const afterImage = document.getElementById('after-image');
    const handle = document.getElementById('slider-handle');

    if (container && afterImage && handle) {
        let isSliding = false;

        const slide = (x) => {
            const rect = container.getBoundingClientRect();
            let position = ((x - rect.left) / rect.width) * 100;
            if (position < 0) position = 0;
            if (position > 100) position = 100;
            afterImage.style.width = `${position}%`;
            handle.style.left = `${position}%`;
        };

        // Desktop Events
        handle.addEventListener('mousedown', () => isSliding = true);
        window.addEventListener('mouseup', () => isSliding = false);
        window.addEventListener('mousemove', (e) => {
            if (!isSliding) return;
            slide(e.clientX);
        });

        // Touch/Mobile Events
        handle.addEventListener('touchstart', () => isSliding = true);
        window.addEventListener('touchend', () => isSliding = false);
        window.addEventListener('touchmove', (e) => {
            if (!isSliding) return;
            slide(e.touches[0].clientX);
        });

        // Initialize position at 50%
        afterImage.style.width = '50%';
        handle.style.left = '50%';
    }

    // 9. FAQ Accordion Toggle
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const trigger = item.querySelector('.faq-trigger');
        const content = item.querySelector('.faq-content');
        
        if (trigger && content) {
            trigger.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                
                // Close all other items
                faqItems.forEach(otherItem => {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-content').style.maxHeight = null;
                });

                if (!isActive) {
                    item.classList.add('active');
                    content.style.maxHeight = `${content.scrollHeight}px`;
                }
            });
        }
    });

    // 10. Button Ripple Effect
    const rippleButtons = document.querySelectorAll('.ripple');
    rippleButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const ripple = document.createElement('span');
            ripple.classList.add('ripple-effect');
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;

            // Append style dynamic inline ripple logic
            const existingStyle = document.getElementById('ripple-style');
            if (!existingStyle) {
                const style = document.createElement('style');
                style.id = 'ripple-style';
                style.innerHTML = `
                    .ripple { position: relative; overflow: hidden; }
                    .ripple-effect {
                        position: absolute;
                        background: rgba(255, 255, 255, 0.4);
                        border-radius: 50%;
                        transform: scale(0);
                        animation: ripple-anim 0.6s linear;
                        pointer-events: none;
                        width: 100px;
                        height: 100px;
                        transform-origin: center;
                    }
                    @keyframes ripple-anim {
                        to { transform: scale(4); opacity: 0; }
                    }
                `;
                document.head.appendChild(style);
            }

            this.appendChild(ripple);
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
});
