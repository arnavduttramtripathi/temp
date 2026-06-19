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
    // Campaign Optimization Showcase Dashboard
    // ----------------------------------------------------
    const btnBefore = document.getElementById('btn-before');
    const btnAfter = document.getElementById('btn-after');

    const valCpl = document.getElementById('val-cpl');
    const valCtr = document.getElementById('val-ctr');
    const valLeads = document.getElementById('val-leads');

    const barFillCpl = document.getElementById('bar-fill-cpl');
    const barFillCtr = document.getElementById('bar-fill-ctr');
    const barFillLeads = document.getElementById('bar-fill-leads');

    const barLblCpl = document.getElementById('bar-lbl-cpl');
    const barLblCtr = document.getElementById('bar-lbl-ctr');
    const barLblLeads = document.getElementById('bar-lbl-leads');

    const metricsData = {
        before: {
            cpl: '$16.50',
            ctr: '1.2%',
            leads: '120',
            fillCpl: '35%',
            fillCtr: '30%',
            fillLeads: '25%',
            lblCpl: '35% Efficiency',
            lblCtr: '30% Strength',
            lblLeads: '25% Volume'
        },
        after: {
            cpl: '$6.20',
            ctr: '3.9%',
            leads: '480',
            fillCpl: '90%',
            fillCtr: '85%',
            fillLeads: '95%',
            lblCpl: '90% Efficiency (Reduced Cost)',
            lblCtr: '85% Strength (Improved Hook)',
            lblLeads: '95% Volume (4x Output Scale)'
        }
    };

    function updateShowcase(state) {
        const data = metricsData[state];

        // Add transient animation classes
        [valCpl, valCtr, valLeads].forEach(el => el.classList.remove('value-improved'));
        void valCpl.offsetWidth; // Trigger reflow to restart CSS animations

        // Set text values
        valCpl.innerText = data.cpl;
        valCtr.innerText = data.ctr;
        valLeads.innerText = data.leads;

        // Set bar fills
        barFillCpl.style.width = data.fillCpl;
        barFillCtr.style.width = data.fillCtr;
        barFillLeads.style.width = data.fillLeads;

        // Set label texts
        barLblCpl.innerText = data.lblCpl;
        barLblCtr.innerText = data.lblCtr;
        barLblLeads.innerText = data.lblLeads;

        // Add animations back
        [valCpl, valCtr, valLeads].forEach(el => el.classList.add('value-improved'));
    }

    btnBefore.addEventListener('click', () => {
        btnBefore.classList.add('active');
        btnAfter.classList.remove('active');
        updateShowcase('before');
    });

    btnAfter.addEventListener('click', () => {
        btnAfter.classList.add('active');
        btnBefore.classList.remove('active');
        updateShowcase('after');
    });

    // Run initial rendering
    setTimeout(() => {
        updateShowcase('before');
    }, 200);

    // ----------------------------------------------------
    // Scroll Animations (Intersection Observer)
    // ----------------------------------------------------
    const animElements = document.querySelectorAll(
        '.company-card, .info-card, .growth-card, .opt-widget, .growth-number'
    );

    // Initial styles setups
    animElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    });

    const observerOptions = {
        root: null,
        threshold: 0.1,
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
