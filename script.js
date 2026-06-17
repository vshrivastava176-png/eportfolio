document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------
    // Navigation & Header Scroll State
    // ----------------------------------------
    const header = document.getElementById('main-header');
    const backToTopBtn = document.getElementById('back-to-top');

    const handleScroll = () => {
        const scrollPos = window.scrollY;

        // Change header background opacity on scroll
        if (scrollPos > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Show/hide Back to Top Button
        if (scrollPos > 400) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    };

    window.addEventListener('scroll', handleScroll);
    // Run once on load
    handleScroll();

    // ----------------------------------------
    // Mobile Navigation Drawer Toggle
    // ----------------------------------------
    const menuToggleBtn = document.getElementById('menu-toggle-btn');
    const primaryNav = document.getElementById('primary-navigation');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        const isOpened = menuToggleBtn.getAttribute('aria-expanded') === 'true';
        menuToggleBtn.setAttribute('aria-expanded', !isOpened);
        menuToggleBtn.classList.toggle('open');
        primaryNav.classList.toggle('open');
    };

    menuToggleBtn.addEventListener('click', toggleMenu);

    // Close mobile menu when nav links are clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (primaryNav.classList.contains('open')) {
                toggleMenu();
            }
        });
    });

    // ----------------------------------------
    // Active Link Tracking on Scroll
    // ----------------------------------------
    const sections = document.querySelectorAll('section');
    
    const activeLinkObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '-80px 0px -20% 0px'
    });

    sections.forEach(section => {
        activeLinkObserver.observe(section);
    });

    // ----------------------------------------
    // Scroll Reveal Animation (IntersectionObserver)
    // ----------------------------------------
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Once revealed, we stop observing this element
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // ----------------------------------------
    // Copy to Clipboard (Email & LinkedIn)
    // ----------------------------------------
    const copyButtons = document.querySelectorAll('.btn-copy');

    copyButtons.forEach(button => {
        button.addEventListener('click', async () => {
            const textToCopy = button.getAttribute('data-copy');
            const tooltip = button.querySelector('.tooltip');
            
            try {
                await navigator.clipboard.writeText(textToCopy);
                
                // Visual feedback
                tooltip.textContent = 'Copied!';
                button.classList.add('copied');
                
                setTimeout(() => {
                    tooltip.textContent = 'Copy';
                    button.classList.remove('copied');
                }, 2000);
            } catch (err) {
                console.error('Failed to copy text: ', err);
                tooltip.textContent = 'Failed to copy';
                setTimeout(() => {
                    tooltip.textContent = 'Copy';
                }, 2000);
            }
        });
    });

    // ----------------------------------------
    // Mock Contact Form Submission Control
    // ----------------------------------------
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('btn-form-submit');
    const submitText = submitBtn.querySelector('.submit-text');
    const spinner = submitBtn.querySelector('.spinner');
    const successMsg = document.getElementById('form-success-msg');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // UI updates to show loading
        submitBtn.disabled = true;
        submitText.classList.add('hidden');
        spinner.classList.remove('hidden');

        // Simulate API call delay (1.5 seconds)
        setTimeout(() => {
            // UI updates on success
            spinner.classList.add('hidden');
            submitText.textContent = 'Sent!';
            submitText.classList.remove('hidden');
            
            // Show Success Alert
            successMsg.classList.remove('hidden');
            contactForm.reset();

            // Reset submit button state after 3 seconds
            setTimeout(() => {
                submitBtn.disabled = false;
                submitText.textContent = 'Send Message';
                successMsg.classList.add('hidden');
            }, 5000);
        }, 1500);
    });

    // ----------------------------------------
    // Back to Top Action
    // ----------------------------------------
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});
