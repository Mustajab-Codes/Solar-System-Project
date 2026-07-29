
 
// ===== CURSOR =====
const cursor = document.getElementById('cursor');
const cursorTrail = document.getElementById('cursorTrail');
 
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    setTimeout(() => {
        cursorTrail.style.left = e.clientX + 'px';
        cursorTrail.style.top = e.clientY + 'px';
    }, 80);
});
 
document.addEventListener('mousedown', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(2)';
    cursorTrail.style.transform = 'translate(-50%, -50%) scale(0.5)';
});
 
document.addEventListener('mouseup', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(1)';
    cursorTrail.style.transform = 'translate(-50%, -50%) scale(1)';
});
 
// ===== LOADER =====
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loader').classList.add('hidden');
        const baseSpeeds = {};
        generateStars();
        generateAsteroids();
        initPlanets();
    }, 1800);
});
 
// ===== GENERATE STARS =====
function generateStars() {
    const container = document.getElementById('starsContainer');
    const count = 280;
 
    for (let i = 0; i < count; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
 
        const size = Math.random() * 2.5 + 0.5;
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const dur = (Math.random() * 4 + 2).toFixed(1);
        const delay = (Math.random() * 5).toFixed(1);
        const minOp = (Math.random() * 0.3 + 0.1).toFixed(2);
 
        star.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${x}%;
            top: ${y}%;
            --dur: ${dur}s;
            --delay: ${delay}s;
            --min-op: ${minOp};
        `;
 
        // Some stars are colored
        const colors = ['white', 'white', 'white', '#aad4ff', '#ffd9aa', '#ffaaaa'];
        star.style.background = colors[Math.floor(Math.random() * colors.length)];
 
        container.appendChild(star);
    }
}
 
// ===== GENERATE ASTEROIDS =====
function generateAsteroids() {
    const belt = document.getElementById('asteroidBelt');
    const count = 60;
 
    for (let i = 0; i < count; i++) {
        const asteroid = document.createElement('div');
        asteroid.classList.add('asteroid');
 
        const size = Math.random() * 2.5 + 0.5;
        const angle = Math.random() * 360;
        const radius = 200 + Math.random() * 50;
        const dur = (Math.random() * 80 + 60).toFixed(0);
 
        // Convert polar to cartesian from center
        const rad = (angle * Math.PI) / 180;
        const cx = 225, cy = 225;
        const x = cx + radius * Math.cos(rad);
        const y = cy + radius * Math.sin(rad);
 
        asteroid.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            --dur: ${dur}s;
            --x: ${x}px;
            --y: ${y}px;
            animation-delay: -${Math.random() * 80}s;
            animation-duration: ${dur}s;
            transform-origin: ${cx - x}px ${cy - y}px;
        `;
 
        belt.appendChild(asteroid);
    }
}
 
// ===== PLANET INTERACTIONS =====
const infoPanel = document.getElementById('infoPanel');
const closeBtn = document.getElementById('closeBtn');
const infoPlanetIcon = document.getElementById('infoPlanetIcon');
const infoName = document.getElementById('infoName');
const infoDistance = document.getElementById('infoDistance');
const infoPeriod = document.getElementById('infoPeriod');
const infoTemp = document.getElementById('infoTemp');
const infoMoons = document.getElementById('infoMoons');
const infoFact = document.getElementById('infoFact');
 
// Tooltip
const tooltip = document.createElement('div');
tooltip.classList.add('planet-tooltip');
document.body.appendChild(tooltip);
 
function initPlanets() {
    const planets = document.querySelectorAll('.planet');
 
    planets.forEach(planet => {
        // Hover tooltip
        planet.addEventListener('mouseenter', (e) => {
            tooltip.textContent = planet.dataset.name.toUpperCase();
            tooltip.classList.add('show');
        });
 
        planet.addEventListener('mousemove', (e) => {
            tooltip.style.left = (e.clientX + 16) + 'px';
            tooltip.style.top = (e.clientY - 10) + 'px';
        });
 
        planet.addEventListener('mouseleave', () => {
            tooltip.classList.remove('show');
        });
 
        // Click — open info panel
        planet.addEventListener('click', (e) => {
            e.stopPropagation();
            openPanel(planet);
        });
    });
 
    // Close on space click
    document.getElementById('space').addEventListener('click', () => {
        closePanel();
    });
}
 
function openPanel(planet) {
    const name = planet.dataset.name;
    const bgStyle = window.getComputedStyle(planet).background;
 
    infoName.textContent = name.toUpperCase();
    infoDistance.textContent = planet.dataset.distance;
    infoPeriod.textContent = planet.dataset.period;
    infoTemp.textContent = planet.dataset.temp;
    infoMoons.textContent = planet.dataset.moons;
    infoFact.textContent = '✦ ' + planet.dataset.fact;
 
    // Clone planet appearance into icon
    infoPlanetIcon.style.background = bgStyle;
    infoPlanetIcon.style.boxShadow = window.getComputedStyle(planet).boxShadow;
 
    infoPanel.classList.add('open');
 
    // Particle burst on click
    createParticleBurst(planet);
}
 
function closePanel() {
    infoPanel.classList.remove('open');
}
 
closeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    closePanel();
});
 
// ===== PARTICLE BURST =====
function createParticleBurst(planet) {
    const rect = planet.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const count = 14;
 
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        const angle = (i / count) * 360;
        const distance = 40 + Math.random() * 30;
        const rad = (angle * Math.PI) / 180;
        const tx = Math.cos(rad) * distance;
        const ty = Math.sin(rad) * distance;
 
        particle.style.cssText = `
            position: fixed;
            width: 3px; height: 3px;
            background: #00d4ff;
            border-radius: 50%;
            left: ${cx}px; top: ${cy}px;
            pointer-events: none;
            z-index: 9999;
            box-shadow: 0 0 6px #00d4ff;
            transition: all 0.6s cubic-bezier(0.16,1,0.3,1);
        `;
 
        document.body.appendChild(particle);
 
        requestAnimationFrame(() => {
            particle.style.transform = `translate(${tx}px, ${ty}px)`;
            particle.style.opacity = '0';
        });
 
        setTimeout(() => particle.remove(), 700);
    }
}
 
// ===== SPEED CONTROL =====
const speedSlider = document.getElementById('speedSlider');
const speedVal = document.getElementById('speedVal');
 
speedSlider.addEventListener('input', () => {
    const speed = parseFloat(speedSlider.value);
    speedVal.textContent = speed.toFixed(1) + 'x';

    const orbits = document.querySelectorAll('.orbit, .planet-wrap, .moon-orbit');
    orbits.forEach(el => {
        if (!el.dataset.baseDur) {
            el.dataset.baseDur = parseFloat(getComputedStyle(el).animationDuration);
        }
        const base = parseFloat(el.dataset.baseDur);
        el.style.animationDuration = (base / speed) + 's';
    });
});
 
// ===== PAUSE / RESUME =====
const pauseBtn = document.getElementById('pauseBtn');
let paused = false;
 
pauseBtn.addEventListener('click', () => {
    paused = !paused;
    const allAnimated = document.querySelectorAll('.orbit, .planet-wrap, .moon-orbit, .sun-core, .sun-glow, .sun-flare, .storm, .asteroid');
 
    allAnimated.forEach(el => {
        el.style.animationPlayState = paused ? 'paused' : 'running';
    });
 
    pauseBtn.textContent = paused ? '▶ RESUME' : '⏸ PAUSE';
    pauseBtn.style.borderColor = paused ? '#070707' : 'rgba(0,212,255,0.3)';
    pauseBtn.style.color = paused ? '#050505' : '#00d4ff';
});
 
// ===== SHOOTING STARS =====
function shootingStar() {
    const star = document.createElement('div');
    star.style.cssText = `
        position: fixed;
        height: 1px;
        background: linear-gradient(to right, rgba(255,255,255,0.8), transparent);
        border-radius: 2px;
        pointer-events: none;
        z-index: 1;
        top: ${Math.random() * 60}%;
        left: -200px;
        width: ${80 + Math.random() * 120}px;
        transform: rotate(${10 + Math.random() * 20}deg);
        opacity: 0;
        box-shadow: 0 0 4px white;
        animation: shoot 1.2s ease-out forwards;
    `;
 
    const style = document.createElement('style');
    style.textContent = `
        @keyframes shoot {
            0% { left: -200px; opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { left: 110vw; opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    document.body.appendChild(star);
    setTimeout(() => { star.remove(); style.remove(); }, 1400);
}
 
// Shoot randomly
setInterval(shootingStar, 4000 + Math.random() * 5000);
 
// ===== SUN CLICK =====
document.getElementById('sun').addEventListener('click', () => {
    const sun = document.getElementById('sun');
    sun.style.transform = 'translate(-50%, -50%) scale(1.3)';
    setTimeout(() => {
        sun.style.transform = 'translate(-50%, -50%) scale(1)';
    }, 400);
    sun.style.transition = 'transform 0.3s ease';
 
    // Big flare burst
    createSunBurst();
});
 
function createSunBurst() {
    const sun = document.getElementById('sun');
    const rect = sun.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
 
    for (let i = 0; i < 20; i++) {
        const p = document.createElement('div');
        const angle = (i / 20) * 360;
        const dist = 60 + Math.random() * 60;
        const rad = (angle * Math.PI) / 180;
        const tx = Math.cos(rad) * dist;
        const ty = Math.sin(rad) * dist;
        const size = 2 + Math.random() * 3;
 
        p.style.cssText = `
            position: fixed;
            width: ${size}px; height: ${size}px;
            background: #FDB813;
            border-radius: 50%;
            left: ${cx}px; top: ${cy}px;
            pointer-events: none;
            z-index: 9999;
            box-shadow: 0 0 8px #FDB813, 0 0 16px #ff6b00;
            transition: all 0.8s cubic-bezier(0.16,1,0.3,1);
        `;
        document.body.appendChild(p);
        requestAnimationFrame(() => {
            p.style.transform = `translate(${tx}px, ${ty}px)`;
            p.style.opacity = '0';
        });
        setTimeout(() => p.remove(), 900);
    }
}
 
// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', (e) => {
    if (e.key === ' ' || e.code === 'Space') {
        e.preventDefault();
        pauseBtn.click();
    }
    if (e.key === 'Escape') {
        closePanel();
    }
});
 
// ===== CONSOLE SIGNATURE =====
console.log('%c⬡ SOLARIS — Interactive Solar System', 'color: #00d4ff; font-family: monospace; font-size: 16px; font-weight: bold;');
console.log('%cBuilt with HTML • CSS • JavaScript', 'color: #5a7a8a; font-family: monospace; font-size: 12px;');
 

