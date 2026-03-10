// --- Interactive Starfield Canvas ---
const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');

let width, height;
let stars = [];

function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    initStars();
}

class Star {
    constructor() {
        this.reset();
    }
    
    reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.z = Math.random() * width; // depth
        this.size = Math.random() * 1.5;
        this.speed = (Math.random() * 0.5) + 0.1;
    }
    
    update() {
        this.z -= this.speed;
        if (this.z <= 0) {
            this.reset();
            this.z = width; // Start from furthest
        }
    }
    
    draw() {
        let x = (this.x - width/2) * (width/this.z) + width/2;
        let y = (this.y - height/2) * (width/this.z) + height/2;
        let s = this.size * (width/this.z);
        
        // fade logic based on depth
        let alpha = 1 - (this.z / width);
        
        // Tint some stars slightly cyan
        let color = Math.random() > 0.8 ? `rgba(0, 208, 255, ${alpha})` : `rgba(255, 255, 255, ${alpha})`;

        ctx.beginPath();
        ctx.fillStyle = color;
        ctx.arc(x, y, s, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initStars() {
    stars = [];
    let numStars = window.innerWidth < 768 ? 400 : 800;
    for (let i = 0; i < numStars; i++) {
        stars.push(new Star());
    }
}

function animateStars() {
    ctx.clearRect(0, 0, width, height);
    stars.forEach(star => {
        star.update();
        star.draw();
    });
    requestAnimationFrame(animateStars);
}

window.addEventListener('resize', resize);
resize();
animateStars();

// --- Glitch Effect for Hero Text ---
// A subtle glitch done via JS interval modifying text shadow briefly
const glitchText = document.querySelector('.glitch');
setInterval(() => {
    if(Math.random() > 0.95) {
        glitchText.style.textShadow = `
            ${Math.random() * 10 - 5}px 0 rgba(0,255,255,0.5),
            ${Math.random() * -10 + 5}px 0 rgba(255,0,0,0.5)
        `;
        setTimeout(() => {
            glitchText.style.textShadow = '0 0 30px rgba(0, 208, 255, 0.2)';
        }, 100);
    }
}, 200);

// --- Scroll Animations using Intersection Observer ---
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // Animate only once
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in, .slide-up, .slide-left, .slide-right, .zoom-in').forEach((el) => {
    observer.observe(el);
});

// --- Dynamic Parallax slightly affecting glass panels on mouse move ---
document.addEventListener('mousemove', (e) => {
    const x = e.clientX / window.innerWidth - 0.5;
    const y = e.clientY / window.innerHeight - 0.5;
    
    document.querySelectorAll('.glass-card').forEach(card => {
        // very subtle tilt
        card.style.transform = `perspective(1000px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) translateY(${card.classList.contains('hovered') ? '-10px' : '0'})`;
    });
});

// Handle hover states to not override mouse move parallax completely
document.querySelectorAll('.glass-card').forEach(card => {
    card.addEventListener('mouseenter', () => card.classList.add('hovered'));
    card.addEventListener('mouseleave', () => {
        card.classList.remove('hovered');
        card.style.transform = `transform: perspective(1000px) rotateY(0deg) rotateX(0deg)`;
    });
});

// --- Dynamic Navbar Background on Scroll ---
const nav = document.querySelector('.glass-nav');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.style.background = 'rgba(2, 5, 10, 0.95)';
        nav.style.boxShadow = '0 4px 30px rgba(0, 208, 255, 0.1)';
    } else {
        nav.style.background = 'rgba(2, 5, 10, 0.7)';
        nav.style.boxShadow = 'none';
    }
});
