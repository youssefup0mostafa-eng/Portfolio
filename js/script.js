// =========================================
// DARK/LIGHT MODE TOGGLE
// =========================================
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle.querySelector('i');
const htmlElement = document.documentElement;

// Check for saved theme preference or use system preference (default dark per requirements)
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    htmlElement.setAttribute('data-theme', savedTheme);
    updateIcon(savedTheme);
} else {
    // Default to dark mode
    htmlElement.setAttribute('data-theme', 'dark');
    updateIcon('dark');
}

themeToggle.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);

    updateIcon(newTheme);
});

function updateIcon(theme) {
    if (theme === 'dark') {
        themeIcon.className = 'fas fa-sun'; // When dark, show sun to toggle light
    } else {
        themeIcon.className = 'fas fa-moon'; // When light, show moon to toggle dark
    }
}

// Ensure icon matches current theme on load
updateIcon(htmlElement.getAttribute('data-theme'));

// =========================================
// MOBILE NAVIGATION MENU
// =========================================
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links a');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close mobile menu when a link is clicked
navItems.forEach(item => {
    item.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// =========================================
// NAVBAR SCROLL EFFECT & ACTIVE STATE
// =========================================
const navbar = document.querySelector('.navbar');
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    // Add shadow to navbar on scroll
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Highlight active nav link
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(a => {
        a.classList.remove('active');
        if (a.getAttribute('href') === `#${current}`) {
            a.classList.add('active');
        }
    });
});

// =========================================
// SCROLL ANIMATIONS (INTERSECTION OBSERVER)
// =========================================
const fadeElements = document.querySelectorAll('.fade-in, .fade-in-up, .fade-in-left, .fade-in-right');

const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Check for staggered animation delay
            const delay = entry.target.getAttribute('data-delay');
            if (delay) {
                setTimeout(() => {
                    entry.target.classList.add('appear');
                }, delay);
            } else {
                entry.target.classList.add('appear');
            }
            // Optional: Remove observer after appearing to animate only once
            // observer.unobserve(entry.target);
        }
    });
}, observerOptions);

fadeElements.forEach(el => observer.observe(el));

// =========================================
// FORM SUBMISSION (PREVENT DEFAULT REFRESH)
// =========================================
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        // Prevent default form submission and redirect
        e.preventDefault();

        const btn = contactForm.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;

        // Show loading state
        btn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin"></i>';
        btn.disabled = true;

        try {
            const formData = new FormData(contactForm);

            // Send the actual message via fetch to Formspree endpoint
            const response = await fetch(contactForm.action, {
                method: contactForm.method,
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                // Visual feedback for success
                btn.innerHTML = 'Message Sent! <i class="fas fa-check"></i>';
                btn.style.backgroundColor = '#10b981'; // Success green
                btn.style.borderColor = '#10b981';
                contactForm.reset();
            } else {
                // If formspree returns an error
                btn.innerHTML = 'Error Sending! <i class="fas fa-exclamation-triangle"></i>';
                btn.style.backgroundColor = '#ef4444'; // Error red
                btn.style.borderColor = '#ef4444';
            }
        } catch (error) {
            btn.innerHTML = 'Network Error! <i class="fas fa-wifi"></i>';
            btn.style.backgroundColor = '#ef4444';
            btn.style.borderColor = '#ef4444';
        }

        // Reset button after 3 seconds
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.backgroundColor = '';
            btn.style.borderColor = '';
            btn.disabled = false;
        }, 3000);
    });
}
