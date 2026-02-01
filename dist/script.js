
// ===================================
// HERO IMAGE SEQUENCE ANIMATION
// ===================================

const canvas = document.getElementById('hero-canvas');
// Only run if canvas exists (to avoid errors on pages without it, though this is a single page app)
if (canvas) {
    const context = canvas.getContext('2d');

    const frameCount = 80;
    const images = [];
    // Relative path to assets
    const imageSequencePath = 'hero/heroanimation/Smooth_cinematic_transition_1080p_2026020109_';

    // Preload images
    const loadedImages = new Set();

    for (let i = 0; i < frameCount; i++) {
        const img = new Image();
        const paddedIndex = i.toString().padStart(3, '0');
        img.src = `${imageSequencePath}${paddedIndex}.jpg`;
        img.onload = () => {
            loadedImages.add(i);
        };
        images.push(img);
    }

    // Animation variables
    const fps = 18; // Slower, more cinematic speed (18 FPS allows better detail visibility)
    const interval = 1000 / fps;
    let now;
    let then = Date.now();
    let delta;
    let currentFrame = 0;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        if (images[currentFrame] && images[currentFrame].complete) {
            renderFrame(currentFrame);
        }
    }

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    function renderFrame(frameIndex) {
        if (!images[frameIndex] || !images[frameIndex].complete) return;

        const img = images[frameIndex];

        // Calculate "cover" dimensions
        const canvasRatio = canvas.width / canvas.height;
        const imgRatio = img.width / img.height;

        let drawWidth, drawHeight, drawX, drawY;

        if (canvasRatio > imgRatio) {
            drawWidth = canvas.width;
            drawHeight = canvas.width / imgRatio;
            drawX = 0;
            drawY = (canvas.height - drawHeight) / 2;
        } else {
            drawWidth = canvas.height * imgRatio;
            drawHeight = canvas.height;
            drawX = (canvas.width - drawWidth) / 2;
            drawY = 0;
        }

        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(img, drawX, drawY, drawWidth, drawHeight);
    }

    function animate() {
        requestAnimationFrame(animate);

        now = Date.now();
        delta = now - then;

        if (delta > interval) {
            then = now - (delta % interval);

            if (loadedImages.has(currentFrame)) {
                renderFrame(currentFrame);
                currentFrame = (currentFrame + 1) % frameCount;
            }
        }
    }

    // Start animation loop
    animate();
}

// ===================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ===================================

const animatedElements = document.querySelectorAll(
    '.fade-in-up, .fade-in-left, .fade-in-right'
);

const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const delay = entry.target.dataset.delay || 0;
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, delay);
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

animatedElements.forEach(element => {
    observer.observe(element);
});

// ===================================
// PARALLAX EFFECT
// ===================================
const parallaxElements = document.querySelectorAll('.parallax-slow');

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;

    parallaxElements.forEach(element => {
        const speed = 0.3;
        const yPos = -(scrolled * speed);
        element.style.transform = `translateY(${yPos}px)`;
    });
});

// ===================================
// SMOOTH SCROLL FOR NAVIGATION
// ===================================

const navLinks = document.querySelectorAll('.nav-link, .footer-link, .btn-primary, .btn-secondary');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');

        if (href && href.startsWith('#')) {
            e.preventDefault();
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ===================================
// NAVIGATION BACKGROUND ON SCROLL
// ===================================

const nav = document.getElementById('nav');

function updateNavStyle() {
    const currentScroll = window.pageYOffset;

    if (nav) {
        if (currentScroll > 50) {
            // Revert to Dark Background logic
            nav.style.background = 'rgba(17, 17, 17, 0.95)';
            nav.style.backdropFilter = 'blur(10px)';
            nav.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.5)';
            nav.style.padding = '16px 0';
            nav.classList.add('scrolled'); // Used for transitions if any
        } else {
            // Transparent Gradient
            nav.style.background = 'linear-gradient(to bottom, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0) 100%)';
            nav.style.backdropFilter = 'blur(0px)';
            nav.style.boxShadow = 'none';
            nav.style.padding = '24px 0';
            nav.classList.remove('scrolled');
        }
    }
}

window.addEventListener('scroll', updateNavStyle);

// ===================================
// LOAD ANIMATIONS
// ===================================

window.addEventListener('load', () => {
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        setTimeout(() => {
            heroContent.classList.add('visible');
        }, 300);
    }
    // Initial nav check
    updateNavStyle();
});
