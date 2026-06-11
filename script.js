/* ==========================================================
   MANISH POKHAREL — PORTFOLIO JAVASCRIPT
   Handles: typing effect, smooth scroll, active nav highlight,
   mobile menu, back-to-top, scroll animations, stat counters,
   skill bars, particles, and contact form UX.
   ========================================================== */


// ──────────────────────────────────────────────
// 1. WAIT FOR DOM TO LOAD
// ──────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {

    // ──────────────────────────────────────────
    // 2. TYPING EFFECT IN HERO SECTION
    //    Cycles through an array of titles and
    //    types them out one character at a time.
    // ──────────────────────────────────────────
    const typedTextEl = document.getElementById('typed-text');
    const titles = [
        'BIT Student',
        'AI & ML Enthusiast',
        'Python Developer',
        'Problem Solver',
        'Tech Explorer'
    ];
    let titleIndex = 0;   // which title we're on
    let charIndex = 0;    // which character we're on
    let isDeleting = false;
    let typingSpeed = 100; // ms between characters

    function typeEffect() {
        const currentTitle = titles[titleIndex];

        if (isDeleting) {
            // Remove one character
            typedTextEl.textContent = currentTitle.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // delete faster
        } else {
            // Add one character
            typedTextEl.textContent = currentTitle.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        // Finished typing the full title? Pause, then start deleting
        if (!isDeleting && charIndex === currentTitle.length) {
            typingSpeed = 2000; // pause at the end
            isDeleting = true;
        }

        // Finished deleting? Move to next title
        if (isDeleting && charIndex === 0) {
            isDeleting = false;
            titleIndex = (titleIndex + 1) % titles.length;
            typingSpeed = 400; // small pause before next title
        }

        setTimeout(typeEffect, typingSpeed);
    }

    // Start the typing effect
    typeEffect();


    // ──────────────────────────────────────────
    // 3. NAVBAR — Scroll Shadow & Shrink
    //    Adds a "scrolled" class when you scroll
    //    past 50px, giving the navbar a shadow.
    // ──────────────────────────────────────────
    const navbar = document.getElementById('navbar');

    function handleNavbarScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }


    // ──────────────────────────────────────────
    // 4. ACTIVE NAV LINK HIGHLIGHT
    //    Watches which section is in view and
    //    highlights the corresponding nav link.
    // ──────────────────────────────────────────
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    function highlightActiveLink() {
        const scrollPos = window.scrollY + 150; // offset for navbar height

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                // Remove 'active' from all links, then add to matching one
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }


    // ──────────────────────────────────────────
    // 5. MOBILE MENU TOGGLE
    //    Opens/closes the mobile navigation
    //    drawer and animates the hamburger icon.
    // ──────────────────────────────────────────
    const menuToggle = document.getElementById('menu-toggle');
    const navLinksContainer = document.getElementById('nav-links');

    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navLinksContainer.classList.toggle('open');
    });

    // Close mobile menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navLinksContainer.classList.remove('open');
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navLinksContainer.contains(e.target) && !menuToggle.contains(e.target)) {
            menuToggle.classList.remove('active');
            navLinksContainer.classList.remove('open');
        }
    });


    // ──────────────────────────────────────────
    // 6. BACK-TO-TOP BUTTON
    //    Shows a floating button after scrolling
    //    400px. Clicking it scrolls back to top.
    // ──────────────────────────────────────────
    const backToTop = document.getElementById('back-to-top');

    function handleBackToTop() {
        if (window.scrollY > 400) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    }

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });


    // ──────────────────────────────────────────
    // 7. SCROLL ANIMATIONS (Intersection Observer)
    //    Elements with class "animate-on-scroll"
    //    fade in when they enter the viewport.
    // ──────────────────────────────────────────
    const animatedElements = document.querySelectorAll('.animate-on-scroll');

    const observerOptions = {
        root: null,            // observe relative to viewport
        threshold: 0.15,       // trigger when 15% visible
        rootMargin: '0px 0px -50px 0px'
    };

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                scrollObserver.unobserve(entry.target); // only animate once
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => scrollObserver.observe(el));


    // ──────────────────────────────────────────
    // 8. STAT COUNTER ANIMATION
    //    Counts up from 0 to the data-count
    //    value when the stat enters the viewport.
    // ──────────────────────────────────────────
    const statNumbers = document.querySelectorAll('.stat-number');

    function animateCounter(el) {
        const target = parseInt(el.getAttribute('data-count'));
        const duration = 1500; // ms
        const startTime = performance.now();

        function updateCount(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Use ease-out curve for smooth counting
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const currentCount = Math.round(easeOut * target);

            el.textContent = currentCount + '+';

            if (progress < 1) {
                requestAnimationFrame(updateCount);
            }
        }

        requestAnimationFrame(updateCount);
    }

    const statObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                statObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => statObserver.observe(el));


    // ──────────────────────────────────────────
    // 9. SKILL BAR ANIMATION
    //    Fills skill bars to their data-width %
    //    when they scroll into view.
    // ──────────────────────────────────────────
    const skillFills = document.querySelectorAll('.skill-fill');

    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const targetWidth = entry.target.getAttribute('data-width');
                entry.target.style.width = targetWidth + '%';
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    skillFills.forEach(el => skillObserver.observe(el));


    // ──────────────────────────────────────────
    // 10. HERO PARTICLE EFFECT
    //     Creates floating dots in the hero
    //     background for a subtle tech aesthetic.
    // ──────────────────────────────────────────
    const particleContainer = document.getElementById('hero-particles');

    function createParticles() {
        // Create a canvas for smooth particle rendering
        const canvas = document.createElement('canvas');
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.position = 'absolute';
        particleContainer.appendChild(canvas);

        const ctx = canvas.getContext('2d');
        let particles = [];
        const PARTICLE_COUNT = 60;

        function resize() {
            canvas.width = particleContainer.offsetWidth;
            canvas.height = particleContainer.offsetHeight;
        }
        resize();
        window.addEventListener('resize', resize);

        // Create particle objects
        for (let i = 0; i < PARTICLE_COUNT; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                radius: Math.random() * 2 + 0.5,
                speedX: (Math.random() - 0.5) * 0.5,
                speedY: (Math.random() - 0.5) * 0.5,
                opacity: Math.random() * 0.4 + 0.1
            });
        }

        function drawParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.forEach((p, i) => {
                // Move particle
                p.x += p.speedX;
                p.y += p.speedY;

                // Wrap around edges
                if (p.x < 0) p.x = canvas.width;
                if (p.x > canvas.width) p.x = 0;
                if (p.y < 0) p.y = canvas.height;
                if (p.y > canvas.height) p.y = 0;

                // Draw particle
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(100, 255, 218, ${p.opacity})`;
                ctx.fill();

                // Draw connections between nearby particles
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = p.x - particles[j].x;
                    const dy = p.y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 120) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `rgba(100, 255, 218, ${0.06 * (1 - distance / 120)})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            });

            requestAnimationFrame(drawParticles);
        }

        drawParticles();
    }

    createParticles();


    // ──────────────────────────────────────────
    // 11. CONTACT FORM (Design Only)
    //     Shows a success message on submit.
    //     No actual backend processing.
    // ──────────────────────────────────────────
    const contactForm = document.getElementById('contact-form');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // prevent page reload

        // Get the submit button
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;

        // Show sending state
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.7';

        // Simulate sending (2 second delay)
        setTimeout(() => {
            // Show success
            submitBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
            submitBtn.style.background = 'rgba(100, 255, 218, 0.2)';
            submitBtn.style.color = '#64ffda';
            submitBtn.style.borderColor = '#64ffda';

            // Reset the form fields
            contactForm.reset();

            // Restore original button after 3 seconds
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
                submitBtn.style.background = '';
                submitBtn.style.color = '';
                submitBtn.style.borderColor = '';
            }, 3000);
        }, 2000);
    });


    // ──────────────────────────────────────────
    // 12. COMBINED SCROLL EVENT HANDLER
    //     Fires all scroll-dependent functions
    //     in a single optimized listener.
    // ──────────────────────────────────────────
    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                handleNavbarScroll();
                highlightActiveLink();
                handleBackToTop();
                ticking = false;
            });
            ticking = true;
        }
    });

    // Run once on page load for initial state
    handleNavbarScroll();
    highlightActiveLink();
    handleBackToTop();


    // ──────────────────────────────────────────
    // 13. SMOOTH SCROLL FOR ANCHOR LINKS
    //     Overrides default anchor behavior to
    //     provide buttery-smooth scrolling.
    // ──────────────────────────────────────────
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const navHeight = navbar.offsetHeight;
                const targetPosition = targetSection.offsetTop - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

}); // end DOMContentLoaded
