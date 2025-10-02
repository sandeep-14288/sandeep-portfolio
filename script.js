// Typing Animation
const typingText = document.getElementById('typing-text');
const textToType = 'Sandeep Kumar T';
let charIndex = 0;

function typeText() {
    if (charIndex < textToType.length) {
        typingText.textContent += textToType.charAt(charIndex);
        charIndex++;
        setTimeout(typeText, 150);
    }
}

// Start typing animation when page loads
window.addEventListener('load', () => {
    setTimeout(typeText, 1000);
});

// Particle Background Animation
function createParticles() {
    const particlesContainer = document.getElementById('particles-container');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random size between 2px and 6px
        const size = Math.random() * 4 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        // Random position
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        
        // Random animation delay
        particle.style.animationDelay = Math.random() * 6 + 's';
        particle.style.animationDuration = (Math.random() * 4 + 4) + 's';
        
        particlesContainer.appendChild(particle);
    }
}

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar Background Change on Scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.8)';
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
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for scroll animations
const animateElements = document.querySelectorAll('.glass-card, .skill-category, .project-card, .achievement-card');
animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Skill Item Hover Effects
document.querySelectorAll('.skill-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.boxShadow = '0 15px 40px rgba(0, 212, 255, 0.3)';
        
        const icon = this.querySelector('i');
        icon.style.transform = 'scale(1.2) rotate(10deg)';
        icon.style.textShadow = '0 0 25px rgba(0, 212, 255, 0.8)';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.boxShadow = '';
        
        const icon = this.querySelector('i');
        icon.style.transform = 'scale(1) rotate(0deg)';
        icon.style.textShadow = '';
    });
});

// Project Card Enhanced Hover Effects
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
        this.style.boxShadow = '0 20px 50px rgba(0, 212, 255, 0.4)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
        this.style.boxShadow = '';
    });
});

// Button Ripple Effect
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// CSS for ripple effect
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Social Links Hover Effects
document.querySelectorAll('.social-link').forEach(link => {
    link.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px) rotate(10deg)';
        this.style.boxShadow = '0 15px 35px rgba(0, 212, 255, 0.4)';
    });
    
    link.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) rotate(0deg)';
        this.style.boxShadow = '';
    });
});

// Dynamic Tech Circle Animation
function animateTechCircle() {
    const orbits = document.querySelectorAll('.orbit');
    orbits.forEach((orbit, index) => {
        orbit.style.animation = `rotate ${20 + index * 10}s linear infinite`;
        if (index % 2 === 1) {
            orbit.style.animationDirection = 'reverse';
        }
    });
}

// Parallax Effect for Hero Section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const techCircle = document.querySelector('.tech-circle');
    if (techCircle) {
        techCircle.style.transform = `translateY(${scrolled * 0.3}px) rotate(${scrolled * 0.1}deg)`;
    }
});

// Loading Animation
window.addEventListener('load', () => {
    // Create particles
    createParticles();
    
    // Animate tech circle
    animateTechCircle();
    
    // Add loading complete class to body
    document.body.classList.add('loaded');
    
    // Stagger animation for skill items
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach((item, index) => {
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, index * 100);
    });
});

// Advanced Intersection Observer for Complex Animations
const complexObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const element = entry.target;
            
            // Different animations based on element type
            if (element.classList.contains('skill-category')) {
                element.style.animation = 'slideInFromLeft 0.8s ease forwards';
            } else if (element.classList.contains('project-card')) {
                element.style.animation = 'slideInFromBottom 0.8s ease forwards';
            } else if (element.classList.contains('achievement-card')) {
                element.style.animation = 'fadeInScale 0.8s ease forwards';
            }
        }
    });
}, {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
});

// Add complex animations CSS
const complexAnimationsStyle = document.createElement('style');
complexAnimationsStyle.textContent = `
    @keyframes slideInFromLeft {
        from {
            opacity: 0;
            transform: translateX(-50px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideInFromBottom {
        from {
            opacity: 0;
            transform: translateY(50px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes fadeInScale {
        from {
            opacity: 0;
            transform: scale(0.8);
        }
        to {
            opacity: 1;
            transform: scale(1);
        }
    }
`;
document.head.appendChild(complexAnimationsStyle);

// Observe elements for complex animations
document.querySelectorAll('.skill-category, .project-card, .achievement-card').forEach(el => {
    complexObserver.observe(el);
});

// Contact Form Interactions (if form is added later)
const contactItems = document.querySelectorAll('.contact-item');
contactItems.forEach((item, index) => {
    setTimeout(() => {
        item.style.opacity = '1';
        item.style.transform = 'translateX(0)';
    }, index * 200);
    
    // Initially hide items
    item.style.opacity = '0';
    item.style.transform = 'translateX(-20px)';
    item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
});

// Enhanced Cursor Trail Effect
let mouseX = 0;
let mouseY = 0;
let trailElements = [];

// Create cursor trail elements
for (let i = 0; i < 10; i++) {
    const trail = document.createElement('div');
    trail.className = 'cursor-trail';
    trail.style.cssText = `
        position: fixed;
        width: 8px;
        height: 8px;
        background: radial-gradient(circle, rgba(0, 212, 255, 0.8), transparent);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        opacity: ${1 - i * 0.1};
    `;
    document.body.appendChild(trail);
    trailElements.push(trail);
}

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

// Animate cursor trail
function animateCursorTrail() {
    for (let i = trailElements.length - 1; i > 0; i--) {
        trailElements[i].style.left = trailElements[i - 1].style.left;
        trailElements[i].style.top = trailElements[i - 1].style.top;
    }
    
    trailElements[0].style.left = mouseX + 'px';
    trailElements[0].style.top = mouseY + 'px';
    
    requestAnimationFrame(animateCursorTrail);
}

animateCursorTrail();

// Mobile Menu Toggle (for future mobile navigation)
const mobileMenuBtn = document.createElement('button');
mobileMenuBtn.className = 'mobile-menu-btn';
mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
mobileMenuBtn.style.cssText = `
    display: none;
    background: none;
    border: none;
    color: #00d4ff;
    font-size: 1.5rem;
    cursor: pointer;
    
    @media (max-width: 768px) {
        display: block;
    }
`;

// Performance optimization: Throttle scroll events
let ticking = false;

function updateOnScroll() {
    // Navbar background change
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.8)';
    }
    
    // Parallax effect
    const scrolled = window.pageYOffset;
    const techCircle = document.querySelector('.tech-circle');
    if (techCircle) {
        techCircle.style.transform = `translateY(${scrolled * 0.3}px) rotate(${scrolled * 0.1}deg)`;
    }
    
    ticking = false;
}

function requestTick() {
    if (!ticking) {
        requestAnimationFrame(updateOnScroll);
        ticking = true;
    }
}

window.addEventListener('scroll', requestTick);

console.log('🚀 Sandeep Kumar T Portfolio - Loaded Successfully!');
