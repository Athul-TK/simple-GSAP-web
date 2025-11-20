// Register and setup GSAP + ScrollTrigger
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

document.addEventListener('DOMContentLoaded', () => {
  // Footer year
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Basic entrance animations
  gsap.from('.logo', { y: -12, opacity: 0, duration: 0.6 });
  gsap.from('.nav .btn', { y: -12, opacity: 0, duration: 0.6, delay: 0.08 });
  gsap.from('.hero-title', { y: 40, opacity: 0, duration: 1, ease: 'power3.out' });
  gsap.from('.hero-lead', { y: 20, opacity: 0, duration: 0.8, delay: 0.15 });
  gsap.from('.hero-visual .car', { x: 80, opacity: 0, scale: 0.98, duration: 1.1, delay: 0.25, ease: 'power3.out' });

  // Light streaks subtle movement
  gsap.to('.light-streaks::before', { // fails for pseudo; animate wrapper instead
    duration: 3,
    repeat: -1,
    ease: 'sine.inOut'
  });
  // Instead animate the element's x using a proxy
  gsap.to('.light-streaks', { xPercent: 8, duration: 6, repeat: -1, yoyo: true, ease: 'sine.inOut' });

  // Reveal sections on scroll
  gsap.utils.toArray('.reveal').forEach(el => {
    gsap.fromTo(el, { y: 30, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.8, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 85%' }
    });
  });

  // Specs horizontal pinned scroll
  const track = document.querySelector('.specs-track');
  if (track && ScrollTrigger) {
    // calculate scroll distance horizontally
    const distance = track.scrollWidth - window.innerWidth + 60;
    gsap.to(track, {
      x: () => -distance,
      ease: 'none',
      scrollTrigger: {
        trigger: '.specs',
        start: 'top top',
        end: () => '+=' + distance,
        scrub: true,
        pin: true
      }
    });
  }

  // Smooth anchor scrolling
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (href && href.length > 1) {
        const el = document.querySelector(href);
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  // Create a simple particle system on canvas
  const canvas = document.getElementById('particles');
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext('2d');
    let width = canvas.width = canvas.clientWidth;
    let height = canvas.height = canvas.clientHeight;
    const particles = [];

    function rand(min, max) { return Math.random() * (max - min) + min }

    function createParticle() {
      return {
        x: rand(0, width),
        y: rand(0, height),
        r: rand(0.6, 2.4),
        vx: rand(-0.1, 0.1),
        vy: rand(0.15, 0.6),
        alpha: rand(0.08, 0.28)
      };
    }

    for (let i = 0; i < 80; i++) particles.push(createParticle());

    function resize() {
      width = canvas.width = canvas.clientWidth;
      height = canvas.height = canvas.clientHeight;
    }
    window.addEventListener('resize', resize);

    function draw() {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y > height + 10) { p.y = -10; p.x = rand(0, width); }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.fillStyle = 'rgba(255,255,255,' + p.alpha + ')';
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }
    draw();
  }
});

