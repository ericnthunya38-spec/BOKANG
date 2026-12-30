(() => {
  'use strict';

  /* =========================================================
     CURATED PHOTOS OF BOKANG
     ========================================================= */
  const PHOTOS = [
    { src: 'assets/photos/photo-01.jpg', pos: 'center 22%', caption: 'Golden warmth & timeless grace' },
    { src: 'assets/photos/photo-02.jpg', pos: 'center 20%', caption: 'Soft blush & quiet confidence' },
    { src: 'assets/photos/photo-03.jpg', pos: 'center 52%', caption: 'Under open skies' },
    { src: 'assets/photos/photo-04.jpg', pos: 'center 22%', caption: 'Mountain air & bright pink' },
    { src: 'assets/photos/photo-05.jpg', pos: 'center 20%', caption: 'Classic monochrome' },
    { src: 'assets/photos/photo-06.jpg', pos: 'center 20%', caption: 'Peace & effortless charm' },
    { src: 'assets/photos/photo-07.jpg', pos: 'center 25%', caption: 'Sunny afternoon glow' },
    { src: 'assets/photos/photo-08.jpg', pos: 'center 20%', caption: 'Quiet strength' },
    { src: 'assets/photos/photo-09.jpg', pos: 'center 15%', caption: 'Bold style, unforgettable energy' },
    { src: 'assets/photos/photo-10.jpg', pos: 'center 20%', caption: 'Playful moments' },
    { src: 'assets/photos/photo-11.jpg', pos: 'center 24%', caption: 'Music on, world off' },
    { src: 'assets/photos/photo-12.jpg', pos: 'center 22%', caption: 'Sweet memories' },
    { src: 'assets/photos/photo-13.jpg', pos: 'center 22%', caption: 'Lighthearted & bright' },
    { src: 'assets/photos/photo-14.jpg', pos: 'center 30%', caption: 'Candid moments' },
    { src: 'assets/photos/photo-15.jpg', pos: 'center 20%', caption: 'Always standing tall' }
  ];

  /* Curated Memory Book Spreads (matching the reference open-book card + photo spreads) */
  const BOOK_SPREADS = [
    {
      message:
        'Not every person we meet is meant to walk the entire journey with us. But some people leave memories that time cannot erase, and some chapters remain meaningful even after they end.',
      layout: 'pair',
      photos: [PHOTOS[0], PHOTOS[1]]
    },
    {
      message:
        'Time moves really quickly, yet every bright sky and warm smile you carry still shines just as effortlessly.',
      layout: 'pair',
      photos: [PHOTOS[2], PHOTOS[3]]
    },
    {
      message:
        'Some moments stay timeless quiet confidence, easy laughter, and memories that always feel gentle to look back on.',
      layout: 'pair',
      photos: [PHOTOS[4], PHOTOS[5]]
    },
    {
      message:
        'Happy 16th birthday, Bokang. May this chapter bring you peace, joy, and every beautiful thing ahead.',
      layout: 'pair',
      photos: [PHOTOS[6], PHOTOS[8]]
    },
    {
      message:
        'Every laugh, every candid frame, every little memory kept safely here for you before your letter.',
      layout: 'trio',
      photos: [PHOTOS[7], PHOTOS[10], PHOTOS[12]]
    }
  ];

  /* =========================================================
     DOM REFERENCES
     ========================================================= */
  const scenes = {
    envelope: document.getElementById('scene-envelope'),
    matrix: document.getElementById('scene-matrix'),
    introCard: document.getElementById('scene-intro-card'),
    book: document.getElementById('scene-book'),
    letter: document.getElementById('scene-letter'),
    finale: document.getElementById('scene-finale')
  };

  const starCanvas = document.getElementById('starfield-canvas');
  const floatingHeartsLayer = document.getElementById('floating-hearts-layer');
  const soundToggleBtn = document.getElementById('sound-toggle');

  const envelopeTrigger = document.getElementById('envelope-trigger');
  const envelopeSparkles = document.querySelector('.envelope-sparkles');

  const matrixCanvas = document.getElementById('matrix-rain-canvas');
  const particleCanvas = document.getElementById('particle-text-canvas');

  const chibiCat = document.getElementById('chibi-cat');
  const heartCoverCard = document.getElementById('heart-cover-card');

  const bookSpreadEl = document.getElementById('book-spread');
  const spreadMessageText = document.getElementById('spread-message-text');
  const photoSpreadFrame = document.getElementById('photo-spread-frame');
  const bookPrevBtn = document.getElementById('book-prev-btn');
  const bookNextBtn = document.getElementById('book-next-btn');
  const bookDotsEl = document.getElementById('book-dots');

  const letterParas = Array.from(document.querySelectorAll('.letter-para'));
  const toFinaleBtn = document.getElementById('to-finale-btn');

  const heartCollageStage = document.getElementById('heart-collage-stage');
  const finaleHeadline = document.querySelector('.finale-headline');
  const finaleSubtext = document.querySelector('.finale-subtext');
  const finaleActions = document.querySelector('.finale-actions');
  const revisitLetterBtn = document.getElementById('revisit-letter-btn');
  const replayAllBtn = document.getElementById('replay-all-btn');

  const lightbox = document.getElementById('photo-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  /* =========================================================
     STATE
     ========================================================= */
  let currentSpreadIndex = 0;
  let isTransitioningSpread = false;
  let matrixAnimationId = null;
  let particleAnimationId = null;
  let starfieldAnimationId = null;
  let heartsIntervalId = null;
  let letterTimers = [];
  let finaleTimers = [];
  let letterObserver = null;
  let hasOpenedEnvelope = false;

  const bgMusic = document.getElementById('bg-music');

  /* =========================================================
     REAL MP3 MUSIC PLAYER (Coldplay — "Magic")
     Looks for assets/audio/magic.mp3, falls back to magic.mp3
     ========================================================= */
  const ambientAudio = (() => {
    const CANDIDATES = ['assets/audio/magic.mp3', 'magic.mp3'];
    let candidateIdx = 0;
    let isMuted = false;
    let fadeTimer = null;

    if (bgMusic) {
      bgMusic.src = CANDIDATES[0];
      bgMusic.addEventListener('error', () => {
        candidateIdx += 1;
        if (candidateIdx < CANDIDATES.length) {
          bgMusic.src = CANDIDATES[candidateIdx];
          bgMusic.load();
        }
      });
    }

    function fadeInVolume(target = 0.85, durationMs = 350) {
      if (!bgMusic) return;
      if (fadeTimer) clearInterval(fadeTimer);
      bgMusic.volume = 0.35;
      const steps = 14;
      const stepMs = durationMs / steps;
      const delta = (target - 0.35) / steps;
      fadeTimer = setInterval(() => {
        if (!bgMusic || isMuted) {
          clearInterval(fadeTimer);
          return;
        }
        const next = Math.min(target, bgMusic.volume + delta);
        bgMusic.volume = next;
        if (next >= target) {
          clearInterval(fadeTimer);
        }
      }, stepMs);
    }

    function start() {
      if (!bgMusic) return;
      try {
        bgMusic.muted = isMuted;
        const wasPaused = bgMusic.paused;
        const playPromise = bgMusic.play();
        if (playPromise && typeof playPromise.then === 'function') {
          playPromise
            .then(() => {
              if (!isMuted && wasPaused) fadeInVolume(0.85, 350);
            })
            .catch(() => {
              // No magic.mp3 placed yet or playback blocked; fail silently with no synth
            });
        } else if (!isMuted && wasPaused) {
          fadeInVolume(0.85, 350);
        }
      } catch (_) {
        // Fail silently if no audio file is present
      }
    }

    function toggleMute() {
      isMuted = !isMuted;
      if (bgMusic) {
        bgMusic.muted = isMuted;
        if (!isMuted && bgMusic.paused) {
          bgMusic.play().catch(() => {});
        }
      }
      soundToggleBtn.classList.toggle('muted', isMuted);
      soundToggleBtn.setAttribute('aria-pressed', String(!isMuted));
    }

    return { start, toggleMute };
  })();

  soundToggleBtn.addEventListener('click', () => {
    ambientAudio.toggleMute();
  });

  /* =========================================================
     HELPER: SWITCH SCENE
     ========================================================= */
  function showScene(targetKey) {
    Object.entries(scenes).forEach(([key, el]) => {
      if (key === targetKey) {
        el.classList.add('active');
      } else {
        el.classList.remove('active');
      }
    });
  }

  /* =========================================================
     SCENE 1: ENVELOPE SPARKLES & INTERACTION
     ========================================================= */
  function populateEnvelopeSparkles() {
    envelopeSparkles.innerHTML = '';
    for (let i = 0; i < 24; i++) {
      const dot = document.createElement('span');
      dot.className = 'sparkle-dot';
      const size = 2 + Math.random() * 4;
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.left = `${Math.random() * 100}%`;
      dot.style.top = `${Math.random() * 100}%`;
      dot.style.setProperty('--dur', `${2.2 + Math.random() * 2.8}s`);
      dot.style.animationDelay = `${Math.random() * 2.5}s`;
      envelopeSparkles.appendChild(dot);
    }
  }

  envelopeTrigger.addEventListener('click', () => {
    if (hasOpenedEnvelope) return;
    hasOpenedEnvelope = true;
    envelopeTrigger.classList.add('opening');
    ambientAudio.start();
    soundToggleBtn.classList.remove('hidden');

    setTimeout(() => {
      startMatrixSequence();
    }, 1150);
  });

  /* =========================================================
     SCENE 2: PURPLE MATRIX RAIN + PARTICLE TEXT SEQUENCE
     ========================================================= */
  function startMatrixSequence() {
    showScene('matrix');

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;

    matrixCanvas.width = width * dpr;
    matrixCanvas.height = height * dpr;
    const mCtx = matrixCanvas.getContext('2d');
    mCtx.scale(dpr, dpr);

    particleCanvas.width = width * dpr;
    particleCanvas.height = height * dpr;
    const pCtx = particleCanvas.getContext('2d');
    pCtx.scale(dpr, dpr);

    // Falling purple matrix columns
    const fontSize = width < 480 ? 12 : 14;
    const columns = Math.ceil(width / fontSize);
    const drops = Array.from({ length: columns }, () => Math.random() * -40);
    const chars = 'HAPPYBIRTHDAYBOKANG16♥✧01★';

    let lastMatrixFrame = 0;
    function renderMatrix(ts) {
      if (ts - lastMatrixFrame > 36) {
        lastMatrixFrame = ts;
        mCtx.fillStyle = 'rgba(5, 3, 13, 0.14)';
        mCtx.fillRect(0, 0, width, height);
        mCtx.font = `600 ${fontSize}px monospace`;

        for (let i = 0; i < drops.length; i++) {
          const ch = chars[Math.floor(Math.random() * chars.length)];
          const x = i * fontSize;
          const y = drops[i] * fontSize;

          // Bright lavender tip, deep purple trail
          mCtx.fillStyle = Math.random() > 0.85 ? '#f3e8ff' : Math.random() > 0.4 ? '#a855f7' : '#7c3aed';
          mCtx.fillText(ch, x, y);

          if (y > height && Math.random() > 0.965) {
            drops[i] = 0;
          }
          drops[i] += 0.88;
        }
      }
      matrixAnimationId = requestAnimationFrame(renderMatrix);
    }
    matrixAnimationId = requestAnimationFrame(renderMatrix);

    // Particle-assembled text sequence matching the reference video
    const offscreen = document.createElement('canvas');
    offscreen.width = width;
    offscreen.height = height;
    const oCtx = offscreen.getContext('2d');

    const particles = [];
    const maxParticles = width < 480 ? 620 : 850;
    for (let i = 0; i < maxParticles; i++) {
      particles.push({
        x: width / 2 + (Math.random() - 0.5) * width * 0.8,
        y: height / 2 + (Math.random() - 0.5) * height * 0.6,
        tx: width / 2,
        ty: height / 2,
        vx: 0,
        vy: 0,
        size: width < 480 ? 2.4 : 2.9,
        alpha: 0
      });
    }

    function sampleShapeTargets(label, isHeart = false) {
      oCtx.clearRect(0, 0, width, height);
      oCtx.fillStyle = '#ffffff';
      oCtx.textAlign = 'center';
      oCtx.textBaseline = 'middle';

      if (isHeart) {
        const scale = Math.min(width, height) * 0.0085;
        oCtx.save();
        oCtx.translate(width / 2, height / 2);
        oCtx.beginPath();
        for (let t = 0; t <= Math.PI * 2; t += 0.04) {
          const hx = 16 * Math.pow(Math.sin(t), 3) * scale;
          const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * scale;
          if (t === 0) oCtx.moveTo(hx, hy);
          else oCtx.lineTo(hx, hy);
        }
        oCtx.closePath();
        oCtx.fill();
        oCtx.restore();
      } else {
        const baseSize = label.length <= 1 ? Math.min(width * 0.34, 150) : Math.min(width * 0.165, 92);
        oCtx.font = `900 ${Math.round(baseSize)}px ${getComputedStyle(document.body).fontFamily}`;
        // Shrink font slightly if wide word on narrow phone
        let fontPx = Math.round(baseSize);
        while (oCtx.measureText(label).width > width * 0.86 && fontPx > 28) {
          fontPx -= 3;
          oCtx.font = `900 ${fontPx}px ${getComputedStyle(document.body).fontFamily}`;
        }
        oCtx.fillText(label, width / 2, height / 2);
      }

      const imgData = oCtx.getImageData(0, 0, width, height).data;
      const points = [];
      const gap = width < 480 ? 4 : 5;
      for (let y = 0; y < height; y += gap) {
        for (let x = 0; x < width; x += gap) {
          const alpha = imgData[(y * width + x) * 4 + 3];
          if (alpha > 140) {
            points.push({ x, y });
          }
        }
      }

      // Shuffle points so transitions look organic
      for (let i = points.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [points[i], points[j]] = [points[j], points[i]];
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (i < points.length) {
          p.tx = points[i].x;
          p.ty = points[i].y;
          p.alpha = 1;
        } else {
          // Excess particles swirl softly around center
          const angle = Math.random() * Math.PI * 2;
          const radius = 60 + Math.random() * 140;
          p.tx = width / 2 + Math.cos(angle) * radius;
          p.ty = height / 2 + Math.sin(angle) * radius;
          p.alpha = 0;
        }
      }
    }

    function renderParticles() {
      pCtx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += (p.tx - p.x) * 0.17;
        p.y += (p.ty - p.y) * 0.17;

        if (p.alpha > 0.05) {
          pCtx.fillStyle = `rgba(255, 250, 255, ${0.92 * p.alpha})`;
          pCtx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
        }
      }
      particleAnimationId = requestAnimationFrame(renderParticles);
    }
    particleAnimationId = requestAnimationFrame(renderParticles);

    // Intentional, unhurried countdown + personalized greeting sequence
    const beats = [
      { text: '3', hold: 1100 },
      { text: '2', hold: 1100 },
      { text: '1', hold: 1100 },
      { text: 'HAPPY', hold: 1350 },
      { text: '16TH', hold: 1250 },
      { text: 'BIRTHDAY', hold: 1450 },
      { text: 'DEAR', hold: 1200 },
      { text: 'BOKANG', hold: 1650 },
      { text: 'HEART', isHeart: true, hold: 1750 }
    ];

    let elapsed = 220;
    beats.forEach((beat) => {
      setTimeout(() => {
        sampleShapeTargets(beat.text, Boolean(beat.isHeart));
      }, elapsed);
      elapsed += beat.hold;
    });

    setTimeout(() => {
      cancelAnimationFrame(matrixAnimationId);
      cancelAnimationFrame(particleAnimationId);
      startStarryIntroCard();
    }, elapsed + 260);
  }

  /* =========================================================
     STARRY NIGHT SKY + FLOATING TINY HEARTS (SCENES 3–6)
     ========================================================= */
  function startStarfield() {
    if (starfieldAnimationId) return;
    starCanvas.classList.add('visible');
    floatingHeartsLayer.classList.add('visible');

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;
    starCanvas.width = width * dpr;
    starCanvas.height = height * dpr;
    const ctx = starCanvas.getContext('2d');
    ctx.scale(dpr, dpr);

    const starCount = width < 480 ? 115 : 170;
    const stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.55 + Math.random() * 1.55,
      baseAlpha: 0.25 + Math.random() * 0.65,
      speed: 0.0012 + Math.random() * 0.003,
      phase: Math.random() * Math.PI * 2,
      driftY: 0.04 + Math.random() * 0.08
    }));

    function drawStars(ts) {
      ctx.fillStyle = '#050711';
      ctx.fillRect(0, 0, width, height);

      // Subtle deep nebula tint
      const grad = ctx.createRadialGradient(width * 0.5, height * 0.38, 20, width * 0.5, height * 0.5, Math.max(width, height) * 0.72);
      grad.addColorStop(0, 'rgba(56, 28, 78, 0.24)');
      grad.addColorStop(1, 'rgba(5, 7, 17, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      for (const s of stars) {
        s.y -= s.driftY;
        if (s.y < -4) {
          s.y = height + 4;
          s.x = Math.random() * width;
        }
        const twinkle = 0.55 + 0.45 * Math.sin(ts * s.speed + s.phase);
        ctx.fillStyle = `rgba(255, 248, 255, ${s.baseAlpha * twinkle})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      starfieldAnimationId = requestAnimationFrame(drawStars);
    }
    starfieldAnimationId = requestAnimationFrame(drawStars);

    // Gentle floating pink/red mini hearts matching the reference video
    if (!heartsIntervalId) {
      heartsIntervalId = setInterval(() => {
        if (!floatingHeartsLayer.classList.contains('visible')) return;
        const heart = document.createElement('span');
        heart.className = 'floating-mini-heart';
        heart.textContent = '♥';
        heart.style.left = `${6 + Math.random() * 88}%`;
        heart.style.fontSize = `${10 + Math.random() * 9}px`;
        heart.style.setProperty('--drift', `${(Math.random() - 0.5) * 48}px`);
        const dur = 5.5 + Math.random() * 4;
        heart.style.animationDuration = `${dur}s`;
        floatingHeartsLayer.appendChild(heart);
        setTimeout(() => heart.remove(), dur * 1000);
      }, 780);
    }

    window.addEventListener('resize', () => {
      width = window.innerWidth;
      height = window.innerHeight;
      starCanvas.width = width * dpr;
      starCanvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    });
  }

  /* =========================================================
     SCENE 3: CUTE CAT MASCOT -> CLOSED HEART-HANDS CARD
     ========================================================= */
  function startStarryIntroCard() {
    startStarfield();
    showScene('introCard');

    chibiCat.classList.remove('hidden', 'fading-out');
    heartCoverCard.classList.add('hidden');
    heartCoverCard.classList.remove('opening');

    setTimeout(() => {
      chibiCat.classList.add('fading-out');
      setTimeout(() => {
        chibiCat.classList.add('hidden');
        heartCoverCard.classList.remove('hidden');
      }, 520);
    }, 2400);
  }

  heartCoverCard.addEventListener('click', () => {
    if (heartCoverCard.classList.contains('opening')) return;
    heartCoverCard.classList.add('opening');
    setTimeout(() => {
      openMemoryBook(0);
    }, 580);
  });

  /* =========================================================
     SCENE 4: OPEN STARRY-NIGHT MEMORY BOOK
     ========================================================= */
  function renderBookDots() {
    bookDotsEl.innerHTML = '';
    BOOK_SPREADS.forEach((_, idx) => {
      const dot = document.createElement('span');
      dot.className = `book-dot${idx === currentSpreadIndex ? ' active' : ''}`;
      bookDotsEl.appendChild(dot);
    });
  }

  function renderSpreadContent(index) {
    const spread = BOOK_SPREADS[index];
    currentSpreadIndex = index;

    // Type/word-by-word reveal for the top message card
    spreadMessageText.innerHTML = '';
    const words = spread.message.split(' ');
    words.forEach((word, i) => {
      const span = document.createElement('span');
      span.className = 'reveal-word';
      span.textContent = word + (i < words.length - 1 ? ' ' : '');
      span.style.animationDelay = `${i * 45}ms`;
      spreadMessageText.appendChild(span);
    });

    // Photos below
    photoSpreadFrame.className = `photo-spread-frame layout-${spread.layout}`;
    photoSpreadFrame.innerHTML = '';

    spread.photos.forEach((photo, idx) => {
      const tile = document.createElement('div');
      tile.className = `spread-photo-tile${spread.layout === 'trio' && idx === 0 ? ' trio-main' : ''}`;
      const img = document.createElement('img');
      img.src = photo.src;
      img.alt = `Photograph of Bokang — ${photo.caption}`;
      img.style.objectPosition = photo.pos;
      img.loading = 'eager';
      tile.appendChild(img);
      tile.addEventListener('click', () => openLightbox(photo));
      photoSpreadFrame.appendChild(tile);
    });

    bookPrevBtn.disabled = index === 0;
    bookNextBtn.textContent = index === BOOK_SPREADS.length - 1 ? 'Read Letter →' : 'Next →';
    renderBookDots();
  }

  function openMemoryBook(startIndex = 0) {
    showScene('book');
    renderSpreadContent(startIndex);
    bookSpreadEl.classList.remove('flip-out-next', 'flip-out-prev');
    bookSpreadEl.classList.add('flip-in');
  }

  function turnBookPage(direction) {
    if (isTransitioningSpread) return;

    if (direction === 1 && currentSpreadIndex === BOOK_SPREADS.length - 1) {
      // Transition from book spreads into the Personal Letter
      isTransitioningSpread = true;
      bookSpreadEl.classList.remove('flip-in');
      bookSpreadEl.classList.add('flip-out-next');
      setTimeout(() => {
        isTransitioningSpread = false;
        openPersonalLetter();
      }, 480);
      return;
    }

    const nextIdx = currentSpreadIndex + direction;
    if (nextIdx < 0 || nextIdx >= BOOK_SPREADS.length) return;

    isTransitioningSpread = true;
    bookSpreadEl.classList.remove('flip-in');
    bookSpreadEl.classList.add(direction > 0 ? 'flip-out-next' : 'flip-out-prev');

    setTimeout(() => {
      renderSpreadContent(nextIdx);
      bookSpreadEl.classList.remove('flip-out-next', 'flip-out-prev');
      // Force reflow so flip-in replays cleanly
      void bookSpreadEl.offsetWidth;
      bookSpreadEl.classList.add('flip-in');
      setTimeout(() => {
        isTransitioningSpread = false;
      }, 520);
    }, 420);
  }

  bookPrevBtn.addEventListener('click', () => turnBookPage(-1));
  bookNextBtn.addEventListener('click', () => turnBookPage(1));

  // Touch swipe support for mobile page turning
  let touchStartX = 0;
  let touchStartY = 0;
  bookSpreadEl.addEventListener(
    'touchstart',
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
      touchStartY = e.changedTouches[0].clientY;
    },
    { passive: true }
  );
  bookSpreadEl.addEventListener(
    'touchend',
    (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        if (dx < 0) turnBookPage(1);
        else turnBookPage(-1);
      }
    },
    { passive: true }
  );

  /* =========================================================
     SCENE 5: PERSONAL BIRTHDAY LETTER
     ========================================================= */
  function clearTimers(list) {
    list.forEach((id) => clearTimeout(id));
    list.length = 0;
  }

  function openPersonalLetter() {
    clearTimers(letterTimers);
    if (letterObserver) {
      letterObserver.disconnect();
      letterObserver = null;
    }
    scenes.letter.scrollTop = 0;
    showScene('letter');

    letterParas.forEach((p) => p.classList.remove('revealed'));

    // Smooth gentle staggered reveal + immediate reveal on scroll into view
    letterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { root: scenes.letter, threshold: 0.12 }
    );

    letterParas.forEach((p, idx) => {
      letterObserver.observe(p);
      const t = setTimeout(() => {
        p.classList.add('revealed');
      }, 280 + idx * 520);
      letterTimers.push(t);
    });
  }

  toFinaleBtn.addEventListener('click', () => {
    startHeartFinale();
  });

  /* =========================================================
     SCENE 6: HEART-SHAPED PHOTO COLLAGE & FINAL MESSAGE
     ========================================================= */
  function buildHeartCoordinates(stageW, stageH) {
    // 16 outer heart perimeter tiles + 4 inner accent tiles = 20 lush tiles using all 15 photos
    const outerCount = 16;
    const scale = Math.min(stageW, stageH) * 0.0255;
    const coords = [];

    for (let i = 0; i < outerCount; i++) {
      // Shift start angle slightly so top cleft & bottom tip align symmetrically
      const t = (i / outerCount) * Math.PI * 2;
      const x = 16 * Math.pow(Math.sin(t), 3) * scale;
      const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * scale;
      coords.push({
        tx: x,
        ty: y - stageH * 0.03,
        rot: ((i % 2 === 0 ? 1 : -1) * (2 + (i % 4)))
      });
    }

    // 4 balanced inner fill tiles framing the heart interior like the reference
    const innerScale = scale * 0.52;
    const innerAngles = [0.85, 2.35, 3.95, 5.45];
    innerAngles.forEach((t, idx) => {
      const x = 16 * Math.pow(Math.sin(t), 3) * innerScale;
      const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * innerScale;
      coords.push({
        tx: x,
        ty: y - stageH * 0.03,
        rot: idx % 2 === 0 ? -4 : 4
      });
    });

    return coords;
  }

  function startHeartFinale() {
    clearTimers(finaleTimers);
    scenes.finale.scrollTop = 0;
    showScene('finale');

    heartCollageStage.innerHTML = '';
    heartCollageStage.classList.remove('pulse-active');
    finaleHeadline.classList.remove('visible');
    finaleSubtext.classList.remove('visible');
    finaleActions.classList.remove('visible');

    const rect = heartCollageStage.getBoundingClientRect();
    const stageW = rect.width || 330;
    const stageH = rect.height || 308;
    const tileSize = Math.round(Math.min(stageW, stageH) * 0.145);
    const coords = buildHeartCoordinates(stageW, stageH);

    // Ensure all 15 unique photos appear first, then 5 hero repeats for the 20-tile heart
    const heartPhotos = [
      ...PHOTOS,
      PHOTOS[0],
      PHOTOS[1],
      PHOTOS[3],
      PHOTOS[4],
      PHOTOS[6]
    ];

    const tiles = coords.map((pos, idx) => {
      const photo = heartPhotos[idx % heartPhotos.length];
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'heart-tile';
      tile.setAttribute('aria-label', `View photo of Bokang: ${photo.caption}`);
      tile.style.setProperty('--tile-size', `${tileSize}px`);
      tile.style.setProperty('--tx', `${pos.tx.toFixed(1)}px`);
      tile.style.setProperty('--ty', `${pos.ty.toFixed(1)}px`);
      tile.style.setProperty('--rot', `${pos.rot}deg`);
      tile.style.setProperty('--stack-rot', `${((idx % 5) - 2) * 3}deg`);
      tile.style.zIndex = String(10 + idx);

      const img = document.createElement('img');
      img.src = photo.src;
      img.alt = photo.caption;
      img.style.objectPosition = photo.pos;
      tile.appendChild(img);

      tile.addEventListener('click', () => openLightbox(photo));
      heartCollageStage.appendChild(tile);
      return tile;
    });

    // Step 1: Center stack appears (0.15s)
    finaleTimers.push(
      setTimeout(() => {
        tiles.forEach((tile) => tile.classList.add('stacked'));
      }, 150)
    );

    // Step 2: Photos fly outward one by one to form the heart (matching 0:48–0:51)
    tiles.forEach((tile, idx) => {
      finaleTimers.push(
        setTimeout(() => {
          tile.classList.remove('stacked');
          tile.classList.add('formed');
        }, 700 + idx * 105)
      );
    });

    const formationDoneAt = 700 + tiles.length * 105 + 650;

    // Step 3: Gentle heart pulse + display final birthday headline
    finaleTimers.push(
      setTimeout(() => {
        heartCollageStage.classList.add('pulse-active');
        finaleHeadline.classList.add('visible');
      }, formationDoneAt)
    );

    // Step 4: Reveal final closing sentence
    finaleTimers.push(
      setTimeout(() => {
        finaleSubtext.classList.add('visible');
      }, formationDoneAt + 900)
    );

    finaleTimers.push(
      setTimeout(() => {
        finaleActions.classList.add('visible');
      }, formationDoneAt + 1650)
    );
  }

  revisitLetterBtn.addEventListener('click', () => {
    openPersonalLetter();
  });

  replayAllBtn.addEventListener('click', () => {
    clearTimers(letterTimers);
    clearTimers(finaleTimers);
    hasOpenedEnvelope = false;
    envelopeTrigger.classList.remove('opening');
    starCanvas.classList.remove('visible');
    floatingHeartsLayer.classList.remove('visible');
    showScene('envelope');
  });

  /* =========================================================
     LIGHTBOX FOR FULL PHOTO VIEWING
     ========================================================= */
  function openLightbox(photo) {
    lightboxImg.src = photo.src;
    lightboxCaption.textContent = photo.caption;
    lightbox.classList.remove('hidden');
  }

  function closeLightbox() {
    lightbox.classList.add('hidden');
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  /* =========================================================
     INIT
     ========================================================= */
  populateEnvelopeSparkles();
})();
