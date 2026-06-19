document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // Theme Toggling
    // ----------------------------------------------------
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    
    // Check local storage or system preference
    const savedTheme = localStorage.getItem('portfolio-theme') || 
                       (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    
    htmlElement.setAttribute('data-theme', savedTheme);
    
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('portfolio-theme', newTheme);
    });

    // ----------------------------------------------------
    // Mobile Drawer Navigation Menu
    // ----------------------------------------------------
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const navLinksList = document.querySelectorAll('.nav-link');
    const header = document.getElementById('header');

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when link is clicked
    navLinksList.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Change header background on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = 'var(--shadow-main)';
            header.style.height = '70px';
        } else {
            header.style.boxShadow = 'none';
            header.style.height = '80px';
        }
    });

    // ----------------------------------------------------
    // Niche Filtering System
    // ----------------------------------------------------
    const filterButtons = document.querySelectorAll('.filter-btn');
    const clientCards = document.querySelectorAll('.client-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            clientCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all') {
                    card.classList.remove('hide');
                    // Reset opacity for transition
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                } else if (category === filterValue) {
                    card.classList.remove('hide');
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                } else {
                    card.classList.add('hide');
                }
            });
        });
    });

    // ----------------------------------------------------
    // Lightbox Screenshot Zoom Modal
    // ----------------------------------------------------
    const lightboxModal = document.getElementById('lightbox-modal');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');
    const zoomTriggers = document.querySelectorAll('.browser-content');

    zoomTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const imgSrc = trigger.getAttribute('data-src');
            
            // Find parent client card and extract title
            const parentCard = trigger.closest('.client-card');
            const clientTitle = parentCard.querySelector('.client-title-area h3').innerText;
            const clientNiche = parentCard.querySelector('.client-niche-tag').innerText;

            // Load values to lightbox
            lightboxImg.src = imgSrc;
            lightboxCaption.innerHTML = `<strong>${clientTitle}</strong> (${clientNiche}) — Campaign Performance Dashboard`;
            
            // Activate modal
            lightboxModal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Stop page scrolling
        });
    });

    function closeLightbox() {
        lightboxModal.classList.remove('active');
        document.body.style.overflow = 'auto'; // Re-enable page scrolling
        // Clear src to save memory/avoid loading flashes
        setTimeout(() => {
            lightboxImg.src = '';
        }, 300);
    }

    lightboxClose.addEventListener('click', closeLightbox);
    
    // Close when clicking background outside the image
    lightboxModal.addEventListener('click', (e) => {
        if (e.target === lightboxModal || e.target.classList.contains('lightbox-image-container')) {
            closeLightbox();
        }
    });

    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightboxModal.classList.contains('active')) {
            closeLightbox();
        }
    });

    // ----------------------------------------------------
    // Scroll Animations (Intersection Observer)
    // ----------------------------------------------------
    const animElements = document.querySelectorAll('.client-card');

    // Initial styles setups
    animElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(35px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    });

    const observerOptions = {
        root: null,
        threshold: 0.05,
        rootMargin: '0px 0px -50px 0px'
    };

    const animObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                target.style.opacity = '1';
                target.style.transform = 'translateY(0)';
                observer.unobserve(target); // Only animate once
            }
        });
    }, observerOptions);

    animElements.forEach(el => {
        animObserver.observe(el);
    });
});
