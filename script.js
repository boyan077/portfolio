// Custom Cursor Glow
const cursorGlow = document.getElementById('cursor-glow');

let mouseX = 0;
let mouseY = 0;

// Variables for smooth trailing glow
let glowX = 0;
let glowY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

// Smooth trailing animation for the glow
function animateGlow() {
    glowX += (mouseX - glowX) * 0.15;
    glowY += (mouseY - glowY) * 0.15;
    
    if(cursorGlow) {
        cursorGlow.style.left = `${glowX}px`;
        cursorGlow.style.top = `${glowY}px`;
    }
    
    requestAnimationFrame(animateGlow);
}
animateGlow();

// Navigation Bar Scroll Effect and Hero Parallax
const navbar = document.querySelector('.navbar');
const heroContent = document.querySelector('.hero-content');
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    
    if (lastScrollY < currentScrollY && currentScrollY > 100) {
        // Scrolling down
        navbar.classList.add('scrolled-down');
    } else {
        // Scrolling up
        navbar.classList.remove('scrolled-down');
    }
    lastScrollY = currentScrollY;
    
    // Parallax and fade effect for Hero text
    if (heroContent) {
        // Calculate an opacity value between 1 and 0 (fades out at 400px scroll)
        let opacity = 1 - (currentScrollY / 500);
        opacity = Math.max(0, opacity); // Prevent negative
        
        // Move it down slightly and scale slightly
        let translateY = currentScrollY * 0.5;
        
        // Apply transform. E.g. darkening via opacity, overlay or CSS filter
        heroContent.style.opacity = opacity;
        heroContent.style.transform = `translateY(${translateY}px)`;
        // Optional dark blur effect as it scrolls out:
        heroContent.style.filter = `blur(${currentScrollY * 0.015}px)`;
    }
});

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

// Close mobile menu when link is clicked
const navItems = document.querySelectorAll('.nav-links a');
navItems.forEach(item => {
    item.addEventListener('click', () => {
        navLinks.classList.remove('active');
        if (hamburger) hamburger.classList.remove('active');
    });
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            // Optional: stop observing once it's visible if we want the animation only once
            // observer.unobserve(entry.target);
        } else {
            // Remove the class when it goes out of view to animate again when scrolling back
            entry.target.classList.remove('show');
        }
    });
}, observerOptions);

const hiddenElements = document.querySelectorAll('.hidden');
hiddenElements.forEach((el) => observer.observe(el));

// Delay triggers for staggering elements in hero view
window.addEventListener('DOMContentLoaded', () => {
    // Initial triggering of the hero section manually or let observer handle it
    setTimeout(() => {
        const homeSection = document.getElementById('home');
        if (homeSection) homeSection.classList.add('show');
    }, 100);
});
