// --- LOGIC RASI BINTANG INTERNAL MENU ---
function initConstellation(canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    
    // Set ukuran canvas sesuai kotak menu, bukan layar
    function resize() {
        canvas.width = canvas.parentElement.offsetWidth;
        canvas.height = canvas.parentElement.offsetHeight;
    }
    resize();

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.4;
            this.vy = (Math.random() - 0.5) * 0.4;
            this.radius = 1.2;
        }
        draw() {
            ctx.fillStyle = '#00d2ff';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fill();
        }
        update() {
            this.x += this.vx;
            this.y += this.vy;
            if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach((p, index) => {
            p.update();
            p.draw();
            // Garis Bersambung
            for (let j = index + 1; j < particles.length; j++) {
                const dx = p.x - particles[j].x;
                const dy = p.y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 70) { // Jarak garis lebih pendek buat kotak kecil
                    ctx.strokeStyle = `rgba(0, 210, 255, ${0.8 - dist / 70})`;
                    ctx.lineWidth = 0.4;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        });
        requestAnimationFrame(animate);
    }

    // Bintang lebih dikit biar gak padat di kotak kecil
    for (let i = 0; i < 40; i++) particles.push(new Particle());
    animate();
}

// Jalankan rasi bintang di kedua kotak (Login & Dashboard)
document.querySelectorAll('.constellation-canvas').forEach(canvas => {
    initConstellation(canvas);
});

// --- LOGIC AUTH & DASHBOARD ---
let currentBug = "";
const ADMIN_USER = "modderal";
const ADMIN_PASS = "alpro2026";

function checkLogin() {
    if(document.getElementById('username').value === ADMIN_USER && 
       document.getElementById('password').value === ADMIN_PASS) {
        document.getElementById('login-screen').style.display = 'none';
        document.getElementById('main-dashboard').style.display = 'block';
        // Resize ulang canvas pas dashboard muncul biar gak error ukurannya
        const dashCanvas = document.querySelector('#main-dashboard .constellation-canvas');
        dashCanvas.width = dashCanvas.parentElement.offsetWidth;
        dashCanvas.height = dashCanvas.parentElement.offsetHeight;
    } else { alert("AKSES DITOLAK!"); }
}

function selectBug(el, name) {
    currentBug = name;
    document.querySelectorAll('.btn-mini').forEach(b => b.classList.remove('active'));
    el.classList.add('active');
}

function executeBug() {
    const s = document.getElementById('senderNum').value;
    const t = document.getElementById('target').value;
    if(!s || !t || !currentBug) return alert("DATA KURANG!");
    document.getElementById('terminal-content').innerHTML = `> Injecting to +${t}...`;
    setTimeout(() => { alert("BUG SENT!"); }, 1500);
}

function logout() { location.reload(); }
