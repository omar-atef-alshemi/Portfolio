/* ====================================
   Global Variables
   ==================================== */
const body = document.body;
const html = document.documentElement;
const navbar = document.getElementById('navbar');
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const themeToggle = document.getElementById('themeToggle');
const langToggle = document.getElementById('langToggle');
const scrollTop = document.getElementById('scrollTop');
const loader = document.querySelector('.loader');
const contactForm = document.getElementById('contactForm');
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
const scrollProgressBar = document.getElementById('scrollProgress');
const whatsappWidget = document.getElementById('whatsappWidget');

// Get current language and theme from localStorage
let currentLang = localStorage.getItem('lang') || 'ar';
let currentTheme = localStorage.getItem('theme') || 'dark';

let typedInstance = null;

/* ====================================
   Page Load & Initialization
   ==================================== */
window.addEventListener('load', () => {
    // Hide loader
    setTimeout(() => {
        loader.classList.add('hidden');
    }, 1000);

    // Initialize AOS
    AOS.init({
        duration: 800,
        offset: 80,
        once: true,
        easing: 'ease-out-cubic'
    });

    // Initialize Language and Theme first
    setLanguage(currentLang);
    setTheme(currentTheme);

    // Initializations
    initTyped(currentLang);
    initParticles(currentTheme);
    animateStats();
    animateSkills();

    // Show WhatsApp badge with delay
    setTimeout(() => {
        const badge = document.querySelector('.whatsapp-badge');
        if (badge) badge.style.opacity = '1';
    }, 4000);

    // Set current year in footer
    document.getElementById('year').textContent = new Date().getFullYear();
});

/* ====================================
   Scroll Progress & Scroll Events
   ==================================== */
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    
    // Update scroll progress bar
    if (docHeight > 0) {
        const scrollPercent = (scrollY / docHeight) * 100;
        scrollProgressBar.style.width = scrollPercent + '%';
    }

    // Add scrolled class to navbar
    if (scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Show/hide scroll to top button
    if (scrollY > 300) {
        scrollTop.classList.add('show');
    } else {
        scrollTop.classList.remove('show');
    }

    // Update active nav link
    updateActiveNavLink();
});

/* ====================================
   Mobile Menu Toggle
   ==================================== */
menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : 'auto';
});

// Close menu when clicking on nav link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
        body.style.overflow = 'auto';
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
        body.style.overflow = 'auto';
    }
});

/* ====================================
   Update Active Nav Link on Scroll
   ==================================== */
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.scrollY;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 120;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) navLink.classList.add('active');
        }
    });
}

/* ====================================
   Theme Toggle (Dark/Light Mode)
   ==================================== */
themeToggle.addEventListener('click', () => {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(currentTheme);
    localStorage.setItem('theme', currentTheme);
    
    // Re-initialize particles to update color palette
    initParticles(currentTheme);
});

function setTheme(theme) {
    if (theme === 'light') {
        body.setAttribute('data-theme', 'light');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        body.removeAttribute('data-theme');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
}

/* ====================================
   Language Toggle (Arabic/English)
   ==================================== */
langToggle.addEventListener('click', () => {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    setLanguage(currentLang);
    localStorage.setItem('lang', currentLang);
    
    // Re-initialize dynamic text animations
    initTyped(currentLang);
});

function setLanguage(lang) {
    if (lang === 'en') {
        html.setAttribute('lang', 'en');
        html.setAttribute('dir', 'ltr');
        body.setAttribute('dir', 'ltr');
        langToggle.querySelector('.lang-text').textContent = 'AR';
        
        // Translate all nodes containing data-en attributes
        document.querySelectorAll('[data-en]').forEach(element => {
            const englishText = element.getAttribute('data-en');
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = englishText;
            } else {
                element.textContent = englishText;
            }
        });
    } else {
        html.setAttribute('lang', 'ar');
        html.setAttribute('dir', 'rtl');
        body.setAttribute('dir', 'rtl');
        langToggle.querySelector('.lang-text').textContent = 'EN';
        
        // Translate all nodes containing data-ar attributes
        document.querySelectorAll('[data-ar]').forEach(element => {
            const arabicText = element.getAttribute('data-ar');
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = arabicText;
            } else {
                element.textContent = arabicText;
            }
        });
    }
}

/* ====================================
   Initialize Typed.js
   ==================================== */
function initTyped(lang) {
    if (typedInstance) {
        typedInstance.destroy();
    }

    const typedAr = [
        'مطور Full Stack متكامل',
        'متخصص MEAN Stack',
        'مطور واجهات أنجولار (Angular)',
        'مطور خوادم Node.js & Express'
    ];

    const typedEn = [
        'Full Stack Web Developer',
        'MEAN Stack Specialist',
        'Angular Frontend Developer',
        'Node.js & Express Developer'
    ];

    typedInstance = new Typed('#typed', {
        strings: lang === 'ar' ? typedAr : typedEn,
        typeSpeed: 60,
        backSpeed: 40,
        backDelay: 2500,
        loop: true,
        showCursor: true,
        cursorChar: '|'
    });
}

/* ====================================
   Initialize Particles.js
   ==================================== */
function initParticles(theme) {
    if (!window.particlesJS) return;
    
    // Choose particle color depending on the active theme
    const particleColor = theme === 'light' ? '#7C3AED' : '#06B6D4';
    
    particlesJS('particles-js', {
        particles: {
            number: {
                value: 65,
                density: {
                    enable: true,
                    value_area: 800
                }
            },
            color: {
                value: particleColor
            },
            shape: {
                type: 'circle',
                stroke: {
                    width: 0,
                    color: '#000000'
                }
            },
            opacity: {
                value: theme === 'light' ? 0.15 : 0.25,
                random: true,
                anim: {
                    enable: true,
                    speed: 1,
                    opacity_min: 0.05,
                    sync: false
                }
            },
            size: {
                value: 3,
                random: true,
                anim: {
                    enable: true,
                    speed: 1.5,
                    size_min: 0.1,
                    sync: false
                }
            },
            line_linked: {
                enable: true,
                distance: 140,
                color: particleColor,
                opacity: theme === 'light' ? 0.12 : 0.2,
                width: 1
            },
            move: {
                enable: true,
                speed: 1.5,
                direction: 'none',
                random: true,
                straight: false,
                out_mode: 'out',
                bounce: false,
                attract: {
                    enable: false,
                    rotateX: 600,
                    rotateY: 1200
                }
            }
        },
        interactivity: {
            detect_on: 'canvas',
            events: {
                onhover: {
                    enable: true,
                    mode: 'grab'
                },
                onclick: {
                    enable: true,
                    mode: 'push'
                },
                resize: true
            },
            modes: {
                grab: {
                    distance: 140,
                    line_linked: {
                        opacity: 0.4
                    }
                },
                push: {
                    particles_nb: 3
                }
            }
        },
        retina_detect: true
    });
}

/* ====================================
   Smooth Scroll for Navigation
   ==================================== */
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

/* ====================================
   Scroll to Top Button
   ==================================== */
scrollTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

/* ====================================
   Animate Stats Counter
   ==================================== */
function animateStats() {
    const stats = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-count'));
                animateCounter(entry.target, target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    stats.forEach(stat => observer.observe(stat));
}

function animateCounter(element, target) {
    let current = 0;
    const duration = 1800; // Counter runtime duration in ms
    const increment = Math.ceil(target / (duration / 30));
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + (target === 100 ? '%' : '+');
            clearInterval(timer);
        } else {
            element.textContent = current;
        }
    }, 30);
}

/* ====================================
   Animate Skill Bars
   ==================================== */
function animateSkills() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progress = entry.target.getAttribute('data-progress');
                entry.target.style.width = progress + '%';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    skillBars.forEach(bar => observer.observe(bar));
}

/* ====================================
   Project Filter Sort
   ==================================== */
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        
        // Toggle active button CSS class
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Apply filter logic
        projectCards.forEach(card => {
            if (filter === 'all' || card.classList.contains(filter)) {
                card.classList.remove('hide');
                card.style.opacity = '1';
                card.style.transform = 'scale(1)';
            } else {
                card.classList.add('hide');
                card.style.opacity = '0';
                card.style.transform = 'scale(0.9)';
            }
        });
    });
});

/* ====================================
   Contact Form Submission to WhatsApp
   ==================================== */
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value || 'Unspecified';
    const message = document.getElementById('message').value;
    
    // Construct message string in the active language
    let whatsappMessage = '';
    if (currentLang === 'ar') {
        whatsappMessage = `*رسالة جديدة من معرض أعمالك*\n\n` +
                          `*الاسم:* ${name}\n` +
                          `*البريد الإلكتروني:* ${email}\n` +
                          `*الموضوع:* ${subject}\n\n` +
                          `*الرسالة:*\n${message}`;
    } else {
        whatsappMessage = `*New message from your Portfolio website*\n\n` +
                          `*Name:* ${name}\n` +
                          `*Email:* ${email}\n` +
                          `*Subject:* ${subject}\n\n` +
                          `*Message:*\n${message}`;
    }
    
    const whatsappURL = `https://wa.me/201111262940?text=${encodeURIComponent(whatsappMessage)}`;
    
    // Launch notifications and redirect
    showNotification(
        currentLang === 'ar' ? 'جاري فتح تطبيق WhatsApp...' : 'Opening WhatsApp app...',
        'success'
    );
    
    setTimeout(() => {
        window.open(whatsappURL, '_blank');
        contactForm.reset();
    }, 1000);
});

/* ====================================
   Copy to Clipboard Utility
   ==================================== */
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification(
            currentLang === 'ar' ? 'تم نسخ النص إلى الحافظة!' : 'Copied text to clipboard!',
            'success'
        );
    }).catch(err => {
        console.error('Failed to copy text: ', err);
    });
}

// Attach click listeners to copies
document.querySelectorAll('.contact-method').forEach(element => {
    element.addEventListener('click', (e) => {
        // Prevent click if clicking direct anchor
        if (e.target.closest('a')) return;
        
        const valueToCopy = element.querySelector('p').textContent;
        copyToClipboard(valueToCopy);
    });
});

/* ====================================
   Show Toast Notifications
   ==================================== */
function showNotification(message, type = 'success') {
    // Remove existing notifications first to prevent stacking
    const oldNotify = document.querySelector('.notification');
    if (oldNotify) oldNotify.remove();

    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Set custom coordinates depending on layout direction
    const slideDirection = currentLang === 'ar' ? 'right' : 'left';
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        ${slideDirection}: 30px;
        background: ${type === 'success' ? '#10B981' : '#EF4444'};
        color: white;
        padding: 16px 26px;
        border-radius: 16px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
        display: flex;
        align-items: center;
        gap: 12px;
        font-weight: 700;
        z-index: 10002;
    `;
    
    // Insert notification CSS animations dynamically
    const styleElem = document.createElement('style');
    styleElem.className = 'temp-style';
    styleElem.textContent = `
        @keyframes slideIn {
            from { transform: translateX(${currentLang === 'ar' ? '150%' : '-150%'}); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(${currentLang === 'ar' ? '150%' : '-150%'}); opacity: 0; }
        }
    `;
    
    document.head.appendChild(styleElem);
    document.body.appendChild(notification);
    
    // Remove notification after delay
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.4s ease forwards';
        setTimeout(() => {
            notification.remove();
            styleElem.remove();
        }, 400);
    }, 3000);
}

/* ====================================
   Trigger CV Print/Download Layout
   ==================================== */
function printPage() {
    window.print();
}

// Listen to keyboard shortcut
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
        e.preventDefault();
        printPage();
    }
});

console.log('%c👋 Welcome to Omar Atef Al Shemi\'s Portfolio Console!', 'font-size: 16px; color: #8B5CF6; font-weight: bold;');
console.log('%cCheck out my works and feel free to reach out via WhatsApp at +201111262940.', 'font-size: 13px; color: #06B6D4;');