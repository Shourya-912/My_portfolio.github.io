/* ═══════════════════════════════════════════════════════════
   SHOURYA CHOURASIA — Portfolio JS
═══════════════════════════════════════════════════════════ */

/* ── CUSTOM CURSOR ────────────────────────────────────── */
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');

let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

(function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  follower.style.left = followerX + 'px';
  follower.style.top  = followerY + 'px';
  requestAnimationFrame(animateFollower);
})();

document.querySelectorAll('a, button, .btn, .project-card, .about-card, .cert-card, .tag').forEach(el => {
  el.addEventListener('mouseenter', () => follower.classList.add('hovering'));
  el.addEventListener('mouseleave', () => follower.classList.remove('hovering'));
});

/* ── NAV SCROLL ───────────────────────────────────────── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

/* ── HAMBURGER / MOBILE NAV ───────────────────────────── */
const hamburger = document.getElementById('hamburger');
let mobileOverlay = null;

hamburger.addEventListener('click', () => {
  if (!mobileOverlay) {
    mobileOverlay = document.createElement('nav');
    mobileOverlay.className = 'nav-mobile-overlay';
    mobileOverlay.innerHTML = `
      <a href="#about"   onclick="closeMobile()">About</a>
      <a href="#skills"  onclick="closeMobile()">Skills</a>
      <a href="#projects" onclick="closeMobile()">Projects</a>
      <a href="#experience" onclick="closeMobile()">Experience</a>
      <a href="#education"  onclick="closeMobile()">Education</a>
      <a href="#certifications" onclick="closeMobile()">Certifications</a>
      <a href="#contact" onclick="closeMobile()">Contact</a>
    `;
    document.body.appendChild(mobileOverlay);
  }
  mobileOverlay.classList.add('open');
});

window.closeMobile = () => {
  if (mobileOverlay) mobileOverlay.classList.remove('open');
};

/* ── TYPED TEXT ───────────────────────────────────────── */
const roles = [
  'DevOps Engineer',
  'Cloud Enthusiast',
  'AWS Practitioner',
  'Python Developer',
];
let roleIndex = 0, charIndex = 0, isDeleting = false;
const typedEl = document.getElementById('typed-text');

function type() {
  const current = roles[roleIndex];
  if (isDeleting) {
    typedEl.textContent = current.slice(0, --charIndex);
  } else {
    typedEl.textContent = current.slice(0, ++charIndex);
  }

  let delay = isDeleting ? 50 : 90;
  if (!isDeleting && charIndex === current.length) {
    delay = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 400;
  }
  setTimeout(type, delay);
}
setTimeout(type, 800);

/* ── REVEAL ON SCROLL ─────────────────────────────────── */
const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('revealed');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => observer.observe(el));

/* ── STAT COUNTER ─────────────────────────────────────── */
const counters = document.querySelectorAll('.stat-num');
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const el = e.target;
      const target = parseFloat(el.dataset.target);
      const isFloat = !Number.isInteger(target);
      let start = 0;
      const duration = 2000;
      const step = timestamp => {
        if (!start) start = timestamp;
        const progress = Math.min((timestamp - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = eased * target;
        el.textContent = isFloat ? value.toFixed(0) : Math.floor(value);
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = isFloat ? target : Math.floor(target);
      };
      requestAnimationFrame(step);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

counters.forEach(c => counterObserver.observe(c));

/* ── SKILL BARS ───────────────────────────────────────── */
const bars = document.querySelectorAll('.skill-bar-fill');
const barObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const bar = e.target;
      setTimeout(() => {
        bar.style.width = bar.dataset.width + '%';
        bar.classList.add('animated');
      }, 200);
      barObserver.unobserve(bar);
    }
  });
}, { threshold: 0.3 });

bars.forEach(b => barObserver.observe(b));

/* ── FLOATING PARTICLES ───────────────────────────────── */
const particleContainer = document.getElementById('hero-particles');
const PARTICLE_COUNT = 30;

for (let i = 0; i < PARTICLE_COUNT; i++) {
  const p = document.createElement('div');
  p.className = 'particle';
  p.style.left   = Math.random() * 100 + '%';
  p.style.bottom = Math.random() * 20 + '%';
  p.style.animationDuration  = (6 + Math.random() * 10) + 's';
  p.style.animationDelay     = (Math.random() * 8) + 's';
  p.style.width  = p.style.height = (1 + Math.random() * 2) + 'px';
  p.style.opacity = 0;
  particleContainer.appendChild(p);
}

/* ── SMOOTH ACTIVE NAV ────────────────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const activeObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(l => {
        l.style.color = '';
        if (l.getAttribute('href') === '#' + e.target.id) {
          l.style.color = 'var(--gold)';
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => activeObserver.observe(s));

/* ── TAG HOVER STAGGER ────────────────────────────────── */
const tags = document.querySelectorAll('.tag');
tags.forEach((tag, i) => {
  tag.style.transitionDelay = (i * 20) + 'ms';
});

/* ── PARALLAX SUBTLE ──────────────────────────────────── */
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  const grid = document.querySelector('.hero-bg-grid');
  if (grid) grid.style.transform = `translateY(${y * 0.15}px)`;
});

/* ═══════════════════════════════════════════════════════════
   AI CHATBOT BRAIN
═══════════════════════════════════════════════════════════ */

const KB = [
  {
    keys: ['name', 'who are you', 'who is shourya', 'introduce', 'yourself', 'about you'],
    answer: `I'm Shourya Chourasia — an Analyst at Capgemini based in Pune (Maharashtra), India. I specialize in DevOps, cloud infrastructure, Python development, and building scalable systems. Cloud. Code. Containers — that's my world.`
  },
  {
    keys: ['location', 'where', 'city', 'pune', 'india'],
    answer: `Shourya is based in Pune (Maharashtra), India. He's currently working at Capgemini.`
  },
  {
    keys: ['email', 'contact', 'reach', 'message'],
    answer: `You can reach Shourya at:\n📧 Shourchourasia.912@gmail.com\n💼 LinkedIn: linkedin.com/in/shourya-chourasia-1b428622b\n🐙 GitHub: github.com/Shourya-912`
  },
  {
    keys: ['github', 'git', 'code repository'],
    answer: `Shourya's GitHub is github.com/Shourya-912 — you'll find his projects including Task Manager, Traffic Automation System, and Knock@Door there.`
  },
  {
    keys: ['linkedin'],
    answer: `Shourya's LinkedIn profile is linkedin.com/in/shourya-chourasia-1b428622b — feel free to connect!`
  },
  {
    keys: ['job', 'work', 'company', 'capgemini', 'current', 'role', 'analyst', 'position'],
    answer: `Shourya is currently working as an Analyst at Capgemini (October 2024 – Present). He works on DevOps, CI/CD pipelines, cloud deployments, automation scripts, and infrastructure setup. He has hands-on experience with MySQL, AWS, Python, JavaScript, MongoDB, Flask, and Node.js.`
  },
  {
    keys: ['experience', 'work experience', 'career'],
    answer: `Shourya's work experience:\n\n🏢 Analyst — Capgemini (Oct 2024 – Present)\n• CI/CD pipelines, containerization (Docker, Kubernetes)\n• Infrastructure as code (Terraform), cloud platforms (AWS/Azure)\n• Automation scripts, cloud deployment templates\n• Collaborated on bench pool projects and DevOps POCs`
  },
  {
    keys: ['skills', 'technical', 'technologies', 'tech stack', 'tools', 'know', 'languages'],
    answer: `Shourya's technical skills:\n\n💻 Languages: Python, JavaScript\n🧩 Frameworks: Flask, Node.js\n🗄️ Databases: MySQL, MongoDB\n☁️ Cloud & DevOps: AWS, Terraform, Git, GitHub Actions, Docker, Postman, Linux, Dynatrace\n📡 Subject Knowledge: DBMS, REST APIs\n🤝 Soft Skills: Communication, Flexibility, Creativity, Time Management, Leadership`
  },
  {
    keys: ['python'],
    answer: `Python is one of Shourya's core languages. He uses it for automation, backend development (with Flask), data science tasks, and infrastructure scripting. He's also certified in Python for Data Science, AI and Development from Coursera.`
  },
  {
    keys: ['docker', 'container', 'kubernetes', 'k8s'],
    answer: `Shourya has strong hands-on experience with Docker and Kubernetes. He containerized the Task Manager project using Docker, deployed it on AWS EC2, and underwent formal DevOps training covering Kubernetes and containerization at Capgemini.`
  },
  {
    keys: ['aws', 'amazon', 'cloud', 'ec2', 's3', 'azure'],
    answer: `Shourya is AWS Certified Cloud Practitioner. He works extensively with AWS — using EC2 for deployments, S3 for storage (in Traffic Automation System), and has undergone training on AWS/Azure platforms at Capgemini.`
  },
  {
    keys: ['github actions', 'ci/cd', 'cicd', 'pipeline', 'devops'],
    answer: `Shourya is experienced in DevOps and CI/CD. He implemented CI/CD pipelines using GitHub Actions for the Task Manager project, configured NGINX reverse proxy with HTTPS, and integrated Dynatrace for monitoring. He also works on automation scripts and cloud deployment templates at Capgemini.`
  },
  {
    keys: ['project', 'projects', 'built', 'portfolio'],
    answer: `Shourya has built 3 major projects:\n\n1️⃣ Knock@Door (Python, Flask, WebSocket) — real-time messaging between local vendors and customers\n2️⃣ Task Manager (Flask, Node.js, Docker, AWS EC2, GitHub Actions, NGINX, Dynatrace) — full-stack microservices app\n3️⃣ Traffic Automation System (Python, Node.js, Flask, MySQL, MongoDB, AWS S3) — real-time traffic monitoring & violation management`
  },
  {
    keys: ['knock', 'knock@door', 'knockdoor', 'vendor'],
    answer: `Knock@Door is Shourya's featured project — a community application built with Python and Flask that enhances communication between local vendors and customers. It uses WebSocket technology for real-time messaging and interactions. Think of it as a hyper-local marketplace connector.`
  },
  {
    keys: ['task manager', 'task management'],
    answer: `The Task Manager project is a full-stack microservices app built with Flask (MySQL) and Node.js (MongoDB). It's containerized with Docker, deployed on AWS EC2, has CI/CD pipelines via GitHub Actions, NGINX reverse proxy with HTTPS, and Dynatrace integration for real-time monitoring and performance tuning.`
  },
  {
    keys: ['traffic', 'traffic automation', 'vehicle'],
    answer: `The Traffic Automation System monitors traffic patterns in real-time, identifies violations, and manages vehicle registrations. It's built with Python, Node.js, Flask, MySQL, MongoDB, and uses AWS S3 to store images/videos of violations. APIs are tested with Postman.`
  },
  {
    keys: ['education', 'study', 'college', 'university', 'degree', 'btech', 'b.tech'],
    answer: `Shourya's education:\n\n🎓 B.Tech in Computer Science Engineering (2020–2024)\n   Oriental Institute of Science and Technology, Bhopal — CGPA: 8.73\n\n📚 XII – CBSE (2020)\n   St. Arnold's School, Indore — 77%\n\n📚 X – CBSE (2018)\n   St. Arnold's School, Indore — 86%`
  },
  {
    keys: ['cgpa', 'gpa', 'marks', 'grade', 'percentage', 'score'],
    answer: `Shourya scored a CGPA of 8.73 in his B.Tech (CSE), 77% in Class XII, and 86% in Class X — all from institutions in Madhya Pradesh.`
  },
  {
    keys: ['certification', 'certifications', 'certified', 'certificate', 'coursera'],
    answer: `Shourya holds 3 certifications:\n\n✅ AWS Certified Cloud Practitioner — Amazon Web Services\n✅ Database Structure and Management with MySQL — Coursera\n✅ Python for Data Science, AI and Development — Coursera`
  },
  {
    keys: ['soft skill', 'communication', 'leadership', 'teamwork', 'personality'],
    answer: `Shourya's soft skills include Communication, Flexibility, Creativity, Time Management, and Leadership. He values collaborative work and has experience working in team environments at Capgemini.`
  },
  {
    keys: ['hire', 'available', 'open to work', 'opportunity', 'looking for', 'job opportunity'],
    answer: `Yes! Shourya is open to new opportunities. He's currently based in Pune and would love to connect. Reach him at Shourchourasia.912@gmail.com or on LinkedIn.`
  },
  {
    keys: ['hello', 'hi', 'hey', 'greet', 'good morning', 'good evening'],
    answer: `Hey there! 👋 I'm Shourya's AI assistant. Ask me anything about his skills, projects, experience, or education — I know it all!`
  },
  {
    keys: ['thank', 'thanks', 'thank you'],
    answer: `You're welcome! Feel free to reach out to Shourya directly at Shourchourasia.912@gmail.com anytime. 😊`
  },
  {
    keys: ['nginx', 'reverse proxy'],
    answer: `Shourya configured NGINX as a reverse proxy with HTTPS in the Task Manager project to ensure secure API routing and performance optimization.`
  },
  {
    keys: ['dynatrace', 'monitoring', 'observability'],
    answer: `Shourya integrated Dynatrace in the Task Manager project for real-time monitoring, custom dashboards, and proactive error tracking — ensuring infrastructure health and performance optimization.`
  },
  {
    keys: ['terraform', 'infrastructure as code', 'iac'],
    answer: `Shourya has hands-on experience with Terraform for infrastructure as code (IaC), gained through internal DevOps training programs at Capgemini covering AWS/Azure cloud provisioning.`
  },
  {
    keys: ['flask', 'node', 'nodejs', 'javascript'],
    answer: `Shourya uses Flask (Python) and Node.js (JavaScript) as his primary backend frameworks. He's built microservices with both — Flask for Python-based services and Node.js for JavaScript-based ones, as seen in the Task Manager project.`
  },
  {
    keys: ['mysql', 'mongodb', 'database', 'db'],
    answer: `Shourya works with both relational and NoSQL databases — MySQL for structured data and MongoDB for flexible document storage. He's also Coursera-certified in Database Structure and Management with MySQL.`
  },
];

function getBotAnswer(input) {
  const q = input.toLowerCase().trim();
  for (const entry of KB) {
    if (entry.keys.some(k => q.includes(k))) {
      return entry.answer;
    }
  }
  return `Hmm, I'm not sure about that specific detail. For more info, feel free to reach Shourya directly at Shourchourasia.912@gmail.com or connect on LinkedIn!`;
}

function getTime() {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function appendMessage(text, type) {
  const container = document.getElementById('chatbot-messages');
  const msg = document.createElement('div');
  msg.className = `chat-msg ${type}`;
  const bubble = document.createElement('div');
  bubble.className = 'chat-bubble';
  bubble.innerHTML = text.replace(/\n/g, '<br>');
  const time = document.createElement('div');
  time.className = 'chat-time';
  time.textContent = getTime();
  msg.appendChild(bubble);
  msg.appendChild(time);
  container.appendChild(msg);
  container.scrollTop = container.scrollHeight;
  return msg;
}

function showTyping() {
  const container = document.getElementById('chatbot-messages');
  const wrap = document.createElement('div');
  wrap.className = 'chat-msg bot';
  wrap.id = 'typing-wrap';
  const indicator = document.createElement('div');
  indicator.className = 'typing-indicator';
  indicator.innerHTML = '<span></span><span></span><span></span>';
  wrap.appendChild(indicator);
  container.appendChild(wrap);
  container.scrollTop = container.scrollHeight;
}

function removeTyping() {
  const el = document.getElementById('typing-wrap');
  if (el) el.remove();
}

function sendMessage() {
  const input = document.getElementById('chatbot-input');
  const text = input.value.trim();
  if (!text) return;
  appendMessage(text, 'user');
  input.value = '';
  showTyping();
  const delay = 600 + Math.random() * 600;
  setTimeout(() => {
    removeTyping();
    appendMessage(getBotAnswer(text), 'bot');
  }, delay);
}

function sendSuggestion(el) {
  const text = el.textContent;
  const input = document.getElementById('chatbot-input');
  input.value = text;
  sendMessage();
}

function clearChat() {
  const container = document.getElementById('chatbot-messages');
  container.innerHTML = '';
  appendMessage("Chat cleared! Ask me anything about Shourya.", 'bot');
}
