// Initialize AOS
AOS.init({
    duration: 1000,
    once: true,
    offset: 100,
    easing: 'ease-out-cubic',
});

const heroSwiper = new Swiper('.hero-swiper', {
    loop: true,
    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
        dynamicBullets: true,
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    effect: 'creative',
    creativeEffect: {
        limitProgress: 3,
        perspective: true,
        prev: {
            translate: ['-100%', '-100%', -300],
            rotate: [0, 0, -25],
            scale: 0.5,
            opacity: 0.05,
        },
        next: {
            translate: ['100%', '100%', -300],
            rotate: [0, 0, 25],
            scale: 0.5,
            opacity: 0.05,
        },
    },
    speed: 1500,
    grabCursor: true,
    allowTouchMove: true,
    keyboard: {
        enabled: true,
        onlyInViewport: true,
    },
    on: {
        init: function () {
            animateTextElements(document.querySelector('.swiper-slide-active'));
        },
        slideChangeTransitionStart: function () {
            // Reset all slides
            document.querySelectorAll('.swiper-slide').forEach(slide => {
                const textEls = slide.querySelectorAll('.animate-text');
                textEls.forEach(el => {
                    el.style.opacity = '0';
                    el.style.transform = 'translateX(-60px) skewX(10deg)';
                    el.style.transition = 'none';
                });
            });
        },
        slideChangeTransitionEnd: function () {
            const activeSlide = document.querySelector('.swiper-slide-active');
            animateTextElements(activeSlide);
        }
    }
});

// Animation function
function animateTextElements(slide) {
    const animatedEls = slide.querySelectorAll('.animate-text');
    animatedEls.forEach((el, index) => {
        setTimeout(() => {
            el.style.transition = 'all 0.6s ease-out';
            el.style.opacity = '1';
            el.style.transform = 'translateX(0) skewX(0deg)';
        }, index * 300);
    });
}


// Testimonials Swiper
// Initialize Swiper
const testimonialsSwiper = new Swiper('.testimonials-swiper', {
    loop: true, // Infinite loop
    autoplay: {
        delay: 2000,
        dots: false,
        disableOnInteraction: true,
    },
    pagination: {
        el: '.testimonials-swiper .swiper-pagination',
        clickable: true,
    },
    breakpoints: {
        0: { // Mobile
            slidesPerView: 1,
            spaceBetween: 20,
        },
        768: { // Tablet
            slidesPerView: 2,
            spaceBetween: 30,
        },
        1024: { // Desktop
            slidesPerView: 3,
            spaceBetween: 40,
        },
    },
});

// Progress bar for hero autoplay
let progressBar = document.createElement('div');
progressBar.style.cssText = `
                position: absolute;
                bottom: 0;
                left: 0;
                width: 0%;
                height: 3px;
                background: var(--primary-green);
                z-index: 20;
                transition: width 0.1s ease;
            `;
document.querySelector('.hero-section').appendChild(progressBar);

// Update progress bar
heroSwiper.on('autoplayTimeLeft', function (s, time, progress) {
    progressBar.style.width = (1 - progress) * 100 + '%';
});

// Reset progress bar on slide change
heroSwiper.on('slideChangeTransitionStart', function () {
    progressBar.style.width = '0%';
});

// Background Animation
function initBackgroundAnimation() {
    const canvas = document.getElementById('backgroundCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 50;

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.radius = Math.random() * 2 + 1;
            this.opacity = Math.random() * 0.5 + 0.2;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(34, 197, 94, ${this.opacity})`;
            ctx.fill();
        }
    }

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });

        // Draw connections
        particles.forEach((particle, i) => {
            particles.slice(i + 1).forEach(otherParticle => {
                const dx = particle.x - otherParticle.x;
                const dy = particle.y - otherParticle.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 100) {
                    ctx.beginPath();
                    ctx.moveTo(particle.x, particle.y);
                    ctx.lineTo(otherParticle.x, otherParticle.y);
                    ctx.strokeStyle = `rgba(34, 197, 94, ${0.1 * (1 - distance / 100)
                        })`;
                    ctx.stroke();
                }
            });
        });

        requestAnimationFrame(animate);
    }

    animate();

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Navbar scroll effect
function initNavbarScroll() {
    window.addEventListener('scroll', function () {
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    });
}

// Counter Animation
function animateCounter(element) {
    if (!element) return;

    const target = parseInt(element.getAttribute('data-count'));
    if (isNaN(target)) return;

    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

// Progress Bar Animation
function animateProgressBar(element) {
    if (!element) return;

    const width = element.getAttribute('data-width');
    if (!width) return;

    setTimeout(() => {
        element.style.width = width + '%';
    }, 200);
}

// Intersection Observer for animations
function initIntersectionObserver() {
    if (!window.IntersectionObserver) return;

    const observer = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    if (
                        entry.target.classList.contains('count-up')
                    ) {
                        animateCounter(entry.target);
                        entry.target.classList.remove('count-up');
                    }
                    if (
                        entry.target.classList.contains(
                            'progress-bar'
                        )
                    ) {
                        animateProgressBar(entry.target);
                    }
                    if (
                        entry.target.classList.contains('loading')
                    ) {
                        entry.target.classList.add('loaded');
                    }
                }
            });
        },
        { threshold: 0.5 }
    );

    // Observe elements
    document
        .querySelectorAll('.count-up')
        .forEach(el => observer.observe(el));
    document
        .querySelectorAll('.progress-bar')
        .forEach(el => observer.observe(el));
    document
        .querySelectorAll('.loading')
        .forEach(el => observer.observe(el));
}

// Smooth scrolling for navigation links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(
                this.getAttribute('href')
            );
            if (target) {
                const navbarHeight =
                    document.querySelector('.navbar').offsetHeight;
                const targetPosition =
                    target.offsetTop - navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth',
                });
            }
        });
    });
}

// Scroll indicator functionality
function initScrollIndicator() {
    const scrollIndicator =
        document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function () {
            const statsSection =
                document.querySelector('.stats-section');
            if (statsSection) {
                const navbarHeight =
                    document.querySelector('.navbar').offsetHeight;
                const targetPosition =
                    statsSection.offsetTop - navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth',
                });
            }
        });
    }
}

// Back to top button
function initBackToTop() {
    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopBtn.className = 'btn btn-primary position-fixed';
    backToTopBtn.style.cssText = `
                    bottom: 20px;
                    right: 20px;
                    z-index: 1000;
                    border-radius: 50%;
                    padding: 10px !important;
                    width: 50px;
                    height: 50px;
                    display: none;
                    background: #22c55e;
                    border: none;
                    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
                `;

    document.body.appendChild(backToTopBtn);

    window.addEventListener('scroll', function () {
        if (window.pageYOffset > 300) {
            backToTopBtn.style.display = 'block';
        } else {
            backToTopBtn.style.display = 'none';
        }
    });

    backToTopBtn.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    });
}

// Pause hero autoplay on hover
function initHeroHoverEvents() {
    const heroSection = document.querySelector('.hero-section');
    if (heroSection && heroSwiper) {
        heroSection.addEventListener('mouseenter', () => {
            heroSwiper.autoplay.stop();
        });

        heroSection.addEventListener('mouseleave', () => {
            heroSwiper.autoplay.start();
        });
    }
}

// Keyboard navigation for hero
function initKeyboardNavigation() {
    document.addEventListener('keydown', function (e) {
        if (heroSwiper) {
            if (e.key === 'ArrowLeft') {
                heroSwiper.slidePrev();
            } else if (e.key === 'ArrowRight') {
                heroSwiper.slideNext();
            }
        }
    });
}

// Initialize all functions
function initializeApp() {
    // Initialize background animation
    initBackgroundAnimation();

    // Initialize navigation and interactions
    initNavbarScroll();
    initSmoothScroll();
    initScrollIndicator();
    initKeyboardNavigation();

    // Initialize animations and observers
    initIntersectionObserver();

    // Initialize utility functions
    initBackToTop();
    initHeroHoverEvents();
}

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', initializeApp);


// Filter functionality
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function () {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
    });
});

// Card hover animations
document.querySelectorAll('.company-card, .story-card').forEach(card => {
    card.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-8px)';
    });

    card.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0)';
    });
});

// Button click animations
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255,255,255,0.3)';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s linear';
        ripple.style.pointerEvents = 'none';

        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add CSS for ripple animation
const style = document.createElement('style');
style.textContent = `
            @keyframes ripple {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
document.head.appendChild(style);