// ===========================
// Portfolio JS — Clean & Optimized
// ===========================
document.addEventListener('DOMContentLoaded', () => {
  // ----- LANDING: Enter site -----
  const enterBtn = document.getElementById('enterBtn');
  const landing = document.getElementById('landing');
  const site = document.getElementById('site');

  if (enterBtn) {
    enterBtn.addEventListener('click', () => {
      landing.style.transition = 'opacity .6s ease, transform .6s ease';
      landing.style.opacity = 0;
      landing.style.transform = 'scale(.96)';
      setTimeout(() => {
        landing.classList.add('hidden');
        site.classList.remove('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 620);
    });
  }

  // ----- VAULT: Skill click -> show detail -----
  const skillItems = document.querySelectorAll('.skill-item');
  const vaultDetail = document.getElementById('vaultDetail');

  skillItems.forEach(item => {
    item.addEventListener('click', () => {
      const skill = item.getAttribute('data-skill');
      const desc = item.getAttribute('data-desc');
      vaultDetail.innerHTML = `<strong>${skill}</strong> — ${desc}`;
    });
  });

  // ----- CONTACT: Save to localStorage -----
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      if(!name || !email || !message) return alert('Please fill all fields');

      const now = new Date().toISOString();
      const entry = { name, email, message, date: now };
      const key = 'vs_contacts_v1';
      const list = JSON.parse(localStorage.getItem(key) || '[]');
      list.push(entry);
      localStorage.setItem(key, JSON.stringify(list));

      showMiniToast('Message sealed & saved locally');
      contactForm.reset();
    });
  }

  // ----- FOOTER: Copy Email -----
  window.copyEmail = function(e){
    e.preventDefault();
    navigator.clipboard?.writeText('vijjana@example.com').then(() => {
      showMiniToast('Email copied to clipboard');
    }).catch(()=>{ alert('Copy not supported; email: vijjana@example.com') });
  }

  // ----- MINI TOAST -----
  function showMiniToast(txt){
    const t = document.createElement('div');
    t.textContent = txt;
    t.style.position = 'fixed';
    t.style.right = '20px';
    t.style.bottom = '20px';
    t.style.padding = '10px 14px';
    t.style.background = 'linear-gradient(90deg,#b8860b,#ffd966)';
    t.style.color = '#050505';
    t.style.borderRadius = '12px';
    t.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
    t.style.fontWeight = '700';
    t.style.transition = 'opacity 0.5s';
    document.body.appendChild(t);
    setTimeout(()=> t.style.opacity = '0', 2200);
    setTimeout(()=> t.remove(), 2800);
  }

  // ----- SCROLL REVEAL -----
  const panels = document.querySelectorAll('.panel');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.2 });
  panels.forEach(panel => observer.observe(panel));
});

// ===========================
// GOLDEN CURSOR TRAIL
// ===========================
document.addEventListener('mousemove', function(e) {
  const particle = document.createElement('div');
  particle.classList.add('gold-particle');
  particle.style.left = e.pageX + 'px';
  particle.style.top = e.pageY + 'px';
  document.body.appendChild(particle);
  
  setTimeout(() => particle.remove(), 800);
});

// ===========================
// OPTIONAL: SPARKLES
// ===========================
const sparkleContainer = document.querySelector('.sparkles');
if(sparkleContainer){
  for(let i = 0; i < 20; i++){
    const s = document.createElement('span');
    s.classList.add('sparkle');
    const xStart = Math.random() * window.innerWidth;
    const yStart = Math.random() * window.innerHeight;
    const dx = (Math.random() - 0.5) * 200 + 'px';
    const dy = (Math.random() - 0.5) * 200 + 'px';
    s.style.left = xStart + 'px';
    s.style.top = yStart + 'px';
    s.style.setProperty('--dx', dx);
    s.style.setProperty('--dy', dy);
    s.style.animationDuration = (3 + Math.random() * 3) + 's';
    sparkleContainer.appendChild(s);
  }
}

// ===========================
// ORBIT ANIMATION (Clean)
// ===========================
function rotateOrbit(orbitSelector, speed, radius) {
  const orbit = document.querySelector(orbitSelector);
  if (!orbit) return;
  const skills = orbit.querySelectorAll('.skill-item');
  let angle = 0;
  const centerX = orbit.offsetWidth / 2;
  const centerY = orbit.offsetHeight / 2;

  function animate() {
    angle += speed;
    skills.forEach((skill, i) => {
      const skillAngle = (i / skills.length) * 360 + angle;
      const rad = (skillAngle * Math.PI) / 180;
      const x = centerX + radius * Math.cos(rad) - skill.offsetWidth / 2;
      const y = centerY + radius * Math.sin(rad) - skill.offsetHeight / 2;
      skill.style.transform = `translate(${x}px, ${y}px)`;
    });
    requestAnimationFrame(animate);
  }
  animate();
}

// Inner orbit (faster, smaller radius)
rotateOrbit('.inner-orbit', 0.4, 120);

// Outer orbit (slower, larger radius)
rotateOrbit('.outer-orbit', 0.2, 220);
