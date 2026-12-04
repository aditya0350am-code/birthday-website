/* ==========================================================================
   PREETI — CINEMATIC BIRTHDAY EXPERIENCE
   Interactive Motion, GSAP ScrollTrigger, Particles, Audio, Cake & Gift
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = () => window.innerWidth < 768;

  // ========================================================================
  // 1. GALLERY DATA (Using actual photographs in assets/)
  // ========================================================================
  const GALLERY_ITEMS = [
    {
      src: 'assets/preeti-1.jpeg',
      alt: 'Preeti portrait collage in a red polka-dot top with pearl necklaces',
      title: 'Unfiltered Joy',
      desc: 'A timeless glow that brightens every frame.'
    },
    {
      src: 'assets/preeti-2.jpeg',
      alt: 'Preeti admiring artwork on a wooden shelf in a cozy space',
      title: 'Quiet Wonder',
      desc: 'Finding beauty in the smallest corners of the day.'
    },
    {
      src: 'assets/preeti-3.jpeg',
      alt: 'Preeti at a wooden cafe table looking down with a gentle smile',
      title: 'Golden Hours',
      desc: 'Conversations that make hours feel like minutes.'
    }
  ];

  // ========================================================================
  // 2. AMBIENT BOKEH & ROSE PETALS
  // ========================================================================
  function createPetalSVG() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 32 32');
    svg.classList.add('rose-petal');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', 'M16 3C10 6 4 13 6 21c1.5 6 7 8 10 8s8.5-2 10-8C28 13 22 6 16 3z');
    path.setAttribute('fill', Math.random() > 0.45 ? '#d87a90' : '#f4ccd5');
    svg.appendChild(path);
    return svg;
  }

  function populatePetals(container, count) {
    if (!container || prefersReducedMotion) return;
    container.innerHTML = '';
    for (let i = 0; i < count; i++) {
      const petal = createPetalSVG();
      const size = 12 + Math.random() * 14;
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.setProperty('--size', `${size}px`);
      petal.style.setProperty('--dur', `${11 + Math.random() * 10}s`);
      petal.style.setProperty('--sway', `${(Math.random() - 0.5) * 90}px`);
      petal.style.setProperty('--alpha', `${0.25 + Math.random() * 0.4}`);
      petal.style.animationDelay = `${-Math.random() * 16}s`;
      container.appendChild(petal);
    }
  }

  function populateBokeh() {
    const layer = document.getElementById('bokeh-layer');
    if (!layer || prefersReducedMotion) return;
    const count = isMobile() ? 8 : 16;
    for (let i = 0; i < count; i++) {
      const dot = document.createElement('span');
      dot.className = 'bokeh-dot';
      const size = 24 + Math.random() * 75;
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.left = `${Math.random() * 100}%`;
      dot.style.top = `${Math.random() * 100}%`;
      dot.style.setProperty('--dur', `${14 + Math.random() * 14}s`);
      dot.style.setProperty('--tx', `${(Math.random() - 0.5) * 60}px`);
      dot.style.setProperty('--ty', `${(Math.random() - 0.5) * 60}px`);
      dot.style.animationDelay = `${-Math.random() * 12}s`;
      layer.appendChild(dot);
    }
  }

  // ========================================================================
  // 3. UNIFIED CANVAS ENGINE (Ambient Gold, Sparkles, Confetti, Fireworks)
  // ========================================================================
  const fxCanvas = document.getElementById('fx-canvas');
  const fxCtx = fxCanvas.getContext('2d');
  let fxWidth = 0;
  let fxHeight = 0;
  const particles = [];
  const ambientDots = [];

  function resizeFxCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    fxWidth = window.innerWidth;
    fxHeight = window.innerHeight;
    fxCanvas.width = fxWidth * dpr;
    fxCanvas.height = fxHeight * dpr;
    fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initAmbientDots() {
    ambientDots.length = 0;
    if (prefersReducedMotion) return;
    const count = isMobile() ? 18 : 36;
    for (let i = 0; i < count; i++) {
      ambientDots.push({
        x: Math.random() * fxWidth,
        y: Math.random() * fxHeight,
        r: 0.8 + Math.random() * 1.8,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -0.15 - Math.random() * 0.3,
        alpha: 0.2 + Math.random() * 0.55,
        isHeart: Math.random() < 0.16
      });
    }
  }

  function spawnConfettiBurst(x, y, count = 75) {
    if (prefersReducedMotion) return;
    const colors = ['#f4ccd5', '#e6be83', '#d87a90', '#fbf4ef', '#ff9ebb'];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.5 + Math.random() * 7.5;
      particles.push({
        type: Math.random() < 0.22 ? 'heart' : 'confetti',
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.4,
        gravity: 0.11,
        drag: 0.985,
        size: 4 + Math.random() * 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
        decay: 0.008 + Math.random() * 0.008,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.18
      });
    }
  }

  function spawnFirework(x, y) {
    if (prefersReducedMotion) return;
    const colors = ['#e6be83', '#f4ccd5', '#d87a90', '#fff2d6', '#ff94b2'];
    const baseColor = colors[Math.floor(Math.random() * colors.length)];
    const count = isMobile() ? 42 : 70;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.12;
      const speed = 1.8 + Math.random() * 5.2;
      particles.push({
        type: 'spark',
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        gravity: 0.055,
        drag: 0.97,
        size: 2 + Math.random() * 2.2,
        color: Math.random() > 0.3 ? baseColor : '#fbf4ef',
        alpha: 1,
        decay: 0.012 + Math.random() * 0.01
      });
    }
  }

  function launchFireworksShow(bursts = 6) {
    if (prefersReducedMotion) return;
    for (let i = 0; i < bursts; i++) {
      setTimeout(() => {
        const x = fxWidth * (0.18 + Math.random() * 0.64);
        const y = fxHeight * (0.16 + Math.random() * 0.36);
        spawnFirework(x, y);
      }, i * 380);
    }
  }

  function spawnCursorSparkle(x, y) {
    if (prefersReducedMotion || particles.length > 260) return;
    particles.push({
      type: 'spark',
      x: x + (Math.random() - 0.5) * 10,
      y: y + (Math.random() - 0.5) * 10,
      vx: (Math.random() - 0.5) * 0.8,
      vy: -0.4 - Math.random() * 0.8,
      gravity: 0.01,
      drag: 0.97,
      size: 1.5 + Math.random() * 1.8,
      color: Math.random() > 0.5 ? '#e6be83' : '#f4ccd5',
      alpha: 0.85,
      decay: 0.032
    });
  }

  function drawHeart(ctx, x, y, size) {
    ctx.beginPath();
    const s = size * 0.55;
    ctx.moveTo(x, y + s * 0.3);
    ctx.bezierCurveTo(x, y - s * 0.5, x - s * 1.2, y - s * 0.5, x - s * 1.2, y + s * 0.3);
    ctx.bezierCurveTo(x - s * 1.2, y + s * 0.95, x, y + s * 1.45, x, y + s * 1.75);
    ctx.bezierCurveTo(x, y + s * 1.45, x + s * 1.2, y + s * 0.95, x + s * 1.2, y + s * 0.3);
    ctx.bezierCurveTo(x + s * 1.2, y - s * 0.5, x, y - s * 0.5, x, y + s * 0.3);
    ctx.fill();
  }

  function renderFxLoop() {
    fxCtx.clearRect(0, 0, fxWidth, fxHeight);

    // Ambient floating golden particles & hearts
    for (let i = 0; i < ambientDots.length; i++) {
      const d = ambientDots[i];
      d.x += d.vx;
      d.y += d.vy;
      if (d.y < -12) d.y = fxHeight + 12;
      if (d.x < -12) d.x = fxWidth + 12;
      if (d.x > fxWidth + 12) d.x = -12;

      fxCtx.save();
      fxCtx.globalAlpha = d.alpha;
      fxCtx.fillStyle = d.isHeart ? '#d87a90' : '#e6be83';
      if (d.isHeart) {
        drawHeart(fxCtx, d.x, d.y, d.r * 3.2);
      } else {
        fxCtx.beginPath();
        fxCtx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        fxCtx.fill();
      }
      fxCtx.restore();
    }

    // Active bursts (confetti, fireworks, cursor sparkles)
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= p.decay;

      if (p.alpha <= 0) {
        particles.splice(i, 1);
        continue;
      }

      fxCtx.save();
      fxCtx.globalAlpha = p.alpha;
      fxCtx.fillStyle = p.color;

      if (p.type === 'heart') {
        drawHeart(fxCtx, p.x, p.y, p.size);
      } else if (p.type === 'confetti') {
        p.rotation += p.vRot;
        fxCtx.translate(p.x, p.y);
        fxCtx.rotate(p.rotation);
        fxCtx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.6);
      } else {
        fxCtx.beginPath();
        fxCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        fxCtx.fill();
      }
      fxCtx.restore();
    }

    requestAnimationFrame(renderFxLoop);
  }

  resizeFxCanvas();
  initAmbientDots();
  window.addEventListener('resize', () => {
    resizeFxCanvas();
    initAmbientDots();
  });
  if (!prefersReducedMotion) {
    requestAnimationFrame(renderFxLoop);
  }

  // Desktop cursor glow + subtle sparkle trail
  const cursorGlow = document.getElementById('cursor-glow');
  if (cursorGlow && window.matchMedia('(pointer: fine)').matches) {
    let lastSpark = 0;
    window.addEventListener('pointermove', (e) => {
      cursorGlow.style.opacity = '1';
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
      const now = performance.now();
      if (now - lastSpark > 45) {
        spawnCursorSparkle(e.clientX, e.clientY);
        lastSpark = now;
      }
    });
  }

  // ========================================================================
  // 4. BACKGROUND MUSIC SYSTEM (assets/birthday-music.mp3 + Web Audio Fallback)
  // ========================================================================
  const bgAudio = document.getElementById('bg-audio');
  const musicDock = document.getElementById('music-dock');
  const musicToggle = document.getElementById('music-toggle');
  const musicLabel = document.getElementById('music-status-label');

  let isMusicPlaying = false;
  let useSynthFallback = false;
  let synthCtx = null;
  let synthGain = null;
  let synthTimer = null;
  let fadeInterval = null;

  // Check if assets/birthday-music.mp3 is available
  bgAudio.addEventListener('error', () => {
    useSynthFallback = true;
  }, true);

  function startSynthMelody() {
    if (!synthCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      synthCtx = new AudioCtx();
      synthGain = synthCtx.createGain();
      synthGain.gain.value = 0.001;
      synthGain.connect(synthCtx.destination);
    }
    if (synthCtx.state === 'suspended') {
      synthCtx.resume();
    }
    synthGain.gain.cancelScheduledValues(synthCtx.currentTime);
    synthGain.gain.linearRampToValueAtTime(0.14, synthCtx.currentTime + 1.5);

    // Gentle warm music-box / electric-piano arrangement of Happy Birthday in F Major
    const notes = [
      [261.63, 0.45], [261.63, 0.25], [293.66, 0.7], [261.63, 0.7], [349.23, 0.7], [329.63, 1.3],
      [261.63, 0.45], [261.63, 0.25], [293.66, 0.7], [261.63, 0.7], [392.00, 0.7], [349.23, 1.3],
      [261.63, 0.45], [261.63, 0.25], [523.25, 0.7], [440.00, 0.7], [349.23, 0.7], [329.63, 0.7], [293.66, 1.2],
      [466.16, 0.45], [466.16, 0.25], [440.00, 0.7], [349.23, 0.7], [392.00, 0.7], [349.23, 1.6]
    ];

    let idx = 0;
    const playNext = () => {
      if (!isMusicPlaying) return;
      const [freq, dur] = notes[idx];
      const now = synthCtx.currentTime;

      const osc = synthCtx.createOscillator();
      const noteGain = synthCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      noteGain.gain.setValueAtTime(0.001, now);
      noteGain.gain.exponentialRampToValueAtTime(0.45, now + 0.04);
      noteGain.gain.exponentialRampToValueAtTime(0.001, now + dur * 0.95);

      osc.connect(noteGain);
      noteGain.connect(synthGain);
      osc.start(now);
      osc.stop(now + dur);

      idx = (idx + 1) % notes.length;
      synthTimer = setTimeout(playNext, dur * 1000);
    };
    playNext();
  }

  function stopSynthMelody() {
    clearTimeout(synthTimer);
    if (synthCtx && synthGain) {
      synthGain.gain.cancelScheduledValues(synthCtx.currentTime);
      synthGain.gain.linearRampToValueAtTime(0.0001, synthCtx.currentTime + 0.6);
    }
  }

  function fadeAudioVolume(target, duration = 1200, onComplete) {
    clearInterval(fadeInterval);
    const steps = 24;
    const stepTime = duration / steps;
    const startVol = bgAudio.volume;
    const delta = (target - startVol) / steps;
    let count = 0;
    fadeInterval = setInterval(() => {
      count++;
      bgAudio.volume = Math.max(0, Math.min(1, startVol + delta * count));
      if (count >= steps) {
        clearInterval(fadeInterval);
        if (onComplete) onComplete();
      }
    }, stepTime);
  }

  async function playMusic() {
    if (isMusicPlaying) return;
    isMusicPlaying = true;
    musicToggle.classList.add('is-playing');
    musicDock.classList.add('is-playing');
    musicToggle.setAttribute('aria-pressed', 'true');
    musicToggle.setAttribute('aria-label', 'Pause background music');
    musicLabel.textContent = 'Birthday Melody';

    if (!useSynthFallback) {
      try {
        bgAudio.volume = 0;
        await bgAudio.play();
        fadeAudioVolume(0.55, 1400);
        musicLabel.textContent = 'Playing Melody';
        return;
      } catch {
        useSynthFallback = true;
      }
    }

    musicLabel.textContent = 'Birthday Melody';
    startSynthMelody();
  }

  function pauseMusic() {
    if (!isMusicPlaying) return;
    isMusicPlaying = false;
    musicToggle.classList.remove('is-playing');
    musicDock.classList.remove('is-playing');
    musicToggle.setAttribute('aria-pressed', 'false');
    musicToggle.setAttribute('aria-label', 'Play background music');
    musicLabel.textContent = 'Paused';

    if (!useSynthFallback && !bgAudio.paused) {
      fadeAudioVolume(0, 600, () => bgAudio.pause());
    } else {
      stopSynthMelody();
    }
  }

  musicToggle.addEventListener('click', () => {
    if (isMusicPlaying) {
      pauseMusic();
    } else {
      playMusic();
    }
  });

  // ========================================================================
  // 5. CINEMATIC INTRODUCTION SEQUENCE
  // ========================================================================
  const introOverlay = document.getElementById('intro-overlay');
  const introCanvas = document.getElementById('intro-canvas');
  const introCtx = introCanvas.getContext('2d');
  const introPetals = document.getElementById('intro-petals');
  const introHeartWrap = document.querySelector('.intro-heart-wrap');
  const introHeartPath = document.getElementById('intro-heart-path');
  const introLine1 = document.getElementById('intro-line-1');
  const introLine2 = document.getElementById('intro-line-2');
  const introTitle = document.getElementById('intro-title');
  const enterBtn = document.getElementById('enter-btn');
  const skipIntroBtn = document.getElementById('skip-intro-btn');
  const siteHeader = document.getElementById('site-header');

  let introActive = true;
  const introDots = [];

  function initIntroParticles() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    introCanvas.width = window.innerWidth * dpr;
    introCanvas.height = window.innerHeight * dpr;
    introCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    introDots.length = 0;
    const count = isMobile() ? 28 : 55;
    for (let i = 0; i < count; i++) {
      introDots.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 0.7 + Math.random() * 1.9,
        vy: -0.15 - Math.random() * 0.28,
        alpha: 0,
        targetAlpha: 0.25 + Math.random() * 0.6
      });
    }
  }

  function renderIntroLoop() {
    if (!introActive) return;
    introCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    for (const d of introDots) {
      if (d.alpha < d.targetAlpha) d.alpha += 0.006;
      d.y += d.vy;
      if (d.y < -10) d.y = window.innerHeight + 10;
      introCtx.globalAlpha = d.alpha;
      introCtx.fillStyle = '#e6be83';
      introCtx.beginPath();
      introCtx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      introCtx.fill();
    }
    requestAnimationFrame(renderIntroLoop);
  }

  function typeText(el, text, speed = 48) {
    return new Promise((resolve) => {
      if (prefersReducedMotion) {
        el.textContent = text;
        el.classList.add('visible');
        resolve();
        return;
      }
      el.textContent = '';
      el.classList.add('visible');
      let i = 0;
      const timer = setInterval(() => {
        if (!introActive) {
          clearInterval(timer);
          resolve();
          return;
        }
        el.textContent += text.charAt(i);
        i++;
        if (i >= text.length) {
          clearInterval(timer);
          resolve();
        }
      }, speed);
    });
  }

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  async function runIntroSequence() {
    initIntroParticles();
    if (!prefersReducedMotion) {
      requestAnimationFrame(renderIntroLoop);
    }
    populatePetals(introPetals, isMobile() ? 8 : 16);

    if (prefersReducedMotion) {
      introHeartWrap.classList.add('visible');
      introHeartPath.classList.add('drawn');
      introLine1.textContent = 'Some people make life beautiful...';
      introLine1.classList.add('visible');
      introLine2.textContent = "And you're one of them.";
      introLine2.classList.add('visible');
      introTitle.classList.add('visible');
      enterBtn.classList.add('visible');
      return;
    }

    await sleep(450);
    if (!introActive) return;

    // Step 4: Glowing heart outline draws itself
    introHeartWrap.classList.add('visible');
    introHeartPath.classList.add('drawn');

    await sleep(900);
    if (!introActive) return;

    // Step 5: "Some people make life beautiful..."
    await typeText(introLine1, 'Some people make life beautiful...', 48);
    await sleep(1100);
    if (!introActive) return;

    // Step 6: Fade into "And you're one of them."
    introLine1.classList.add('fade-out');
    await sleep(450);
    if (!introActive) return;
    await typeText(introLine2, "And you're one of them.", 50);
    await sleep(1100);
    if (!introActive) return;

    // Step 7 & 8: Reveal "Happy Birthday, Preeti" + button
    introLine2.classList.add('fade-out');
    await sleep(400);
    if (!introActive) return;
    introTitle.classList.add('visible');

    await sleep(650);
    if (!introActive) return;
    enterBtn.classList.add('visible');
  }

  function exitIntro() {
    if (!introActive) return;
    introActive = false;
    introOverlay.classList.add('is-leaving');
    document.body.classList.remove('intro-locked');

    siteHeader.classList.add('visible');
    musicDock.classList.add('visible');

    // Start ambient petals & music
    populatePetals(document.getElementById('petals-layer'), isMobile() ? 9 : 18);
    playMusic();
    initScrollExperience();

    setTimeout(() => {
      spawnConfettiBurst(window.innerWidth / 2, window.innerHeight * 0.45, isMobile() ? 35 : 65);
    }, 350);
  }

  enterBtn.addEventListener('click', exitIntro);
  skipIntroBtn.addEventListener('click', exitIntro);

  // ========================================================================
  // 6. SCROLL ANIMATIONS (GSAP ScrollTrigger + Graceful Fallback)
  // ========================================================================
  let scrollInitialized = false;
  let finaleFired = false;

  function initScrollExperience() {
    if (scrollInitialized) return;
    scrollInitialized = true;

    populateBokeh();

    const useGSAP = !prefersReducedMotion && typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';

    if (useGSAP) {
      const gsap = window.gsap;
      const ScrollTrigger = window.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      // Hero entrance
      gsap.from('[data-animate="hero-copy"] > *', {
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out'
      });

      gsap.from('[data-animate="hero-portrait"]', {
        scale: 0.94,
        y: 24,
        opacity: 0,
        duration: 1.1,
        delay: 0.2,
        ease: 'power3.out'
      });

      // Subtle parallax on hero portrait
      gsap.to('[data-parallax]', {
        yPercent: -10,
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });

      // Generic reveal elements
      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 32,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true
          }
        });
      });

      // Letter lines staggered as visitor scrolls
      gsap.from('.letter-line', {
        y: 20,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '#letter-body',
          start: 'top 78%',
          once: true
        }
      });

      // Fireworks trigger when entering Finale
      ScrollTrigger.create({
        trigger: '#finale',
        start: 'top 65%',
        once: true,
        onEnter: () => {
          if (!finaleFired) {
            finaleFired = true;
            launchFireworksShow(6);
          }
        }
      });
    } else {
      // Fallback IntersectionObserver for Finale fireworks
      const finaleSection = document.getElementById('finale');
      if (finaleSection && 'IntersectionObserver' in window) {
        const obs = new IntersectionObserver((entries) => {
          if (entries[0].isIntersecting && !finaleFired) {
            finaleFired = true;
            launchFireworksShow(5);
            obs.disconnect();
          }
        }, { threshold: 0.35 });
        obs.observe(finaleSection);
      }
    }

    // Active navigation dot tracking
    const navDots = document.querySelectorAll('.nav-dot');
    const sections = document.querySelectorAll('main .section');
    if ('IntersectionObserver' in window) {
      const navObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute('id');
              navDots.forEach((dot) => {
                dot.classList.toggle('active', dot.dataset.section === id);
              });
            }
          });
        },
        { rootMargin: '-40% 0px -45% 0px' }
      );
      sections.forEach((sec) => navObs.observe(sec));
    }
  }

  // ========================================================================
  // 7. LIGHTBOX MODAL FOR PHOTO GALLERY
  // ========================================================================
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  let currentPhotoIndex = 0;

  function showLightboxPhoto(index) {
    currentPhotoIndex = (index + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    const item = GALLERY_ITEMS[currentPhotoIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxTitle.textContent = item.title;
    lightboxDesc.textContent = item.desc;
  }

  function openLightbox(index) {
    showLightboxPhoto(index);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('.memory-card').forEach((card) => {
    const idx = Number(card.dataset.index || 0);
    card.addEventListener('click', () => openLightbox(idx));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(idx);
      }
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', () => showLightboxPhoto(currentPhotoIndex - 1));
  lightboxNext.addEventListener('click', () => showLightboxPhoto(currentPhotoIndex + 1));
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Keyboard & touch swipe support
  window.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showLightboxPhoto(currentPhotoIndex - 1);
    if (e.key === 'ArrowRight') showLightboxPhoto(currentPhotoIndex + 1);
  });

  let touchStartX = 0;
  lightbox.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });
  lightbox.addEventListener('touchend', (e) => {
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(diff) > 45) {
      showLightboxPhoto(currentPhotoIndex + (diff < 0 ? 1 : -1));
    }
  }, { passive: true });

  // ========================================================================
  // 8. INTERACTIVE 3D SURPRISE GIFT
  // ========================================================================
  const giftBox = document.getElementById('gift-box');
  const giftMessageCard = document.getElementById('gift-message-card');
  const giftInstruction = document.getElementById('gift-instruction');
  let giftOpened = false;

  giftBox.addEventListener('click', () => {
    if (giftOpened) return;
    giftOpened = true;

    giftBox.classList.add('is-open');
    giftBox.setAttribute('aria-expanded', 'true');
    giftMessageCard.classList.add('revealed');
    giftMessageCard.setAttribute('aria-hidden', 'false');
    giftInstruction.textContent = 'A little reminder, just for you.';

    const rect = giftBox.getBoundingClientRect();
    spawnConfettiBurst(rect.left + rect.width / 2, rect.top + rect.height * 0.35, isMobile() ? 50 : 90);
  });

  // ========================================================================
  // 9. INTERACTIVE BIRTHDAY CAKE & MICROPHONE BLOW-OUT
  // ========================================================================
  const candles = Array.from(document.querySelectorAll('.candle'));
  const blowBtn = document.getElementById('blow-btn');
  const micBtn = document.getElementById('mic-btn');
  const relightBtn = document.getElementById('relight-btn');
  const cakeWishBanner = document.getElementById('cake-wish-banner');
  const cakeStatusText = document.getElementById('cake-status-text');

  let micStream = null;
  let micRaf = null;
  let micActive = false;

  function stopMicListener() {
    micActive = false;
    cancelAnimationFrame(micRaf);
    if (micStream) {
      micStream.getTracks().forEach((t) => t.stop());
      micStream = null;
    }
    micBtn.textContent = 'Use Microphone';
  }

  function checkAllCandlesOut() {
    const remaining = candles.filter((c) => !c.classList.contains('out'));
    if (remaining.length === 0) {
      stopMicListener();
      blowBtn.classList.add('hidden');
      micBtn.classList.add('hidden');
      relightBtn.classList.remove('hidden');
      cakeWishBanner.textContent = 'Wish made! May every dream in your heart come true, Preeti.';
      cakeStatusText.textContent = 'All candles extinguished — happy birthday!';

      const cakeRect = document.getElementById('cake-3d').getBoundingClientRect();
      spawnConfettiBurst(cakeRect.left + cakeRect.width / 2, cakeRect.top + 30, isMobile() ? 55 : 95);
    }
  }

  function extinguishCandle(candle) {
    if (candle.classList.contains('out')) return;
    candle.classList.add('out');
    const num = candle.dataset.candle;
    candle.setAttribute('aria-label', `Candle ${num}, extinguished.`);
    checkAllCandlesOut();
  }

  candles.forEach((candle) => {
    candle.addEventListener('click', () => extinguishCandle(candle));
  });

  blowBtn.addEventListener('click', () => {
    candles.forEach((candle, idx) => {
      setTimeout(() => extinguishCandle(candle), idx * 120);
    });
  });

  relightBtn.addEventListener('click', () => {
    candles.forEach((candle) => {
      candle.classList.remove('out');
      const num = candle.dataset.candle;
      candle.setAttribute('aria-label', `Candle ${num}, lit. Click to blow out.`);
    });
    cakeWishBanner.textContent = '';
    cakeStatusText.textContent = 'Close your eyes, make a wish, and tap each candle—or use your microphone to blow them out.';
    blowBtn.classList.remove('hidden');
    micBtn.classList.remove('hidden');
    relightBtn.classList.add('hidden');
  });

  micBtn.addEventListener('click', async () => {
    if (micActive) {
      stopMicListener();
      return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      cakeStatusText.textContent = 'Microphone is unavailable here — tap "Blow out the candles" instead.';
      return;
    }

    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const audioCtx = new AudioCtx();
      const source = audioCtx.createMediaStreamSource(micStream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      micActive = true;
      micBtn.textContent = 'Listening... Blow!';
      cakeStatusText.textContent = 'Blow gently toward your microphone to extinguish the candles!';

      const monitorBlow = () => {
        if (!micActive) {
          audioCtx.close().catch(() => {});
          return;
        }
        analyser.getByteFrequencyData(dataArray);
        let sum = 0;
        for (let i = 0; i < dataArray.length; i++) sum += dataArray[i];
        const avg = sum / dataArray.length;

        if (avg > 44) {
          const lit = candles.filter((c) => !c.classList.contains('out'));
          if (lit.length > 0) {
            extinguishCandle(lit[0]);
          }
        }
        micRaf = requestAnimationFrame(monitorBlow);
      };
      monitorBlow();
    } catch {
      cakeStatusText.textContent = 'Microphone permission was not granted — you can tap the candles or use the button below.';
    }
  });

  // ========================================================================
  // 10. GRAND FINALE FIREWORKS BUTTON
  // ========================================================================
  const fireworksBtn = document.getElementById('fireworks-btn');
  if (fireworksBtn) {
    fireworksBtn.addEventListener('click', () => {
      launchFireworksShow(7);
      spawnConfettiBurst(window.innerWidth / 2, window.innerHeight * 0.5, isMobile() ? 40 : 75);
    });
  }

  // Start intro sequence on load
  runIntroSequence();
})();
