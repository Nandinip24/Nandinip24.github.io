// ==========================================================================
// PORTFOLIO INTERACTIVE JAVASCRIPT LOGIC
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    initTypingEffect();
    initBackgroundCanvas();
    initHeaderScroll();
    initMobileNav();
    initScrollSpy();
    initStatsCounter();
});

/* --------------------------------------------------------------------------
   1. TYPING TEXT EFFECT IN HERO
   -------------------------------------------------------------------------- */
const phrases = [
    "Aspiring Software Developer & Full-Stack Engineer",
    "Full Stack Web Developer",
    "Android App Developer",
    "Systems & Backend Engineer"
];

function initTypingEffect() {
    const targetEl = document.getElementById('typing-text');
    if (!targetEl) return;

    let phraseIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let typeSpeed = 90;

    function typeLoop() {
        const currentPhrase = phrases[phraseIdx];

        if (isDeleting) {
            targetEl.textContent = currentPhrase.substring(0, charIdx - 1);
            charIdx--;
            typeSpeed = 40;
        } else {
            targetEl.textContent = currentPhrase.substring(0, charIdx + 1);
            charIdx++;
            typeSpeed = 90;
        }

        if (!isDeleting && charIdx === currentPhrase.length) {
            typeSpeed = 2200; // Pause at end
            isDeleting = true;
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            phraseIdx = (phraseIdx + 1) % phrases.length;
            typeSpeed = 400; // Pause before new word
        }

        setTimeout(typeLoop, typeSpeed);
    }

    typeLoop();
}

/* --------------------------------------------------------------------------
   2. CANVAS PARTICLE BACKGROUND (Interactive Cosmic Grid)
   -------------------------------------------------------------------------- */
function initBackgroundCanvas() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const numParticles = 65;
    const particles = [];

    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.radius = Math.random() * 1.8 + 0.5;
            this.vx = (Math.random() - 0.5) * 0.4;
            this.vy = (Math.random() - 0.5) * 0.4;
            this.alpha = Math.random() * 0.5 + 0.2;
            this.color = Math.random() > 0.5 ? '#00F2FE' : '#9D4EDD';
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;
        }

        draw() {
            ctx.save();
            ctx.globalAlpha = this.alpha;
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }

    for (let i = 0; i < numParticles; i++) {
        particles.push(new Particle());
    }

    function animateCanvas() {
        ctx.clearRect(0, 0, width, height);

        // Draw ambient connecting lines between close particles
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();

            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 110) {
                    ctx.save();
                    ctx.globalAlpha = (1 - dist / 110) * 0.12;
                    ctx.strokeStyle = '#00F2FE';
                    ctx.lineWidth = 0.6;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                    ctx.restore();
                }
            }
        }

        requestAnimationFrame(animateCanvas);
    }

    animateCanvas();
}

/* --------------------------------------------------------------------------
   3. HEADER SCROLL & GLASS EFFECT
   -------------------------------------------------------------------------- */
function initHeaderScroll() {
    const header = document.getElementById('header');
    if (!header) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

/* --------------------------------------------------------------------------
   4. MOBILE NAVIGATION MENU
   -------------------------------------------------------------------------- */
function initMobileNav() {
    const toggleBtn = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!toggleBtn || !navMenu) return;

    toggleBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = toggleBtn.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.className = 'fa-solid fa-xmark';
        } else {
            icon.className = 'fa-solid fa-bars';
        }
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const icon = toggleBtn.querySelector('i');
            if (icon) icon.className = 'fa-solid fa-bars';
        });
    });
}

/* --------------------------------------------------------------------------
   5. SCROLL SPY ACTIVE NAV HIGHLIGHTING
   -------------------------------------------------------------------------- */
function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let currentSectionId = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });
}

/* --------------------------------------------------------------------------
   6. STATS COUNTER ANIMATION
   -------------------------------------------------------------------------- */
function initStatsCounter() {
    const statNumbers = document.querySelectorAll('.stat-number');
    let animated = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                statNumbers.forEach(el => {
                    const targetStr = el.getAttribute('data-target');
                    const isFloat = targetStr.includes('.');
                    const targetVal = parseFloat(targetStr);
                    let currentVal = 0;
                    const duration = 1500; // ms
                    const steps = 40;
                    const stepTime = duration / steps;
                    const increment = targetVal / steps;

                    const timer = setInterval(() => {
                        currentVal += increment;
                        if (currentVal >= targetVal) {
                            currentVal = targetVal;
                            clearInterval(timer);
                        }
                        el.textContent = isFloat ? currentVal.toFixed(2) : Math.floor(currentVal) + (targetStr.includes('+') ? '+' : '');
                    }, stepTime);
                });
            }
        });
    }, { threshold: 0.5 });

    const statsSection = document.querySelector('.stats-counter-grid');
    if (statsSection) observer.observe(statsSection);
}

/* --------------------------------------------------------------------------
   7. MODAL SYSTEM FOR ARCHITECTURE & PROJECT DETAILS
   -------------------------------------------------------------------------- */
function openArchModal() {
    const modal = document.getElementById('project-modal');
    const modalBody = document.getElementById('modal-body');
    if (!modal || !modalBody) return;

    modalBody.innerHTML = `
        <div style="padding: 1rem 0.5rem;">
            <div class="badge badge-teal" style="margin-bottom: 0.8rem;">SYSTEM ARCHITECTURE</div>
            <h2 style="font-size: 1.6rem; font-weight: 800; margin-bottom: 0.5rem; color: #fff;">
                Multi-Modal Binary Analysis Architecture
            </h2>
            <p style="color: #94A3B8; font-size: 0.95rem; margin-bottom: 1.2rem;">
                Combining Opcode Sequences, Control Flow Graphs (CFGs), and System Call Traces for Zero-Day Malware Detection.
            </p>

            <div class="arch-img-wrapper">
                <img src="assets/malware_architecture.png" alt="Multi-Modal Malware Detection Architecture" style="width: 100%; border-radius: 12px; display: block;">
            </div>

            <div style="margin-top: 1.5rem; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
                <div style="background: rgba(255,255,255,0.03); padding: 1rem; border-radius: 12px; border: 1px solid rgba(255,255,255,0.08);">
                    <h4 style="color: #00F2FE; font-size: 0.9rem; margin-bottom: 0.3rem;">1. Input &amp; Extraction</h4>
                    <p style="color: #94A3B8; font-size: 0.82rem;">Disassembly via IDA Pro/Radare2 for Opcode Extraction &amp; System Call Traces normalization.</p>
                </div>
                <div style="background: rgba(255,255,255,0.03); padding: 1rem; border-radius: 12px; border: 1px solid rgba(255,255,255,0.08);">
                    <h4 style="color: #00F2FE; font-size: 0.9rem; margin-bottom: 0.3rem;">2. Feature Embeddings</h4>
                    <p style="color: #94A3B8; font-size: 0.82rem;">N-grams for Opcodes, Sequence Embeddings for System Calls, &amp; Graph Embeddings for CFG.</p>
                </div>
                <div style="background: rgba(255,255,255,0.03); padding: 1rem; border-radius: 12px; border: 1px solid rgba(255,255,255,0.08);">
                    <h4 style="color: #00F2FE; font-size: 0.9rem; margin-bottom: 0.3rem;">3. Multi-Modal Fusion</h4>
                    <p style="color: #94A3B8; font-size: 0.82rem;">Attention-based Feature Fusion &amp; Ensemble Classifier producing final Malicious/Benign verdict.</p>
                </div>
            </div>
        </div>
    `;

    modal.classList.add('active');
}

function openProjectModal(type) {
    const modal = document.getElementById('project-modal');
    const modalBody = document.getElementById('modal-body');
    if (!modal || !modalBody) return;

    if (type === 'opensearch') {
        modalBody.innerHTML = `
            <div style="padding: 1rem 0.5rem;">
                <div class="badge badge-teal" style="margin-bottom: 0.8rem;">FULL STACK WEB PROJECT</div>
                <h2 style="font-size: 1.6rem; font-weight: 800; margin-bottom: 0.5rem; color: #fff;">
                    OpenSearch Research Workspace
                </h2>
                <p style="color: #94A3B8; font-size: 0.95rem; margin-bottom: 1.2rem;">
                    Role: Full Stack Developer | July 2026 | Tech: React, Tailwind CSS, Node.js, Express.js, PostgreSQL, REST APIs
                </p>

                <div style="background: rgba(255,255,255,0.03); padding: 1.5rem; border-radius: 12px; border: 1px solid rgba(255,255,255,0.08); margin-bottom: 1rem;">
                    <h4 style="color: #00F2FE; margin-bottom: 0.5rem;">Key Capabilities &amp; Architecture:</h4>
                    <ul style="color: #CBD5E1; font-size: 0.9rem; line-height: 1.8; padding-left: 1.2rem; margin-bottom: 1.2rem;">
                        <li><strong>Centralized Research Workspace:</strong> Enables users to organize papers, manage citations, and maintain structured research notes in one unified interface.</li>
                        <li><strong>Automated Literature Synthesis:</strong> Integrates backend APIs to summarize dense documents and generate structured literature reviews.</li>
                        <li><strong>Full-Stack Persistence:</strong> Built with React and Tailwind CSS on the frontend, backed by Node.js, Express.js, and PostgreSQL.</li>
                    </ul>
                    <a href="https://github.com/Nandinip24" target="_blank" rel="noopener" class="btn btn-primary btn-sm" style="display: inline-flex;">
                        <i class="fa-brands fa-github"></i>
                        <span>View on GitHub</span>
                    </a>
                </div>
            </div>
        `;
    } else if (type === 'tourist') {
        modalBody.innerHTML = `
            <div style="padding: 1rem 0.5rem;">
                <div class="badge badge-teal" style="margin-bottom: 0.8rem;">ANDROID APP PROJECT</div>
                <h2 style="font-size: 1.6rem; font-weight: 800; margin-bottom: 0.5rem; color: #fff;">
                    Tourist Guide Mobile Application
                </h2>
                <p style="color: #94A3B8; font-size: 0.95rem; margin-bottom: 1.2rem;">
                    Role: Android App Developer | Nov 2025 | Tech: Java/Kotlin, Android Studio, Firebase, Google Maps API
                </p>

                <div style="background: rgba(255,255,255,0.03); padding: 1.5rem; border-radius: 12px; border: 1px solid rgba(255,255,255,0.08); margin-bottom: 1rem;">
                    <h4 style="color: #00F2FE; margin-bottom: 0.5rem;">Key Capabilities &amp; Architecture:</h4>
                    <ul style="color: #CBD5E1; font-size: 0.9rem; line-height: 1.8; padding-left: 1.2rem; margin-bottom: 1.2rem;">
                        <li><strong>Turn-by-turn Location Navigation:</strong> Leverages Google Maps API with custom map overlays, place search, and route optimization.</li>
                        <li><strong>Firebase Cloud Database:</strong> Real-time storage for user ratings, reviews, saved attractions, and travel itineraries.</li>
                        <li><strong>Intuitive UI/UX Layout:</strong> Designed responsive XML component layouts for seamless mobile user interaction across varying screen sizes.</li>
                    </ul>
                    <a href="projects/tourist_guide/index.html" target="_blank" class="btn btn-primary btn-sm" style="display: inline-flex;">
                        <i class="fa-solid fa-rocket"></i>
                        <span>Launch Live App Demo</span>
                    </a>
                </div>
            </div>
        `;
    } else if (type === 'netflix') {
        modalBody.innerHTML = `
            <div style="padding: 1rem 0.5rem;">
                <div class="badge badge-purple" style="margin-bottom: 0.8rem;">BUSINESS INTELLIGENCE PROJECT</div>
                <h2 style="font-size: 1.6rem; font-weight: 800; margin-bottom: 0.5rem; color: #fff;">
                    Netflix Movie Insights Dashboard
                </h2>
                <p style="color: #94A3B8; font-size: 0.95rem; margin-bottom: 1.2rem;">
                    Role: Business Intelligence Developer | June 2025 | Tech: Power BI, Microsoft Excel, DAX, Power Query
                </p>

                <div class="arch-img-wrapper" style="margin-bottom: 1.2rem;">
                    <img src="assets/netflix_dashboard.jpeg" alt="Netflix Power BI Dashboard Screenshot" style="width: 100%; border-radius: 12px; display: block;">
                </div>

                <div style="background: rgba(255,255,255,0.03); padding: 1.5rem; border-radius: 12px; border: 1px solid rgba(255,255,255,0.08); margin-bottom: 1rem;">
                    <h4 style="color: #9D4EDD; margin-bottom: 0.5rem;">Reporting &amp; Visualization Features:</h4>
                    <ul style="color: #CBD5E1; font-size: 0.9rem; line-height: 1.8; padding-left: 1.2rem; margin-bottom: 1.2rem;">
                        <li><strong>Content Distribution Overview:</strong> Visual breakdown of Movies vs TV Shows, genre distributions, rating shares, and annual release velocity.</li>
                        <li><strong>ETL &amp; Modeling:</strong> Handled raw Netflix catalog records using Power Query for ETL, transformation, and DAX measures.</li>
                        <li><strong>Interactive Slicers:</strong> Dynamic user filtering by production country, decade, ratings, and genre tags.</li>
                    </ul>
                    <a href="projects/netflix_dashboard/index.html" target="_blank" class="btn btn-primary btn-sm" style="display: inline-flex; background: linear-gradient(135deg, #9D4EDD 0%, #7B2CBF 100%); border-color: #9D4EDD;">
                        <i class="fa-solid fa-rocket"></i>
                        <span>Launch Live Dashboard</span>
                    </a>
                </div>
            </div>
        `;
    }

    modal.classList.add('active');
}

function closeModal() {
    const modal = document.getElementById('project-modal');
    if (modal) modal.classList.remove('active');
}

/* --------------------------------------------------------------------------
   8. FORM SUBMISSION & TOAST NOTIFICATION
   -------------------------------------------------------------------------- */
function handleFormSubmit(e) {
    e.preventDefault();
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-message');

    if (toast && toastMsg) {
        toastMsg.textContent = "Thank you! Your message has been sent successfully.";
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 4000);
    }

    e.target.reset();
}
