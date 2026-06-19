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
    // Lead & Campaign ROI Calculator
    // ----------------------------------------------------
    const calcBudget = document.getElementById('calc-budget');
    const calcCpl = document.getElementById('calc-cpl');
    const calcCloseRate = document.getElementById('calc-close-rate');
    const calcValue = document.getElementById('calc-value');

    const resLeads = document.getElementById('res-leads');
    const resSales = document.getElementById('res-sales');
    const resRevenue = document.getElementById('res-revenue');
    const resRoas = document.getElementById('res-roas');

    function calculateROI() {
        const budget = parseFloat(calcBudget.value) || 0;
        const cpl = parseFloat(calcCpl.value) || 0;
        const closeRate = parseFloat(calcCloseRate.value) || 0;
        const value = parseFloat(calcValue.value) || 0;

        if (budget <= 0 || cpl <= 0) {
            resLeads.innerText = '0';
            resSales.innerText = '0';
            resRevenue.innerText = '$0';
            resRoas.innerText = '0.0x';
            return;
        }

        // Calculations
        const leads = Math.floor(budget / cpl);
        const sales = Math.floor(leads * (closeRate / 100));
        const revenue = sales * value;
        const roas = budget > 0 ? (revenue / budget).toFixed(1) : '0.0';

        // Update UI
        resLeads.innerText = leads.toLocaleString();
        resSales.innerText = sales.toLocaleString();
        resRevenue.innerText = '$' + revenue.toLocaleString(undefined, {maximumFractionDigits: 0});
        resRoas.innerText = roas + 'x';
    }

    // Add event listeners for calculator inputs
    [calcBudget, calcCpl, calcCloseRate, calcValue].forEach(input => {
        input.addEventListener('input', calculateROI);
    });

    // Run initial calculation
    calculateROI();

    // ----------------------------------------------------
    // Campaign Strategy Matcher Tool
    // ----------------------------------------------------
    const stratNiche = document.getElementById('strat-niche');
    const stratGoal = document.getElementById('strat-goal');
    
    const strategyTitle = document.getElementById('strategy-title');
    const funnelContainer = document.getElementById('funnel-container');
    const strategyExplanation = document.getElementById('strategy-explanation');

    const strategies = {
        'lead-gen': {
            'leads': {
                title: 'High-Intent Meta Forms & Lead Scoring Funnel',
                steps: [
                    'Meta Ads targeting industry titles & custom list lookalikes.',
                    'Meta Instant Forms containing 3 custom qualification questions.',
                    'Auto-sync with client CRM via Zapier in real time.',
                    'Trigger immediate automated WhatsApp/SMS introduction.'
                ],
                explanation: 'Best for B2B/Consulting. Adding qualification questions directly in Meta forms weeds out junk leads, ensuring the sales team spends time only on hot opportunities.'
            },
            'sales': {
                title: 'VSL (Video Sales Letter) Lead Conversion Funnel',
                steps: [
                    'Google Search & Meta video ads driving traffic to a landing page.',
                    'Embedded 8-minute high-impact video explaining the solution.',
                    'Direct Calendly integration under the video for booking calls.',
                    'Retargeting ads offering a free downloadable Case Study PDF.'
                ],
                explanation: 'Excellent for agency and high-ticket service sales. The video pre-sells the client, converting cold traffic into qualified booked appointments.'
            },
            'brand': {
                title: 'Thought Leadership Content Distribution Funnel',
                steps: [
                    'Meta Engagement campaigns promoting educational blog posts/reels.',
                    'Pixel/Custom Audience tracking of users who watch 50%+ of videos.',
                    'Retargeting warm audience with social proof/reviews ads.',
                    'Newsletter subscription pop-up to capture long-term readers.'
                ],
                explanation: 'Focuses on authority building. By delivering value first, you create a highly receptive pool of warm audiences for later conversions.'
            }
        },
        'ecommerce': {
            'leads': {
                title: 'High-Value Lead Magnet / VIP Club Sign-Up Funnel',
                steps: [
                    'Meta Ads highlighting an exclusive product launch or VIP discount.',
                    'Interactive pop-up lead capture on the landing page (email/phone).',
                    'Dynamic welcome flow email providing the welcome coupon code.',
                    'SMS push notifications for limited stock notifications.'
                ],
                explanation: 'Constructs a valuable owned audience database. E-commerce leads are nurtured into repeat buyers through email flows and flash SMS updates.'
            },
            'sales': {
                title: 'Advantage+ Campaigns & Dynamic Catalog Retargeting Funnel',
                steps: [
                    'Advantage+ shopping campaigns optimizing for purchases.',
                    'Broad audience targeting letting Meta AI determine buyer profiles.',
                    'Dynamic Product Ads (DPA) targeting Add-to-Cart abandoners (last 14 days).',
                    'Post-purchase automated sequences targeting repeat buyers with upsells.'
                ],
                explanation: 'Designed to maximize catalog checkout volume. Leverages Meta\'s advanced learning algorithm for acquisition while keeping DPA ads running for conversion recovery.'
            },
            'brand': {
                title: 'Creator Partnership & Social Proof Amplification',
                steps: [
                    'Meta Partnership ads leveraging user-generated content (UGC).',
                    'Targeting lookalikes of existing buyers with lifestyle video hooks.',
                    'Interactive social engagement polls (Instagram stories/feed).',
                    'Retargeting viewers with user reviews and unboxing highlights.'
                ],
                explanation: 'Builds trust. Utilizing third-party creator credibility combined with performance budgets generates high-scale brand awareness and shopping interest.'
            }
        },
        'realestate': {
            'leads': {
                title: 'Property Showcase & Brochure Request Funnel',
                steps: [
                    'Meta Carousel Ads displaying high-resolution photos of properties.',
                    'Meta Lead Forms asking for budget, location, and purchase timeline.',
                    'Automatic PDF brochure download upon form completion.',
                    'Real estate sales representatives call within 15 minutes.'
                ],
                explanation: 'Optimized for high-ticket property acquisition. Filters leads by timeline and budget parameters to deliver actionable contact sheets to brokers.'
            },
            'sales': {
                title: 'Site Visit Booking & Private Preview Funnel',
                steps: [
                    'Google Search ads targeting local buyers searching high-intent terms.',
                    'Landing page showcasing virtual tour links and testimonials.',
                    'Incentivized call-to-action: "Book Private VIP Site Visit".',
                    'Drip SMS/WhatsApp campaign with project progress and construction updates.'
                ],
                explanation: 'Focuses on getting physical foot traffic to the property site. Building trust through progress updates converts digital leads into property bookings.'
            },
            'brand': {
                title: 'Local Developer Branding & Drone Flyover Funnel',
                steps: [
                    'Locally targeted Meta Video reach ads showing drone walkthroughs.',
                    'Broad location targeting (10km radius around the project site).',
                    'Social retargeting showcasing nearby project amenities (schools, malls).',
                    'Press release and PR highlights shared via local media targeting.'
                ],
                explanation: 'Generates local buzz. Drone videos capture visual attention, creating immediate regional recognition for the residential or commercial developer.'
            }
        },
        'local': {
            'leads': {
                title: 'Click-to-WhatsApp Local Reservation Funnel',
                steps: [
                    'Meta Local Ads (within 5-8 km radius of the business address).',
                    'Primary CTA set to "Send WhatsApp Message".',
                    'Pre-filled chat template: "Hi, I\'d like to book an appointment..."',
                    'Interactive appointment scheduler integration in WhatsApp.'
                ],
                explanation: 'Extremely high conversion rate. Local service buyers prefer immediate chat over complex forms. Perfect for gyms, clinics, and salons.'
            },
            'sales': {
                title: 'Introductory Offer / Voucher Landing Page Funnel',
                steps: [
                    'Facebook and Instagram feed ads promoting a special trial price.',
                    'Clean landing page collecting contact info to issue a unique coupon.',
                    'SMS/WhatsApp auto-sending the voucher code to their phone.',
                    'Follow-up sequence encouraging appointment booking before voucher expires.'
                ],
                explanation: 'Attracts new client trials. Issuing a coupon code with a short expiration date creates urgency, getting new customers through the physical door.'
            },
            'brand': {
                title: 'Google Maps Rank & Local Review Booster',
                steps: [
                    'Google Performance Max local campaigns driving physical visits.',
                    'Geotargeted ads highlighting stellar 5-star customer reviews.',
                    'Automated post-service SMS requesting feedback on Google Maps.',
                    'Incentivizing reviews with minor loyalty point perks.'
                ],
                explanation: 'Dominates regional search visibility. Building reviews combined with Google Local campaigns secures top organic maps placements.'
            }
        }
    };

    function updateStrategy() {
        const niche = stratNiche.value;
        const goal = stratGoal.value;

        const activeStrategy = strategies[niche]?.[goal];

        if (!activeStrategy) return;

        // Update title and explanation
        strategyTitle.innerText = activeStrategy.title;
        strategyExplanation.innerText = activeStrategy.explanation;

        // Clear and rebuild steps
        funnelContainer.innerHTML = '';
        activeStrategy.steps.forEach((stepText, idx) => {
            const stepNode = document.createElement('div');
            stepNode.className = 'funnel-step-node';
            stepNode.innerHTML = `<strong>Step ${idx + 1}:</strong> ${stepText}`;
            funnelContainer.appendChild(stepNode);
        });
    }

    // Add event listeners for strategy changer dropdowns
    stratNiche.addEventListener('change', updateStrategy);
    stratGoal.addEventListener('change', updateStrategy);

    // Run strategy display initially
    updateStrategy();

    // ----------------------------------------------------
    // Mock Contact Form Handling
    // ----------------------------------------------------
    const contactForm = document.getElementById('portfolio-contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('form-name').value.trim();
            const email = document.getElementById('form-email').value.trim();
            const service = document.getElementById('form-service').value;
            const message = document.getElementById('form-message').value.trim();
            const submitBtn = contactForm.querySelector('button[type="submit"]');

            if (!name || !email || !message) {
                showStatus('Please fill in all required fields.', 'error');
                return;
            }

            // Simulate form submission animation
            submitBtn.disabled = true;
            submitBtn.innerText = 'Sending message... 📨';
            formStatus.style.display = 'none';

            setTimeout(() => {
                // Mock success state
                showStatus(`Thank you, ${name}! Your brief has been submitted successfully. Jatin will connect with you soon at ${email}.`, 'success');
                contactForm.reset();
                submitBtn.disabled = false;
                submitBtn.innerText = 'Send Message 🚀';
                
                // Clear success state after 6 seconds
                setTimeout(() => {
                    formStatus.style.display = 'none';
                }, 6000);
            }, 1800);
        });
    }

    function showStatus(text, type) {
        formStatus.innerText = text;
        formStatus.className = 'form-status-msg ' + type;
    }

    // ----------------------------------------------------
    // Scroll Animations (Intersection Observer)
    // ----------------------------------------------------
    const animElements = document.querySelectorAll(
        '.skill-card, .info-card, .about-text-card, .tool-card, .timeline-container, .contact-box'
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
