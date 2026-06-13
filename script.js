document.addEventListener('DOMContentLoaded', () => {
    // Mobile Navigation Menu Toggle
    const mobileNavToggle = document.getElementById('mobile-nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileNavToggle && navMenu) {
        mobileNavToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            // Change icon toggling
            const icon = mobileNavToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.className = 'fa-solid fa-xmark';
            } else {
                icon.className = 'fa-solid fa-bars-staggered';
            }
        });
    }

    // Close menu when navigation link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                const icon = mobileNavToggle.querySelector('i');
                icon.className = 'fa-solid fa-bars-staggered';
            }
        });
    });

    // Active Navigation Links highlighting on Scroll
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.pageYOffset || document.documentElement.scrollTop;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollPosition >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });

        // Header glassmorphism shadow on scroll
        const navbar = document.getElementById('navbar');
        if (navbar) {
            if (scrollPosition > 50) {
                navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.5)';
                navbar.style.padding = '10px 0';
            } else {
                navbar.style.boxShadow = 'none';
                navbar.style.padding = '20px 0';
            }
        }
    });

    // Portfolio Filtering Interaction
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active status from other buttons
            filterButtons.forEach(button => button.classList.remove('active'));
            // Add active status to clicked button
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                
                if (filterValue === 'all' || itemCategory === filterValue) {
                    item.style.display = 'block';
                    // Trigger simple entry fade animation
                    item.style.opacity = '0';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transition = 'opacity 0.4s ease';
                    }, 50);
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // Contact Form handling with simulated success state
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    if (contactForm && formStatus) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Set loading text
            const submitBtn = document.getElementById('btn-submit-contact');
            const originalBtnText = submitBtn.innerText;
            submitBtn.innerText = 'Sending message...';
            submitBtn.disabled = true;

            // Gather inputs (just simulated)
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const service = document.getElementById('service').value;
            const message = document.getElementById('message').value;

            // Simulate server network latency
            setTimeout(() => {
                // Successful submission state
                formStatus.className = 'form-status success';
                formStatus.innerHTML = `<i class="fa-solid fa-circle-check"></i> Thank you, ${name}! Your message has been sent successfully. We will get back to you shortly.`;
                
                // Reset form fields
                contactForm.reset();
                
                // Restore submit button state
                submitBtn.innerText = originalBtnText;
                submitBtn.disabled = false;

                // Remove status message after 6 seconds
                setTimeout(() => {
                    formStatus.innerHTML = '';
                    formStatus.className = 'form-status';
                }, 6000);
            }, 1500);
        });
    }

    // Interactive Floating WhatsApp Button Badge Animation
    const whatsappBadge = document.querySelector('.whatsapp-badge');
    if (whatsappBadge) {
        // Simple pulse animation trigger every 3 seconds
        setInterval(() => {
            whatsappBadge.style.transform = 'scale(1.2)';
            setTimeout(() => {
                whatsappBadge.style.transform = 'scale(1)';
            }, 300);
        }, 3000);
    }
});
