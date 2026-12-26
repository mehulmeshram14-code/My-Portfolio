// ==========================================
// CENTRAL PORTFOLIO DATA CONFIGURATION
// Edit this object to update the website content
// ==========================================
const portfolioData = {
    name: "Mehul Meshram",
    role: "Student Developer",
    tagline: "Building ideas into meaningful digital experiences.",
    intro: "I’m a technology-driven student and aspiring software developer passionate about transforming ideas into practical digital solutions. I enjoy building projects, exploring modern technologies, and continuously strengthening my skills through hands-on learning. With a problem-solving mindset and a strong desire to grow, I’m eager to gain real-world experience, collaborate with others, and contribute to meaningful technology-driven projects.",
    email: "mehulmeshram14@gmail.com",
    github: "https://github.com/Mehulmesh-007",
    linkedin: "https://www.linkedin.com/in/mehul-meshram-aa6592336/",
     resume: "assets/Mehul-Meshram-Resume.pdf",

    stats: {
        projects: "3", // [PROJECT COUNT]
        technologies: "15", // [TECHNOLOGY COUNT]
        certifications: "0",
        events: "5" // [EVENT COUNT]
    },

    aboutFeatures: [
        { num: "01", title: "CURIOUS", desc: "Always exploring new technologies, ideas and concepts." },
        { num: "02", title: "BUILDER", desc: "Learning through practical projects and experimentation." },
        { num: "03", title: "PROBLEM SOLVER", desc: "Interested in converting real-world problems into useful digital solutions." },
        { num: "04", title: "GROWTH MINDED", desc: "Continuously improving technical and professional skills." }
    ],

    journey: [
        { title: "College Life", desc: "Building a foundation in computer science and technology while developing practical skills." },
        { title: "Web Development", desc: "Learning HTML, CSS and JavaScript and building responsive websites." },
        { title: "Full-Stack Exploration", desc: "Exploring MongoDB, Express.js, React and Node.js through MERN stack learning. <br><span class='highlight-label'>Learning / Exposure</span>" },
        { title: "AI / ML", desc: "Exploring concepts related to: Artificial Intelligence, Machine Learning, Generative AI, Foundation Models, RAG, and AI Agents." },
        { title: "Technical Activities", desc: "Participating in technical events, competitions, coding activities and project-based initiatives." },
        { title: "Social Impact", desc: "Exploring technology solutions for real-world community problems through projects such as First Meal Foundation and a village water-supply solution concept." }
    ],

    skills: [
        { category: "FRONTEND", items: ["HTML5", "CSS3", "JavaScript", "Responsive Web Design"] },
        { category: "DEVELOPMENT", items: ["Git", "GitHub", "VS Code", "JavaScript"] },
        { category: "MERN STACK — Learning / Familiarity", items: ["MongoDB", "Express.js", "React", "Node.js"] },
        { category: "AI / ML", items: ["AI Fundamentals", "Machine Learning Fundamentals", "Generative AI", "Foundation Models", "RAG Concepts", "AI Agents"] },
        { category: "DESIGN / PRODUCTIVITY", items: ["Canva", "Microsoft Office", "UI/UX fundamentals"] }
    ],

    currentlyExploring: [
         "React", "Node.js", "AI / ML", "Generative AI", "RAG", "Software Development Practices"
    ],

    projects: [
        {
            id: 1,
            title: "Deep Roots Foundation",
            category: "SOCIAL IMPACT • WEB DEVELOPMENT",
            description: "A social-impact initiative focused on hunger relief, education, livelihood generation and upliftment of underserved communities, with a primary focus on Maharashtra.",
            technologies: ["HTML", "CSS", "JavaScript","json-serverless","PostreSQL","Supabase","Python","pyTorch","LangChain","OpenAI API"],
            image: "Asset/DEEP ROOTS FOUNDATION FINAL LOGO-01.png",
            github: "#",
            live: "#",
            details: {
                problem: "Underserved communities face significant challenges regarding hunger, access to basic education, and sustainable livelihood generation.",
                solution: "Developed a digital platform to raise awareness, organize meal distributions, and facilitate community upliftment initiatives.",
                contribution: "Designed and built the website, implemented the user interface, and ensured a responsive, accessible experience.",
                challenges: "Creating a design that effectively communicates the emotional and social impact without being overwhelming, and ensuring performance on low-end devices.",
                learning: "Gained insights into user-centered design for social causes, and improved skills in responsive web design using HTML/CSS/JS."
            }
        },
        {
            id: 2,
            title: "Village Water Supply Solution",
            category: "PROBLEM SOLVING • SOCIAL IMPACT",
            description: "A digital solution concept designed to help people in smaller villages manage water tanker reservations and report water-supply issues.",
            technologies: ["HTML", "CSS", "JavaScript"],
            image: "Asset/water-crisis-bg.jpg",
            github: "#",
            live: "#",
            details: {
                problem: "Smaller villages often struggle with organizing water tanker deliveries and have no streamlined way to report supply disruptions.",
                solution: "Designed a digital service concept to allow villagers to reserve tankers and log issues directly from mobile devices.",
                contribution: "Conceptualized the solution, designed the user flow, and built the frontend prototype.",
                challenges: "Designing an interface simple enough for non-technical users in rural areas.",
                learning: "Learned about the importance of real-world problem identification and adapting digital service design to specific user constraints."
            }
        },
        {
            id: 3,
            title: "Personal Portfolio",
            category: "WEB DEVELOPMENT",
            description: "A personal portfolio website designed to showcase my technical skills, learning journey, projects and professional identity.",
            technologies: ["HTML", "CSS", "JavaScript"],
            image: "Asset/images.jpeg",
            github: "#",
            live: "#",
            details: {
                problem: "Needed a professional, centralized platform to showcase my skills, projects, and learning journey to potential collaborators and recruiters.",
                solution: "Built a fully responsive, custom-designed portfolio website from scratch without using heavy frameworks.",
                contribution: "Sole developer and designer for the entire project.",
                challenges: "Implementing a clean dark/light mode toggle and smooth scroll animations without relying on external libraries.",
                learning: "Deepened my understanding of vanilla JavaScript, modern CSS architecture (variables, grid), and web performance optimization."
            }
        },
        {
            id: 4,
            title: "Project Hailmery",
            category: "CATEGORY",
            description: "A innovative project aimed at addressing specific challenges in the tech industry.",
            technologies: ["HTML", "CSS", "JavaScript"],
            image: "Asset/hailmery-bg.jpg",
            github: "https://mehulmesh-007.github.io/Project-hail-mary/",
            live: "https://mehulmesh-007.github.io/Project-hail-mary/",
            details: {
                problem: "Identified a gap in the market for a solution addressing [specific problem].",
                solution: "Developed a prototype to demonstrate the feasibility of the proposed solution.",
                contribution: "Led the design and implementation of the core features.",
                challenges: "Overcoming technical hurdles and ensuring user-friendly design.",
                learning: "Gained insights into [relevant skills or knowledge]."
            }
        }
    ],

    experience: [
        { title: "Student Developer", desc: "Building personal and academic projects while strengthening development skills." },
        { title: "Technical Activities", desc: "Participating in technical events, competitions, coding activities and project initiatives." },
        { title: "Social Impact Projects", desc: "Working on technology concepts focused on real-world community challenges." },
        { title: "Continuous Learning", desc: "Developing knowledge across web development, MERN stack concepts and AI/ML." }
    ],

    education: [
        {
            degree: "Higher Secondary Certificate (HSC)",
            college: "Shri Shivaji Science, Amravati",
            university: "Vocational Study: Computer Science",
            location: "[Amravati]",
            duration: "53.00%"
        },

        {
            degree: "B.Tech Computer Science and Engineering",
            college: "Nagpur Institute of Technology",
            university: "Rashtrasant Tukadoji Maharaj Nagpur University",
            location: "Nagpur",
            duration: "2025-2029"
        }
    ],

    certifications: [],

    achievements: [
        "Technical competitions", "Coding competitions", "Project exhibitions", "Ideathons", "Certifications", "College activities", "Technical events"
    ],

    whyMe: [
        { title: "Curiosity", desc: "I enjoy understanding how technology works." },
        { title: "Builder Mindset", desc: "I learn best by turning ideas into projects." },
        { title: "Problem Solving", desc: "I enjoy thinking about practical solutions to real-world problems." },
        { title: "Adaptability", desc: "I am comfortable learning new tools and technologies." },
        { title: "Growth Mindset", desc: "I continuously seek feedback and opportunities to improve." }
    ]
};

// ==========================================
// DOM CONTENT LOADED - INITIALIZE APPLICATION
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initMobileMenu();
    populateData();
    initScrollAnimations();
    initProjectModals();
    initContactForm();
    initTypingEffect();
    initActiveNav();
    initCountUp();
    initParticleField();
    initCinematicExperience();
});

// --- Theme Toggle Logic ---
function initThemeToggle() {
    const themeToggleBtn = document.getElementById('theme-toggle');

    // Light mode matches the editorial reference; remember an explicit theme choice.
    const currentTheme = localStorage.getItem("theme");
    if (currentTheme !== "dark") {
        document.body.classList.add("light-mode");
    }

    // Toggle event
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", () => {
            document.body.classList.toggle("light-mode");
            const theme = document.body.classList.contains("light-mode") ? "light" : "dark";
            localStorage.setItem("theme", theme);
        });
    }
}

// --- Mobile Menu Logic ---
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links a');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        // Close menu when clicking a link
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }
}

// --- Active Navigation State ---
function initActiveNav() {
    const sections = document.querySelectorAll("section[id]");
    const navLi = document.querySelectorAll(".nav-links a");

    window.addEventListener("scroll", () => {
        let current = "";
        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= sectionTop - 150) {
                current = section.getAttribute("id");
            }
        });

        navLi.forEach((a) => {
            a.classList.remove("active");
            if (a.getAttribute("href") === `#${current}`) {
                a.classList.add("active");
            }
        });

        // Sticky Nav styling
        const header = document.querySelector('header');
        if (header) {
            header.classList.toggle('scrolled', window.scrollY > 50);
        }
    });
}

// --- Scroll Animations ---
function initScrollAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in');

    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach((el, index) => {
        el.style.setProperty('--reveal-delay', `${Math.min(index % 5, 4) * 70}ms`);
        scrollObserver.observe(el);
    });
}

// --- Chakra Particle Field ---
function initParticleField() {
    const particleField = document.getElementById('particle-field');
    if (!particleField || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    for (let index = 0; index < 28; index += 1) {
        const particle = document.createElement('span');
        particle.className = 'chakra-particle';
        particle.style.setProperty('--particle-x', `${Math.random() * 100}%`);
        particle.style.setProperty('--particle-y', `${Math.random() * 100}%`);
        particle.style.setProperty('--particle-size', `${2 + Math.random() * 4}px`);
        particle.style.setProperty('--particle-delay', `${Math.random() * -8}s`);
        particle.style.setProperty('--particle-duration', `${5 + Math.random() * 7}s`);
        particleField.appendChild(particle);
    }
}

// --- Cinematic Interaction Layer ---
function initCinematicExperience() {
    const introScreen = document.querySelector('.intro-screen');
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorRing = document.querySelector('.cursor-ring');
    const interactiveElements = document.querySelectorAll('a, button, input, textarea, .tag, .project-card');

    window.setTimeout(() => introScreen?.classList.add('intro-complete'), 1500);

    if (window.matchMedia('(pointer: fine)').matches && cursorDot && cursorRing) {
        window.addEventListener('pointermove', event => {
            cursorDot.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
            cursorRing.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
        });
        interactiveElements.forEach(element => {
            element.addEventListener('pointerenter', () => document.body.classList.add('cursor-hover'));
            element.addEventListener('pointerleave', () => document.body.classList.remove('cursor-hover'));
        });
    }

    document.addEventListener('click', event => {
        const target = event.target.closest('a, button, .tag, .project-card');
        if (!target) return;
        const burst = document.createElement('span');
        burst.className = 'chakra-burst';
        burst.style.left = `${event.clientX}px`;
        burst.style.top = `${event.clientY}px`;
        document.body.appendChild(burst);
        window.setTimeout(() => burst.remove(), 600);
    });

    const updateScrollFlow = () => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
        document.documentElement.style.setProperty('--scroll-progress', `${progress * 100}%`);
    };
    window.addEventListener('scroll', updateScrollFlow, { passive: true });
    updateScrollFlow();
}

// --- Typing Effect (Hero) ---
function initTypingEffect() {
    const typingElement = document.getElementById('typing-text');
    if (!typingElement) return;

    // Simulated Code Block
    const codeLines = [
        'const mehul = {',
        '    role: "Student Developer",',
        '    interests: [',
        '        "Web Development",',
        '        "AI / ML",',
        '        "Problem Solving"',
        '    ],',
        '    learning: true,',
        '    building: true,',
        '    mindset: "Keep Learning"',
        '};'
    ];

    let html = '<div class="code-block">';
    codeLines.forEach((line, index) => {
        html += `<div class="code-line" style="animation-delay: ${index * 0.1}s">${line}</div>`;
    });
    html += '</div>';
    typingElement.innerHTML = html;
}

// --- Project Modals ---
function initProjectModals() {
    const modal = document.getElementById('project-modal');
    const closeBtn = document.querySelector('.close-modal');
    const modalBody = document.getElementById('modal-body');

    if (!modal || !closeBtn || !modalBody) return;

    // Attach to dynamically created buttons
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('view-details-btn')) {
            const projectId = e.target.getAttribute('data-id');
            const project = portfolioData.projects.find(p => p.id == projectId);

            if (project) {
                renderModalContent(project, modalBody);
                modal.classList.add('active');
                document.body.style.overflow = 'hidden'; // Prevent background scroll
            }
        }
    });

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

function renderModalContent(project, container) {
    container.innerHTML = `
        <h2 class="modal-title">${project.title}</h2>
        <div class="modal-section">
            <h3>Problem</h3>
            <p>${project.details.problem}</p>
        </div>
        <div class="modal-section">
            <h3>Solution</h3>
            <p>${project.details.solution}</p>
        </div>
        <div class="modal-section">
            <h3>My Contribution</h3>
            <p>${project.details.contribution}</p>
        </div>
        <div class="modal-section">
            <h3>Technology</h3>
            <div class="tech-tags">
                ${project.technologies.map(t => `<span class="tag small">${t}</span>`).join('')}
            </div>
        </div>
        <div class="modal-section">
            <h3>Challenges</h3>
            <p>${project.details.challenges}</p>
        </div>
        <div class="modal-section">
            <h3>What I Learned</h3>
            <p>${project.details.learning}</p>
        </div>
        <div class="modal-links">
            <a href="${project.github}" target="_blank" class="btn text">GitHub →</a>
            <a href="${project.live}" target="_blank" class="btn primary">Live Demo</a>
        </div>
    `;
}

// --- Count Up Animation ---
function initCountUp() {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200; // Lower is faster

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = +counter.getAttribute('data-target');

                // Only animate if it's a valid number
                if (isNaN(target)) {
                    counter.innerText = counter.getAttribute('data-target');
                    return;
                }

                const updateCount = () => {
                    const count = +counter.innerText;
                    const inc = target / speed;

                    if (count < target) {
                        counter.innerText = Math.ceil(count + inc);
                        setTimeout(updateCount, 15);
                    } else {
                        counter.innerText = target + "+";
                    }
                };

                updateCount();
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

// --- Contact Form ---
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Basic validation
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        if (!name || !email || !message) {
            alert("Please fill in all required fields.");
            return;
        }

        // Simulate form submission since there is no backend
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerText;
        submitBtn.innerText = "Sending...";
        submitBtn.disabled = true;

        setTimeout(() => {
            alert("Thank you for your message! (Note: This is a frontend-only portfolio, so no email was actually sent. Please use the direct email link instead.)");
            form.reset();
            submitBtn.innerText = originalText;
            submitBtn.disabled = false;
        }, 1500);
    });
}

// --- Populate Dynamic Data ---
function populateData() {
    // Basic Info
    document.querySelectorAll('[data-bind="name"]').forEach(el => el.innerText = portfolioData.name);
    document.querySelectorAll('[data-bind="role"]').forEach(el => el.innerText = portfolioData.role);
    document.querySelectorAll('[data-bind="tagline"]').forEach(el => el.innerText = portfolioData.tagline);
    document.querySelectorAll('[data-bind="intro"]').forEach(el => el.innerText = portfolioData.intro);

    // Links
    document.querySelectorAll('[data-bind="resume"]').forEach(el => el.href = portfolioData.resume);
    document.querySelectorAll('[data-bind="email"]').forEach(el => el.href = `mailto:${portfolioData.email}`);
    document.querySelectorAll('[data-bind="github"]').forEach(el => el.href = portfolioData.github);
    document.querySelectorAll('[data-bind="linkedin"]').forEach(el => el.href = portfolioData.linkedin);

    // Stats
    const statsContainer = document.getElementById('stats-container');
    if (statsContainer) {
        statsContainer.innerHTML = `
            <div class="stat-item fade-in">
                <h3 class="stat-number" data-target="${portfolioData.stats.projects}">0</h3>
                <p>Projects Built</p>
            </div>
            <div class="stat-item fade-in">
                <h3 class="stat-number" data-target="${portfolioData.stats.technologies}">0</h3>
                <p>Technologies</p>
            </div>
            <div class="stat-item fade-in">
                <h3 class="stat-number" data-target="${portfolioData.stats.certifications}">0</h3>
                <p>Certifications</p>
            </div>
            <div class="stat-item fade-in">
                <h3 class="stat-number" data-target="${portfolioData.stats.events}">0</h3>
                <p>Technical Activities</p>
            </div>
        `;
    }

    // About Features
    const aboutContainer = document.getElementById('about-features');
    if (aboutContainer) {
        aboutContainer.innerHTML = portfolioData.aboutFeatures.map(feat => `
            <div class="feature-card fade-in">
                <span class="feature-num">${feat.num}</span>
                <h3>${feat.title}</h3>
                <p>${feat.desc}</p>
            </div>
        `).join('');
    }

    // Journey
    const journeyContainer = document.getElementById('journey-timeline');
    if (journeyContainer) {
        journeyContainer.innerHTML = portfolioData.journey.map(item => `
            <div class="timeline-item fade-in">
                <div class="timeline-dot"></div>
                <div class="timeline-content">
                    <h3>${item.title}</h3>
                    <p>${item.desc}</p>
                </div>
            </div>
        `).join('');
    }

    // Skills
    const skillsContainer = document.getElementById('skills-container');
    if (skillsContainer) {
        skillsContainer.innerHTML = portfolioData.skills.map(skillGroup => `
            <div class="skill-group fade-in">
                <h3>${skillGroup.category}</h3>
                <div class="skill-tags">
                    ${skillGroup.items.map(item => `<span class="tag">${item}</span>`).join('')}
                </div>
            </div>
        `).join('');
    }

    // Currently Exploring
    const exploringContainer = document.getElementById('exploring-container');
    if (exploringContainer) {
        exploringContainer.innerHTML = portfolioData.currentlyExploring.map(item => `
            <div class="explore-card fade-in">${item}</div>
        `).join('');
    }

    // Projects
    const projectsContainer = document.getElementById('projects-container');
    if (projectsContainer) {
        projectsContainer.innerHTML = portfolioData.projects.map((proj, index) => `
            <div class="project-card fade-in">
                <div class="project-image">
                    <img src="${proj.image}" alt="${proj.title}" loading="lazy" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=\\'http://www.w3.org/2000/svg\\' width=\\'400\\' height=\\'250\\' viewBox=\\'0 0 400 250\\'><rect width=\\'400\\' height=\\'250\\' fill=\\'%231a1a24\\'/><text x=\\'50%\\' y=\\'50%\\' dominant-baseline=\\'middle\\' text-anchor=\\'middle\\' font-family=\\'sans-serif\\' font-size=\\'16\\' fill=\\'%23555\\'>Project Visual</text></svg>'">
                </div>
                <div class="project-content">
                    <div class="project-meta">
                        <span class="project-number">0${index + 1}</span>
                        <span class="project-category">${proj.category}</span>
                    </div>
                    <h3>${proj.title}</h3>
                    <p>${proj.description}</p>
                    <div class="tech-tags">
                        ${proj.technologies.map(t => `<span class="tag small">${t}</span>`).join('')}
                    </div>
                    <div class="project-actions">
                            <button class="btn primary view-details-btn" data-id="${proj.id}">View Mission</button>
                        <a href="${proj.github}" target="_blank" class="icon-link" aria-label="GitHub"><svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg></a>
                        <a href="${proj.live}" target="_blank" class="icon-link" aria-label="Live Demo"><svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg></a>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Experience
    const expContainer = document.getElementById('experience-container');
    if (expContainer) {
        expContainer.innerHTML = portfolioData.experience.map(exp => `
            <div class="exp-card fade-in">
                <h3>${exp.title}</h3>
                <p>${exp.desc}</p>
            </div>
        `).join('');
    }

    // Education
    const eduContainer = document.getElementById('education-container');
    if (eduContainer) {
        eduContainer.innerHTML = portfolioData.education.map(education => `
            <div class="edu-card fade-in">
                <h3>${education.degree}</h3>
                <p class="college">${education.college}</p>
                <p class="university">${education.university}</p>
                <div class="edu-meta">
                    <span>${education.location}</span>
                    <span>${education.duration}</span>
                </div>
            </div>
        `).join('');
    }

    // Certifications
    const certContainer = document.getElementById('certifications-container');
    if (certContainer) {
        certContainer.innerHTML = portfolioData.certifications.length ? portfolioData.certifications.map(cert => `
            <div class="cert-card fade-in">
                <div class="cert-header">
                    <h3>${cert.title}</h3>
                    <p class="platform">${cert.platform}</p>
                </div>
                <div class="cert-body">
                    <p class="cert-meta"><span>Date:</span> ${cert.date} | <span>ID:</span> ${cert.credentialId}</p>
                    <p class="skills-learned"><strong>Skills:</strong> ${cert.skills}</p>
                </div>
                <div class="cert-footer">
                    <a href="${cert.link}" target="_blank" class="btn text">Verify Credential →</a>
                </div>
            </div>
        `).join('') : '<div class="empty-state"><span class="scroll-symbol">+</span><p>Certification scrolls will appear here as they are earned.</p></div>';
    }

    // Achievements
    const achContainer = document.getElementById('achievements-container');
    if (achContainer) {
        achContainer.innerHTML = portfolioData.achievements.map(ach => `
            <div class="ach-card fade-in">
                <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                <span>${ach}</span>
            </div>
        `).join('');
    }

    // Why Me
    const whyContainer = document.getElementById('why-me-container');
    if (whyContainer) {
        whyContainer.innerHTML = portfolioData.whyMe.map(reason => `
            <div class="why-card fade-in">
                <h3>${reason.title}</h3>
                <p>${reason.desc}</p>
            </div>
        `).join('');
    }
}
