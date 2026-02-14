// =================================
// KEWAGAMANG LEGAL - PREMIUM JS
// Advanced Interactions & Animations
// =================================

// =================================
// PRELOADER WITH PREMIUM EFFECTS
// =================================

window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    const spinner = document.querySelector('.preloader-spinner');
    
    // Create premium orbiting particles
    if (spinner) {
        for (let i = 0; i < 12; i++) {
            const particle = document.createElement('div');
            particle.className = 'spinner-particle';
            particle.style.cssText = `
                position: absolute;
                width: 10px;
                height: 10px;
                background: linear-gradient(135deg, #B8975A, #D4B86E);
                border-radius: 50%;
                top: 50%;
                left: 50%;
                margin: -5px 0 0 -5px;
                box-shadow: 0 0 15px rgba(184, 151, 90, 0.7);
                animation: orbitParticle 3s linear infinite;
                animation-delay: ${i * 0.25}s;
                opacity: 0;
            `;
            spinner.appendChild(particle);
        }
        
        // Add advanced orbit animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes orbitParticle {
                0% {
                    transform: rotate(0deg) translateX(60px) scale(0);
                    opacity: 0;
                }
                15% {
                    opacity: 1;
                }
                85% {
                    opacity: 1;
                }
                100% {
                    transform: rotate(360deg) translateX(60px) scale(1.2);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    setTimeout(() => {
        preloader.classList.add('hidden');
        setTimeout(() => {
            preloader.style.display = 'none';
            document.body.classList.add('loaded');
        }, 600);
    }, 5000);
});

// =================================
// NAVIGATION FUNCTIONALITY
// =================================

const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const menuClose = document.getElementById('menuClose');

// Sticky navigation with smooth transitions
let lastScrollTop = 0;
const topBar = document.querySelector('.top-bar');

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
        navbar.classList.add('scrolled');
        if (topBar) topBar.style.transform = 'translateY(-100%)';
    } else {
        navbar.classList.remove('scrolled');
        if (topBar) topBar.style.transform = 'translateY(0)';
    }
    
    lastScrollTop = scrollTop;
});

// Top bar transition
if (topBar) {
    topBar.style.transition = 'transform 0.4s ease';
}

// Hamburger menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
});

// Menu close button (X button)
if (menuClose) {
    menuClose.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
}

// Close menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('active') && 
        !navMenu.contains(e.target) && 
        !hamburger.contains(e.target)) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// =================================
// SMOOTH SCROLLING
// =================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const offsetTop = target.offsetTop - 100;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// =================================
// COUNTER ANIMATION (ACHIEVEMENTS)
// =================================

const achievementNumbers = document.querySelectorAll('.achievement-number');
let countersAnimated = false;

const animateAchievements = () => {
    achievementNumbers.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2500;
        const increment = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };

        updateCounter();
    });
};

// Intersection Observer for achievement animation
const achievementObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !countersAnimated) {
            countersAnimated = true;
            animateAchievements();
        }
    });
}, {
    threshold: 0.5,
    rootMargin: '0px'
});

const achievementSection = document.querySelector('.overview-sidebar');
if (achievementSection) {
    achievementObserver.observe(achievementSection);
}

// =================================
// CONTACT FORM VALIDATION
// =================================

const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const fullName = document.getElementById('fullName').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // Validation
        let isValid = true;
        let errorMessage = '';
        
        // Name validation
        if (fullName.length < 2) {
            isValid = false;
            errorMessage = 'Please enter a valid full name.';
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address.';
        }
        
        // Phone validation
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;
        if (!phoneRegex.test(phone) || phone.length < 8) {
            isValid = false;
            errorMessage = 'Please enter a valid phone number.';
        }
        
        // Subject validation
        if (subject.length < 3) {
            isValid = false;
            errorMessage = 'Please enter a valid subject.';
        }
        
        // Message validation
        if (message.length < 10) {
            isValid = false;
            errorMessage = 'Please enter a message with at least 10 characters.';
        }
        
        // Display result
        if (isValid) {
            formMessage.textContent = 'Thank you for your inquiry. Our team will contact you within 24 hours.';
            formMessage.className = 'form-message success';
            contactForm.reset();
            
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 6000);
        } else {
            formMessage.textContent = errorMessage;
            formMessage.className = 'form-message error';
            
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);
        }
    });
}

// =================================
// NEWSLETTER FORM VALIDATION
// =================================

const newsletterForm = document.getElementById('newsletterForm');
const newsletterMessage = document.getElementById('newsletterMessage');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('newsletterEmail').value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (emailRegex.test(email)) {
            newsletterMessage.textContent = 'Successfully subscribed! You will receive our quarterly legal insights.';
            newsletterMessage.className = 'form-message success';
            newsletterForm.reset();
            
            setTimeout(() => {
                newsletterMessage.style.display = 'none';
            }, 6000);
        } else {
            newsletterMessage.textContent = 'Please enter a valid email address.';
            newsletterMessage.className = 'form-message error';
            
            setTimeout(() => {
                newsletterMessage.style.display = 'none';
            }, 5000);
        }
    });
}

// =================================
// FOOTER NEWSLETTER FORM
// =================================

const footerNewsletterForm = document.getElementById('footerNewsletterForm');

if (footerNewsletterForm) {
    footerNewsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('footerEmail').value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (emailRegex.test(email)) {
            alert('Successfully subscribed! You will receive our legal insights.');
            footerNewsletterForm.reset();
        } else {
            alert('Please enter a valid email address.');
        }
    });
}

// =================================
// BACK TO TOP BUTTON
// =================================

const backToTop = document.getElementById('backToTop');

if (backToTop) {
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 400) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// =================================
// PREMIUM SCROLL ANIMATIONS
// =================================

const animateOnScroll = () => {
    const elements = document.querySelectorAll(
        '.section-title, .section-description, .expertise-card, .why-card, ' +
        '.team-card, .insight-card, .testimonial-card, .achievement-card, ' +
        '.overview-text-premium p, h3, .lead-text'
    );
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -80px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                const isMobile = window.innerWidth <= 768;
                
                if (isMobile) {
                    entry.target.classList.add('scroll-animate');
                    // Alternate animation direction
                    if (index % 2 === 0) {
                        entry.target.classList.add('animate-right');
                    }
                }
                
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }, index * 60);
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    elements.forEach(element => {
        if (window.innerWidth <= 768) {
            element.style.opacity = '0';
            element.style.transform = 'translateX(-50px)';
            element.style.transition = 'opacity 0.9s cubic-bezier(0.4, 0, 0.2, 1), transform 0.9s cubic-bezier(0.4, 0, 0.2, 1)';
        }
        observer.observe(element);
    });
};

// Initialize animations after preloader
setTimeout(() => {
    animateOnScroll();
}, 5500);

// Re-initialize on resize
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        animateOnScroll();
    }, 250);
});

// =================================
// ACTIVE NAVIGATION LINK
// =================================

const sections = document.querySelectorAll('section[id]');

const setActiveLink = () => {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 120;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            if (navLink) {
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                navLink.classList.add('active');
            }
        }
    });
};

window.addEventListener('scroll', setActiveLink);

// =================================
// PERFORMANCE OPTIMIZATION
// =================================

// Debounce function for scroll events
function debounce(func, wait = 15, immediate = true) {
    let timeout;
    return function() {
        const context = this;
        const args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// Apply debounce to scroll-heavy functions
window.addEventListener('scroll', debounce(setActiveLink, 50));

// =================================
// ACCESSIBILITY ENHANCEMENTS
// =================================

// Add keyboard navigation support for hamburger menu
hamburger.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        hamburger.click();
    }
});

// Trap focus within mobile menu when open
const trapFocus = (element) => {
    const focusableElements = element.querySelectorAll(
        'a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])'
    );
    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];
    
    element.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            if (e.shiftKey) {
                if (document.activeElement === firstFocusable) {
                    lastFocusable.focus();
                    e.preventDefault();
                }
            } else {
                if (document.activeElement === lastFocusable) {
                    firstFocusable.focus();
                    e.preventDefault();
                }
            }
        }
        
        if (e.key === 'Escape') {
            menuClose.click();
        }
    });
};

if (navMenu) {
    trapFocus(navMenu);
}

// =================================
// FORM INPUT ENHANCEMENTS
// =================================

// Add focus effects to form inputs
const formInputs = document.querySelectorAll('input, textarea');

formInputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', function() {
        this.parentElement.classList.remove('focused');
        if (this.value.trim() !== '') {
            this.parentElement.classList.add('filled');
        } else {
            this.parentElement.classList.remove('filled');
        }
    });
});

// =================================
// PREVENT LAYOUT SHIFT
// =================================

// Add aspect ratio boxes for images before they load
document.querySelectorAll('img').forEach(img => {
    if (!img.complete) {
        img.style.minHeight = '250px';
        img.addEventListener('load', function() {
            this.style.minHeight = '';
        });
    }
});

// =================================
// PARALLAX EFFECT FOR CTA BANNER
// =================================

const ctaBanner = document.querySelector('.cta-banner-background');

if (ctaBanner) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const bannerTop = ctaBanner.offsetTop;
        const bannerHeight = ctaBanner.offsetHeight;
        
        if (scrolled > bannerTop - window.innerHeight && scrolled < bannerTop + bannerHeight) {
            const parallaxSpeed = 0.5;
            const yPos = -(scrolled - bannerTop) * parallaxSpeed;
            ctaBanner.style.transform = `translateY(${yPos}px)`;
        }
    });
}

// =================================
// INITIALIZE ON LOAD
// =================================

window.addEventListener('load', () => {
    // Remove any loading states
    document.body.classList.add('loaded');
    
    // Set initial active link
    setActiveLink();
});

console.log('Kewagamang Legal - Premium Website Initialized Successfully');