  const btn = document.getElementById('feedbackBtn');
  const form = document.getElementById('feedbackForm');
  const close = document.getElementById('closeFeedback');
  const submit = document.getElementById('submitFeedback');
  const text = document.getElementById('feedbackText');
  const themeToggle = document.getElementById('themeToggle');
  const printBtn = document.getElementById('printBtn');
  const backToTop = document.getElementById('backToTop');

  btn.onclick = () => form.style.display = 'flex';
  close.onclick = () => form.style.display = 'none';
  submit.onclick = () => {
    if(text.value.trim() === '') return alert('Write something!');
    alert('Thanks for your feedback! 💌');
    text.value = '';
    form.style.display = 'none';
  }
  form.onclick = e => { if(e.target === form) form.style.display = 'none'; }

  // Theme persistence
  const applyTheme = (mode) => {
    document.documentElement.setAttribute('data-theme', mode);
    if(themeToggle) themeToggle.textContent = mode === 'dark' ? '☀️' : '🌙';
  };
  const savedTheme = localStorage.getItem('theme') || 'light';
  applyTheme(savedTheme);
  if(themeToggle){
    themeToggle.onclick = () => {
      const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      localStorage.setItem('theme', next);
      applyTheme(next);
    };
  }

  // Print/Save PDF
  if(printBtn){ printBtn.onclick = () => window.print(); }

  // Back to top
  if(backToTop){
    backToTop.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
    window.addEventListener('scroll', () => {
      backToTop.style.display = window.scrollY > 300 ? 'block' : 'none';
    });
  }

  // Reveal on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){ entry.target.classList.add('visible'); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // Accordion for projects
  document.querySelectorAll('.proj-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const content = btn.closest('.card-body').querySelector('.proj-content');
      const open = content.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = open ? 'Hide' : 'Details';
    });
  });

  // Scrollspy for section nav
  const navLinks = Array.from(document.querySelectorAll('#sectionNav .nav-link'));
  const sections = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const spy = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const id = '#' + entry.target.id;
      const link = navLinks.find(a => a.getAttribute('href') === id);
      if(link){
        if(entry.isIntersecting){
          navLinks.forEach(a => a.classList.remove('active'));
          link.classList.add('active');
        }
      }
    });
  }, { rootMargin: '-50% 0px -45% 0px', threshold: [0, 1] });
  sections.forEach(sec => spy.observe(sec));

  // About tabs
  const tabButtons = document.querySelectorAll('.about-tab');
  const panes = document.querySelectorAll('.tab-pane');
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      panes.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const target = document.querySelector(btn.getAttribute('data-tab'));
      if(target){ target.classList.add('active');
        // trigger skill animation if opening skills
        if(target.id === 'tab-skills'){
          document.querySelectorAll('.skill .progress-bar').forEach(bar => {
            const level = bar.parentElement.getAttribute('data-level');
            requestAnimationFrame(() => { bar.style.width = level + '%'; });
          });
        }
      }
    });
  });

  // Animate skills on scroll if tab already active
  const skills = document.querySelectorAll('#tab-skills .progress-bar');
  if(skills.length){
    const skillObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          const bar = entry.target;
          const level = bar.parentElement.getAttribute('data-level');
          bar.style.width = level + '%';
        }
      });
    }, { threshold: 0.3 });
    skills.forEach(bar => skillObs.observe(bar));
  }

  // Typewriter effect for about content with rotating phrases
  const typeAbout = document.getElementById('typeAbout');
  if(typeAbout){
    const phrases = [
      "I’m an MCA postgraduate passionate about Web Development.",
      "Motivated MCA postgraduate returning after a study gap; eager to apply technical skills, problem‑solving and continuous learning to contribute and grow in the IT industry."
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;
    const typeSpeed = 24;
    const deleteSpeed = 16;
    const holdDelay = 900;

    const tick = () => {
      const current = phrases[phraseIndex];
      if(!deleting){
        typeAbout.textContent = current.slice(0, charIndex + 1);
        charIndex++;
        if(charIndex === current.length){
          deleting = true;
          return setTimeout(tick, holdDelay);
        }
        return setTimeout(tick, typeSpeed);
      } else {
        typeAbout.textContent = current.slice(0, charIndex - 1);
        charIndex--;
        if(charIndex === 0){
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          return setTimeout(tick, typeSpeed);
        }
        return setTimeout(tick, deleteSpeed);
      }
    };
    setTimeout(tick, 500);
  }

  // One-time typewriter for heading name
  const typeName = document.getElementById('typeName');
  if(typeName){
    const name = 'Shilpa Dhyani';
    typeName.textContent = '';
    let i = 0;
    const speed = 70; // faster typing for name
    const write = () => {
      if(i < name.length){
        typeName.textContent += name.charAt(i);
        i++;
        setTimeout(write, speed);
      }
    };
    setTimeout(write, 300);
  }

