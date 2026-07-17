/* ==========================================================================
   Lloyd Entrati - Core Application Script (Gothic Noir)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initTabs();
    initParticleBackground();
    initUtilityButtons();
});

/* ==========================================================================
   Tab Navigation
   ========================================================================== */
function initTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');

            // Deactivate all buttons & contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Activate current
            button.classList.add('active');
            const activeContent = document.getElementById(targetTab);
            if (activeContent) {
                activeContent.classList.add('active');
            }
        });
    });
}

/* ==========================================================================
   Ash / Dust Particles Background (Canvas)
   ========================================================================== */
function initParticleBackground() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationFrameId;

    // Resize canvas to match window
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle Class Definition (Ash rising/falling slow)
    class Particle {
        constructor() {
            this.reset();
            this.y = Math.random() * canvas.height;
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = canvas.height + Math.random() * 20;
            this.size = Math.random() * 2.0 + 0.4;
            this.speedY = -(Math.random() * 0.5 + 0.2); // Very slow upward float
            this.speedX = Math.sin(Math.random() * Math.PI) * 0.15;
            this.alpha = Math.random() * 0.35 + 0.05;
            this.decay = Math.random() * 0.002 + 0.0005;
            this.oscillation = Math.random() * 0.01;
        }

        update() {
            this.y += this.speedY;
            this.x += Math.sin(this.y * this.oscillation) * 0.3 + this.speedX;
            this.alpha -= this.decay;

            if (this.alpha <= 0 || this.y < -10) {
                this.reset();
            }
        }

        draw() {
            ctx.save();
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(241, 245, 249, ${this.alpha})`; // Silver-ash white
            
            // Faint glow for larger ash particles
            if (this.size > 1.5) {
                ctx.shadowBlur = 6;
                ctx.shadowColor = '#ffffff';
            }
            
            ctx.fill();
            ctx.restore();
        }
    }

    // Initialize Particle array
    const maxParticles = Math.min(80, Math.floor(window.innerWidth / 20));
    for (let i = 0; i < maxParticles; i++) {
        particles.push(new Particle());
    }

    // Animation Loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });

        animationFrameId = requestAnimationFrame(animate);
    }
    animate();
}

/* ==========================================================================
   Utility Actions: Copy Link & Print
   ========================================================================== */
function initUtilityButtons() {
    const btnShare = document.getElementById('btn-share');
    const btnPrint = document.getElementById('btn-print');

    // Share/Copy Link function
    if (btnShare) {
        btnShare.addEventListener('click', () => {
            const dummy = document.createElement('input');
            document.body.appendChild(dummy);
            dummy.value = window.location.href;
            dummy.select();
            document.execCommand('copy');
            document.body.removeChild(dummy);

            // Temporarily change button state to show success
            const originalHTML = btnShare.innerHTML;
            btnShare.innerHTML = '<i class="fa-solid fa-check"></i> Link Copiado!';
            btnShare.style.borderColor = '#ffffff';
            btnShare.style.color = '#ffffff';

            setTimeout(() => {
                btnShare.innerHTML = originalHTML;
                btnShare.style.borderColor = '';
                btnShare.style.color = '';
            }, 2000);
        });
    }

    // Print character sheet function
    if (btnPrint) {
        btnPrint.addEventListener('click', () => {
            window.print();
        });
    }
}
