// Mobile Menu Toggle
const mobileMenu = document.getElementById('mobileMenu');
const navLinks = document.getElementById('navLinks');

mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenu.classList.toggle('active');
});

// Close mobile menu when clicking a link
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileMenu.classList.remove('active');
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!mobileMenu.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('active');
        mobileMenu.classList.remove('active');
    }
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed nav
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Scroll to Top Button
const scrollTop = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTop.classList.add('visible');
    } else {
        scrollTop.classList.remove('visible');
    }
});

scrollTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// View Course Details Toggle
const viewCourseBtn = document.getElementById('viewCourseBtn');
const courseDetails = document.getElementById('courseDetails');

viewCourseBtn.addEventListener('click', () => {
    if (courseDetails.style.display === 'none' || courseDetails.style.display === '') {
        courseDetails.style.display = 'block';
        viewCourseBtn.innerHTML = '<span>🔼 Hide Course Details</span>';
        // Smooth scroll to course details
        setTimeout(() => {
            const offsetTop = courseDetails.offsetTop - 100;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }, 100);
    } else {
        courseDetails.style.display = 'none';
        viewCourseBtn.innerHTML = '<span>📖 View Course Details</span>';
        // Scroll back to course card
        const courseCard = document.getElementById('course');
        const offsetTop = courseCard.offsetTop - 100;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
});

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target); // Stop observing once animated
        }
    });
}, observerOptions);

// Observe all sections and cards
document.querySelectorAll('section, .glass-card, .included-item, .why-item, .curriculum-item').forEach(el => {
    observer.observe(el);
});

// Navbar background on scroll
const nav = document.querySelector('nav');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        nav.style.background = 'rgba(10, 10, 10, 0.98)';
        nav.style.boxShadow = '0 5px 30px rgba(212, 175, 55, 0.1)';
    } else {
        nav.style.background = 'rgba(10, 10, 10, 0.95)';
        nav.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// Prevent default for social media links that are placeholders
document.querySelectorAll('.social-icon').forEach(icon => {
    if (icon.getAttribute('href') === '#') {
        icon.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Social media links will be added soon!');
        });
    }
});

// Add loading state for WhatsApp buttons
document.querySelectorAll('a[href^="https://wa.me"]').forEach(link => {
    link.addEventListener('click', function() {
        const originalText = this.innerHTML;
        this.innerHTML = '<span>Opening WhatsApp...</span>';
        setTimeout(() => {
            this.innerHTML = originalText;
        }, 2000);
    });
});

// Performance optimization: Lazy load background animation
window.addEventListener('load', () => {
    const bgAnimation = document.querySelector('.bg-animation');
    if (bgAnimation) {
        bgAnimation.style.opacity = '1';
    }
});

// Handle viewport resize
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Close mobile menu on resize to desktop
        if (window.innerWidth > 968) {
            navLinks.classList.remove('active');
            mobileMenu.classList.remove('active');
        }
    }, 250);
});

// Add smooth reveal animation to course card
window.addEventListener('load', () => {
    const courseCard = document.querySelector('.course-card');
    if (courseCard) {
        setTimeout(() => {
            courseCard.style.opacity = '1';
            courseCard.style.transform = 'translateY(0)';
        }, 500);
    }
});

// Initialize: Set initial course card styles
const courseCard = document.querySelector('.course-card');
if (courseCard) {
    courseCard.style.opacity = '0';
    courseCard.style.transform = 'translateY(20px)';
    courseCard.style.transition = 'all 0.8s ease-out';
}

// Accessibility: Allow keyboard navigation for custom buttons
document.querySelectorAll('.btn, .social-icon, .scroll-top').forEach(element => {
    element.setAttribute('tabindex', '0');
    element.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            element.click();
        }
    });
});

console.log('🎓 Elite Pips Academy - Website Loaded Successfully!');
