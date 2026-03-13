function goToPage(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(p => {
        p.classList.remove('active');
        p.style.display = 'none';
    });
    const target = document.getElementById(pageId);
    target.style.display = 'flex';
    setTimeout(() => target.classList.add('active'), 10);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function initBalloons() {
    const container = document.getElementById('balloons');
    const icons = ['🎈', '🎉', '✨'];
    for (let i = 0; i < 15; i++) {
        const b = document.createElement('div');
        b.innerHTML = icons[Math.floor(Math.random() * icons.length)];
        b.className = 'balloon';
        b.style.left = Math.random() * 100 + 'vw';
        b.style.animationDuration = (Math.random() * 5 + 8) + 's';
        b.style.animationDelay = Math.random() * 5 + 's';
        container.appendChild(b);
    }
}

const canvas = document.getElementById('fireworks-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function Particle(x, y) {
    this.x = x;
    this.y = y;
    this.size = Math.random() * 2 + 1;
    this.speedX = (Math.random() * 2 - 1) * 0.7;
    this.speedY = (Math.random() * 2 - 1) * 0.7;
    this.color = 'rgba(255, 255, 255, ' + (Math.random() * 0.5 + 0.5) + ')';
    this.life = 100;
    this.update = function() {
        this.x += this.speedX; this.y += this.speedY;
        this.speedX *= 0.985; this.speedY *= 0.985;
        this.life -= 0.6;
    };
    this.draw = function() {
        ctx.fillStyle = this.color;
        ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2); ctx.fill();
    };
}

function handleFireworks() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particles.length; i++) {
        particles[i].update(); particles[i].draw();
        if (particles[i].life <= 0) { particles.splice(i, 1); i--; }
    }
    requestAnimationFrame(handleFireworks);
}

function launchBurst() {
    for (let i = 0; i < 35; i++) {
        particles.push(new Particle(canvas.width / 2, canvas.height / 2));
    }
}

window.onload = () => {
    canvas.width = 450; canvas.height = 450;
    initBalloons(); handleFireworks();
    setInterval(launchBurst, 3000);
};