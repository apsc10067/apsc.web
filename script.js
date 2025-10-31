// ==================== Animated Background Particles ====================
document.addEventListener('DOMContentLoaded', () => {
    const particlesContainer = document.getElementById('particles');
    
    // Create animated particles
    const createParticles = () => {
        const particleCount = 15; // Reduced from 30 for better performance
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            
            const size = Math.random() * 3 + 2;
            const duration = Math.random() * 20 + 10;
            const xOffset = Math.random() * 400 - 200;
            const delay = Math.random() * 20;
            
            particle.style.setProperty('--duration', `${duration}s`);
            particle.style.setProperty('--x-offset', `${xOffset}px`);
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = `${delay}s`;
            
            particlesContainer.appendChild(particle);
        }
    };
    
    // Create gradient animation orbs
    const createOrbAnimation = () => {
        const styles = document.createElement('style');
        styles.textContent = `
            @keyframes orbFloat1 {
                0% { transform: translate(0, 0) scale(1); }
                25% { transform: translate(100px, -100px) scale(1.1); }
                50% { transform: translate(50px, -200px) scale(0.9); }
                75% { transform: translate(-100px, -50px) scale(1.05); }
                100% { transform: translate(0, 0) scale(1); }
            }
            @keyframes orbFloat2 {
                0% { transform: translate(0, 0) scale(1); }
                25% { transform: translate(-80px, 80px) scale(1.05); }
                50% { transform: translate(-150px, 50px) scale(1.1); }
                75% { transform: translate(-50px, -80px) scale(0.95); }
                100% { transform: translate(0, 0) scale(1); }
            }
        `;
        document.head.appendChild(styles);
    };
    
    createParticles();
    createOrbAnimation();
});

// ==================== Animated Titles Rotation ====================
document.addEventListener('DOMContentLoaded', () => {
    const titleItems = document.querySelectorAll('.title-item');

    // Make all titles visible
    if (titleItems.length > 0) {
        titleItems.forEach((item) => {
            item.style.display = 'block';
            item.style.opacity = '1';
        });
    }
});

// ==================== Smooth Scroll and Active Navigation ====================
document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
});

// ==================== Hamburger Menu ====================
const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ==================== Contact Form Handler ====================
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = contactForm.querySelector('input[type="text"]').value;
    const email = contactForm.querySelector('input[type="email"]').value;
    const subject = contactForm.querySelector('input[type="text"]:nth-of-type(2)').value;
    const message = contactForm.querySelector('textarea').value;

    // Validate form
    if (!name || !email || !subject || !message) {
        showNotification('Please fill in all fields', 'error');
        return;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }

    // Simulate form submission
    const submitButton = contactForm.querySelector('button');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;

    // Simulate API call
    setTimeout(() => {
        showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
        contactForm.reset();
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }, 1500);
});

// ==================== Notification System ====================
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        </div>
    `;

    document.body.appendChild(notification);

    // Add styles for notification
    const style = document.createElement('style');
    style.innerHTML = `
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            backdrop-filter: blur(10px);
            z-index: 10000;
            animation: slideIn 0.3s ease-out;
        }

        .notification-success {
            background: rgba(0, 255, 136, 0.1);
            border: 1px solid #00ff88;
            color: #00ff88;
        }

        .notification-error {
            background: rgba(255, 51, 102, 0.1);
            border: 1px solid #ff3366;
            color: #ff3366;
        }

        .notification-info {
            background: rgba(0, 217, 255, 0.1);
            border: 1px solid #00d9ff;
            color: #00d9ff;
        }

        .notification-content {
            display: flex;
            align-items: center;
            gap: 0.75rem;
        }

        .notification-content i {
            font-size: 1.2rem;
        }

        @keyframes slideIn {
            from {
                opacity: 0;
                transform: translateX(100px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }

        @keyframes slideOut {
            from {
                opacity: 1;
                transform: translateX(0);
            }
            to {
                opacity: 0;
                transform: translateX(100px);
            }
        }
    `;
    document.head.appendChild(style);

    // Remove notification after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 4000);
}

// ==================== Scroll Animations ====================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideInUp 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe skill categories and project cards
document.querySelectorAll('.skill-category, .project-card, .education-card').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// ==================== Active Navigation Link Styling ====================
const style = document.createElement('style');
style.innerHTML = `
    .nav-link.active {
        color: #00d9ff;
    }

    .nav-link.active::after {
        width: 100%;
    }
`;
document.head.appendChild(style);

// ==================== Mobile Menu Toggle ====================
document.addEventListener('click', (e) => {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// ==================== Smooth Scroll for Anchor Links ====================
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

// ==================== Typing Animation for Hero Title ====================
function typeWriter(element, text, speed = 100) {
    let index = 0;
    element.textContent = '';
    
    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// ==================== Counter Animation ====================
function animateCounters() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                entry.target.classList.add('animated');
                const finalValue = entry.target.textContent;
                
                if (finalValue.includes('+') || finalValue.includes('%')) {
                    const numValue = parseInt(finalValue);
                    let currentValue = 0;
                    const increment = Math.ceil(numValue / 50);
                    
                    const interval = setInterval(() => {
                        currentValue += increment;
                        if (currentValue >= numValue) {
                            entry.target.textContent = finalValue;
                            clearInterval(interval);
                        } else {
                            entry.target.textContent = currentValue + (finalValue.includes('+') ? '+' : finalValue.includes('%') ? '%' : '');
                        }
                    }, 30);
                }
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => counterObserver.observe(stat));
}

// ==================== Parallax Effect ====================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const stars = document.querySelector('.stars');
    
    if (stars) {
        stars.style.backgroundPosition = `${scrolled * 0.5}px ${scrolled * 0.5}px`;
    }
});

// ==================== Initialize ====================
document.addEventListener('DOMContentLoaded', () => {
    animateCounters();
    
    // Add animation to hero content
    const heroText = document.querySelector('.hero-text');
    if (heroText) {
        heroText.style.animation = 'slideInUp 0.8s ease-out';
    }
    
    const heroImage = document.querySelector('.hero-image');
    if (heroImage) {
        heroImage.style.animation = 'slideInUp 0.8s ease-out 0.2s both';
    }
});

// ==================== Keyboard Navigation ====================
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const navMenu = document.querySelector('.nav-menu');
        const hamburger = document.getElementById('hamburger');
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// ==================== Dark Mode Toggle (Optional Enhancement) ====================
// Uncomment if you want to add dark/light mode toggle
/*
function toggleDarkMode() {
    document.body.classList.toggle('light-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('light-mode') ? 'false' : 'true');
}

// Check saved preference
if (localStorage.getItem('darkMode') === 'false') {
    document.body.classList.add('light-mode');
}
*/

// ==================== Error Handling ====================
window.addEventListener('error', (event) => {
    console.error('An error occurred:', event.error);
});

// ==================== Performance Monitoring ====================
if (window.performance && window.performance.timing) {
    window.addEventListener('load', () => {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log('Page load time: ' + pageLoadTime + 'ms');
    });
}

// ==================== Copy to Clipboard Function ====================
function copyToClipboard(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    showNotification('Copied to clipboard!', 'success');
}

// ==================== Add to social links for copying ====================
document.querySelectorAll('.social-link').forEach(link => {
    link.addEventListener('click', (e) => {
        // You can customize this to copy contact info
        // e.preventDefault();
        // showNotification('Link copied!', 'success');
    });
});

// ==================== Utility Functions ====================
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

function debounce(func, delay) {
    let timeoutId;
    return function() {
        const args = arguments;
        const context = this;
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(context, args), delay);
    };
}

// ==================== Responsive Image Loading ====================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ==================== Animated Statistics Counters ====================
document.addEventListener('DOMContentLoaded', () => {
    // Intersection Observer for stats animation
    if ('IntersectionObserver' in window) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                    entry.target.classList.add('animated');
                    animateCounters();
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        const statisticsSection = document.getElementById('statistics');
        if (statisticsSection) {
            statsObserver.observe(statisticsSection);
        }
    }

    function animateCounters() {
        const statCounts = document.querySelectorAll('.stat-count');
        
        statCounts.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2500; // 2.5 seconds
            const increment = target / (duration / 16); // 60 FPS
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
    }
});

// ==================== Scroll Progress Bar ====================
window.addEventListener('scroll', () => {
    const scrollProgress = document.getElementById('scrollProgress');
    const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    scrollProgress.style.width = scrolled + '%';
});

// ==================== Dark Mode Toggle ====================
document.addEventListener('DOMContentLoaded', () => {
    const darkModeToggle = document.getElementById('darkModeToggle');
    const html = document.documentElement;
    
    // Check localStorage for dark mode preference
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
        darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }

    darkModeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isEnabled = document.body.classList.contains('dark-mode');
        localStorage.setItem('darkMode', isEnabled);
        
        // Update icon
        if (isEnabled) {
            darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        }
    });
});

// ==================== Download Resume ====================
document.addEventListener('DOMContentLoaded', () => {
    const downloadBtn = document.getElementById('downloadResume');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', () => {
            // Create a simple text representation since we don't have actual PDF
            const resumeContent = `
ATHARVA PRATAP SINGH CHUNDAWAT
Computer Science & Business Systems Student
Chandigarh University | apsc.cu10067@gmail.com | +91-9509390241
Daulatgarh, Rajasthan

EDUCATION
- B.E. Computer Science & Business Systems | Chandigarh University | 2023-2027
- 12th Grade PCM | Shiv Jyoti Convent School, Kota | CBSE
- 10th Grade | The Mayoor School, Ajmer | CBSE

SKILLS
Programming: C, C++, Python, JavaScript, HTML5, CSS3
Databases: MySQL, Database Design, SQL
Tools: Git, GitHub, Linux, Version Control
Specializations: AI & ML, Ethical Hacking, Digital Marketing
Certifications: Multiple Python, Hacking, AI, and Digital Marketing Certifications
Soft Skills: Leadership, Problem Solving, Team Collaboration, Communication

PROJECTS
- Hotel Management System: Database-driven application for hotel operations
- Library Management System: Complete library system with database integration
- Drone Delivery Research: Published research on drone delivery networks
- Ethical Hacking: Security research and penetration testing projects
- AI/ML Projects: Machine learning models and implementations
- Competitive Programming: Solved 500+ DSA problems

EXPERIENCE
- Class Representative (2025-Present)
- CSBIZ Nexus Society Secretary (2024-2025)
- Social Internship, Village Daulatgarh (2024)
- NCC & Sports Leadership (2023-2024)

ACHIEVEMENTS
- NCC A Level Certified
- District Level Player (Hockey & Softball)
- Published Research Paper at ICCTDC 2025
- Organized 10+ Events
- 8+ Professional Certifications
            `;

            const element = document.createElement('a');
            element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(resumeContent));
            element.setAttribute('download', 'Atharva_Resume.txt');
            element.style.display = 'none';
            document.body.appendChild(element);
            element.click();
            document.body.removeChild(element);
        });
    }
});

// ==================== Smooth Scroll Animations with AOS ====================
document.addEventListener('DOMContentLoaded', () => {
    // Simple scroll animation implementation (alternative to AOS library)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'slideInUp 0.8s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all skill categories, project cards, etc.
    document.querySelectorAll('.skill-category, .project-card, .experience-card, .award-card, .testimonial-card, .hobby-card, .stat-box').forEach(el => {
        observer.observe(el);
    });
});

// ==================== 3D Tilt Effect (Vanilla Tilt Implementation) ====================
document.addEventListener('DOMContentLoaded', () => {
    const tiltElements = document.querySelectorAll('.skill-category, .project-card, .experience-card, .award-card, .testimonial-card, .hobby-card, .stat-box');
    
    tiltElements.forEach(element => {
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });

        element.addEventListener('mouseleave', () => {
            element.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
        });
    });
});

// ==================== Custom Cursor Effects ====================
// DISABLED - Custom cursor removed for better performance
/*
document.addEventListener('DOMContentLoaded', () => {
    const cursor = document.createElement('div');
    cursor.classList.add('custom-cursor');
    document.body.appendChild(cursor);

    const cursorTrail = document.createElement('div');
    cursorTrail.classList.add('cursor-trail');
    document.body.appendChild(cursorTrail);

    let mouseX = 0;
    let mouseY = 0;
    let trailX = 0;
    let trailY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';

        // Smooth trail following
        trailX += (mouseX - trailX) * 0.2;
        trailY += (mouseY - trailY) * 0.2;
        cursorTrail.style.left = trailX + 'px';
        cursorTrail.style.top = trailY + 'px';
    });

    // Change cursor on hover
    const interactiveElements = document.querySelectorAll('a, button, .skill-category, .project-card, .award-card, .testimonial-card');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('active');
            cursorTrail.classList.add('active');
        });
        
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('active');
            cursorTrail.classList.remove('active');
        });
    });
});
*/

