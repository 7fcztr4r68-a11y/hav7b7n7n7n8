document.addEventListener('DOMContentLoaded', () => {
  /* ==========================================================================
     1. МАСШТАБИРОВАНИЕ ЕДИНОЙ СЦЕНЫ 1728 × 1117 PX (CONTAIN)
     ========================================================================== */
  const DESIGN_WIDTH = 1728;
  const DESIGN_HEIGHT = 1117;
  const stageEl = document.getElementById('stage');
  const preloaderInnerEl = document.getElementById('preloaderInner');

  function updateStageScale() {
    const scale = Math.min(
      window.innerWidth / DESIGN_WIDTH,
      window.innerHeight / DESIGN_HEIGHT
    );
    if (stageEl) {
      stageEl.style.transform = `scale(${scale})`;
    }
    if (preloaderInnerEl) {
      preloaderInnerEl.style.transform = `scale(${scale})`;
    }
  }

  updateStageScale();
  window.addEventListener('resize', updateStageScale);

  /* ==========================================================================
     2. ПРЕЛОАД КАРТИНОК И ШРИФТОВ
     ========================================================================== */
  const IMAGE_ASSETS = [
    'img/bigcoffee.png',
    'img/logo.png',
    'img/bean1.png',
    'img/bean2.png',
    'img/bean3.png',
    'img/bean4.png',
    'img/2bg.png',
    'img/3bg.png',
    'img/hand.png',
    'img/coffee.png',
    'img/vectorleft.svg',
    'img/vectorright.svg',
    'img/porsche.png',
    'img/macan.png',
    'img/airport.png',
    'img/la.png',
    'img/brutto.png',
    'img/erewhon.png'
  ];

  function preloadAllAssets(onProgress) {
    let loaded = 0;
    const total = IMAGE_ASSETS.length + 1;

    const tick = () => {
      loaded += 1;
      onProgress(Math.min(100, Math.round((loaded / total) * 100)));
    };

    const imagePromises = IMAGE_ASSETS.map(
      (src) =>
        new Promise((resolve) => {
          const img = new Image();
          img.onload = () => {
            tick();
            resolve();
          };
          img.onerror = () => {
            tick();
            resolve();
          };
          img.src = src;
        })
    );

    const fontPromise = (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => {
      tick();
    });

    const timeoutPromise = new Promise((resolve) => setTimeout(resolve, 1800));
    return Promise.race([Promise.all([...imagePromises, fontPromise]), timeoutPromise]);
  }

  /* ==========================================================================
     3. КОНФИГУРАЦИЯ ЗЁРЕН (BEAN 1–4) ДЛЯ ВСЕХ 5 СТРАНИЦ
        Координаты x, y, w в дизайн-пикселях сцены 1728 × 1117 px
     ========================================================================== */
  const BEAN_CONFIGS = {
    // Страница 1
    0: [
      { id: '#bean-1', x: -205, y: 560, w: 300, rot: 14,  blur: 7,   z: 25, opacity: 1 },
      { id: '#bean-2', x: 185,  y: 125, w: 88,  rot: -18, blur: 0,   z: 25, opacity: 1 },
      { id: '#bean-3', x: 1495, y: 895, w: 175, rot: -16, blur: 0.5, z: 25, opacity: 1 },
      { id: '#bean-4', x: 1445, y: 120, w: 82,  rot: 34,  blur: 1.5, z: 5,  opacity: 0.85 }
    ],
    // Страница 2
    1: [
      { id: '#bean-1', x: 1480, y: 470, w: 330, rot: -8,  blur: 7,   z: 25, opacity: 1 },
      { id: '#bean-2', x: 1125, y: 235, w: 165, rot: -32, blur: 0,   z: 25, opacity: 1 },
      { id: '#bean-3', x: 165,  y: 940, w: 88,  rot: 18,  blur: 0,   z: 25, opacity: 1 },
      { id: '#bean-4', x: 1455, y: 105, w: 80,  rot: 42,  blur: 2.5, z: 12, opacity: 0.65 }
    ],
    // Страница 3
    2: [
      { id: '#bean-1', x: 1475, y: -15, w: 230, rot: 32,  blur: 3.5, z: 25, opacity: 1 },
      { id: '#bean-2', x: 205,  y: 235, w: 72,  rot: -14, blur: 0,   z: 25, opacity: 1 },
      { id: '#bean-3', x: 1465, y: 815, w: 78,  rot: -36, blur: 0,   z: 25, opacity: 1 },
      { id: '#bean-4', x: 405,  y: 925, w: 96,  rot: 22,  blur: 1,   z: 10, opacity: 0.8 }
    ],
    // Страница 4
    3: [
      { id: '#bean-1', x: 1475, y: -15, w: 230, rot: 32,  blur: 3.5, z: 25, opacity: 1 },
      { id: '#bean-2', x: 205,  y: 215, w: 72,  rot: -14, blur: 0,   z: 25, opacity: 1 },
      { id: '#bean-3', x: 1465, y: 920, w: 78,  rot: -36, blur: 0,   z: 25, opacity: 1 },
      { id: '#bean-4', x: 418,  y: 965, w: 145, rot: -15, blur: 0,   z: 25, opacity: 1 }
    ],
    // Страница 5
    4: [
      { id: '#bean-1', x: -55,  y: 560, w: 300, rot: 14,  blur: 7,   z: 25, opacity: 1 },
      { id: '#bean-2', x: 185,  y: 125, w: 88,  rot: -18, blur: 0,   z: 25, opacity: 1 },
      { id: '#bean-3', x: 1495, y: 895, w: 175, rot: -16, blur: 0.5, z: 25, opacity: 1 },
      { id: '#bean-4', x: 1445, y: 125, w: 82,  rot: 34,  blur: 0.5, z: 25, opacity: 1 }
    ]
  };

  /* ==========================================================================
     4. ПОЗИЦИИ СЛОТОВ ФОТОГРАФИЙ НА СТРАНИЦАХ 3 И 4 (В ДИЗАЙН-ПИКСЕЛЯХ)
     ========================================================================== */
  const PHOTO_LAYOUT = {
    page3: {
      left:   { x: 285,  y: 585, rot: -5.5 },
      center: { x: 682,  y: 555, rot: 2.2 },
      right:  { x: 1068, y: 605, rot: 9.5 }
    },
    page4: {
      left:   { x: 285,  y: 135, rot: 4.2 },
      center: { x: 682,  y: 102, rot: -3.2 },
      right:  { x: 1068, y: 145, rot: 5.0 }
    }
  };

  /* ==========================================================================
     5. ОРГАНИЧЕСКАЯ ЛЕВИТАЦИЯ И ПАРАЛЛАКС ЗЁРЕН В ДИЗАЙН-ПИКСЕЛЯХ
     ========================================================================== */
  function initBeanIdleAndParallax() {
    const innerBeans = document.querySelectorAll('.bean-inner');
    const parallaxBeans = document.querySelectorAll('.bean-parallax');

    innerBeans.forEach((el, idx) => {
      gsap.to(el, {
        y: idx % 2 === 0 ? -12 : 12,
        x: idx % 2 === 0 ? 7 : -7,
        rotation: idx % 2 === 0 ? 5 : -5,
        duration: 2.8 + idx * 0.45,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    });

    window.addEventListener('mousemove', (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;

      parallaxBeans.forEach((el, idx) => {
        const depth = (idx + 1) * 6;
        gsap.to(el, {
          x: nx * depth,
          y: ny * depth,
          duration: 0.9,
          ease: 'power2.out',
          overwrite: 'auto'
        });
      });
    });
  }

  function animateBeansTo(pageIdx, immediate = false) {
    const list = BEAN_CONFIGS[pageIdx];

    list.forEach((cfg, idx) => {
      const el = document.querySelector(cfg.id);
      if (!el) return;

      el.style.zIndex = cfg.z;

      const props = {
        x: cfg.x,
        y: cfg.y,
        width: cfg.w,
        rotation: cfg.rot,
        opacity: cfg.opacity,
        filter: `blur(${cfg.blur}px)`
      };

      if (immediate) {
        gsap.set(el, props);
      } else {
        gsap.to(el, {
          ...props,
          duration: 1.15,
          delay: idx * 0.04,
          ease: 'expo.out',
          overwrite: true
        });
      }
    });
  }

  /* ==========================================================================
     6. ФОНОВЫЕ ПЕРЕХОДЫ (CROSSFADE + BLUR МЕЖДУ 1↔2 И 2↔3)
     ========================================================================== */
  function getBgGroup(pageIdx) {
    if (pageIdx === 0) return 1;
    if (pageIdx === 1) return 2;
    return 3; // Страницы 3, 4, 5 используют 3bg.png
  }

  function transitionBackground(fromPage, toPage, immediate = false) {
    const fromGroup = getBgGroup(fromPage);
    const toGroup = getBgGroup(toPage);

    const allBgs = [
      document.getElementById('bg-1'),
      document.getElementById('bg-2'),
      document.getElementById('bg-3')
    ];

    if (immediate) {
      allBgs.forEach((bg, i) => {
        const active = i + 1 === toGroup;
        gsap.set(bg, {
          opacity: active ? 1 : 0,
          filter: active ? 'blur(0px)' : 'blur(24px)',
          scale: active ? 1 : 1.04
        });
      });
      return;
    }

    if (fromGroup === toGroup) return;

    const outgoing = document.getElementById(`bg-${fromGroup}`);
    const incoming = document.getElementById(`bg-${toGroup}`);

    gsap.killTweensOf([outgoing, incoming]);

    gsap.set(incoming, {
      opacity: 0,
      filter: 'blur(26px)',
      scale: 1.05
    });

    gsap.to(outgoing, {
      opacity: 0,
      filter: 'blur(26px)',
      scale: 1.05,
      duration: 0.95,
      ease: 'power3.inOut'
    });

    gsap.to(incoming, {
      opacity: 1,
      filter: 'blur(0px)',
      scale: 1,
      duration: 1.05,
      ease: 'power3.out'
    });
  }

  /* ==========================================================================
     7. ПОСИМВОЛЬНАЯ ПЕЧАТЬ И СТИРАНИЕ ТЕКСТА (СТР. 3 И 4)
     ========================================================================== */
  let activeTypeTimers = [];

  function clearTypeTimers() {
    activeTypeTimers.forEach((id) => clearTimeout(id));
    activeTypeTimers = [];
  }

  function typeText(el, fullText, charDelay = 30) {
    return new Promise((resolve) => {
      el.textContent = '';
      let i = 0;

      const step = () => {
        if (i <= fullText.length) {
          el.textContent = fullText.slice(0, i);
          i += 1;
          const timerId = setTimeout(step, charDelay);
          activeTypeTimers.push(timerId);
        } else {
          resolve();
        }
      };
      step();
    });
  }

  function eraseText(el, charDelay = 16) {
    return new Promise((resolve) => {
      let current = el.textContent || '';

      const step = () => {
        if (current.length > 0) {
          current = current.slice(0, -1);
          el.textContent = current;
          const timerId = setTimeout(step, charDelay);
          activeTypeTimers.push(timerId);
        } else {
          resolve();
        }
      };
      step();
    });
  }

  /* ==========================================================================
     8. АНИМАЦИИ КАЖДОЙ СТРАНИЦЫ (ВХОД И ВЫХОД В ОБЕ СТОРОНЫ)
     ========================================================================== */
  const pages = {
    0: document.getElementById('page-1'),
    1: document.getElementById('page-2'),
    2: document.getElementById('page-3-4'),
    3: document.getElementById('page-3-4'),
    4: document.getElementById('page-5')
  };

  function setPageVisibility(activeIdx) {
    Object.entries(pages).forEach(([idxStr, el]) => {
      const idx = Number(idxStr);
      const shouldShow =
        idx === activeIdx ||
        (activeIdx === 2 && idx === 3) ||
        (activeIdx === 3 && idx === 2);
      el.classList.toggle('is-active', shouldShow);
    });
  }

  // --- СТРАНИЦА 1 ---
  function enterPage1(tl) {
    pages[0].classList.add('is-active');

    const title = document.getElementById('p1Title');
    const cup = document.getElementById('p1BigCoffee');
    const menuItems = document.querySelectorAll('#p1Menu li');
    const bestBeans = document.getElementById('p1BestBeans');
    const lineSpans = document.querySelectorAll('#p1Lines span');

    gsap.set(title, { opacity: 0, y: 45, filter: 'blur(16px)' });
    gsap.set(cup, { opacity: 0, y: 65, scale: 0.94, filter: 'blur(12px)' });
    gsap.set(menuItems, { opacity: 0, y: 24, filter: 'blur(8px)' });
    gsap.set(bestBeans, { opacity: 0, y: 24, filter: 'blur(8px)' });
    gsap.set(lineSpans, { opacity: 0, y: 14 });

    tl.to(title, {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: 0.95,
      ease: 'expo.out'
    }, 0.05)
      .to(cup, {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: 'blur(0px)',
        duration: 1.05,
        ease: 'expo.out'
      }, 0.14)
      .to(menuItems, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.7,
        stagger: 0.045,
        ease: 'power3.out'
      }, 0.24)
      .to(bestBeans, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.7,
        ease: 'power3.out'
      }, 0.28)
      .to(lineSpans, {
        opacity: 1,
        y: 0,
        duration: 0.55,
        stagger: 0.018,
        ease: 'power2.out'
      }, 0.3);
  }

  function leavePage1(tl) {
    const title = document.getElementById('p1Title');
    const cup = document.getElementById('p1BigCoffee');
    const menuItems = document.querySelectorAll('#p1Menu li');
    const bestBeans = document.getElementById('p1BestBeans');
    const lineSpans = document.querySelectorAll('#p1Lines span');

    tl.to([title, cup, bestBeans], {
      opacity: 0,
      y: -45,
      filter: 'blur(14px)',
      duration: 0.6,
      ease: 'power3.in'
    }, 0)
      .to(menuItems, {
        opacity: 0,
        y: -25,
        filter: 'blur(8px)',
        duration: 0.5,
        stagger: 0.02,
        ease: 'power3.in'
      }, 0)
      .to(lineSpans, {
        opacity: 0,
        duration: 0.4,
        ease: 'power2.in'
      }, 0)
      .add(() => {
        pages[0].classList.remove('is-active');
      });
  }

  // --- СТРАНИЦА 2 ---
  function enterPage2(tl, fromIdx) {
    pages[1].classList.add('is-active');

    const hand = document.getElementById('p2Hand');
    const coffee = document.getElementById('p2Coffee');
    const content = document.getElementById('p2Content');
    const heading = document.getElementById('p2Heading');
    const dashes = document.getElementById('p2Dashes');
    const desc = document.getElementById('p2Desc');

    const handStartX = fromIdx > 1 ? -1150 : 1850;
    const handStartY = fromIdx > 1 ? -40 : -90;
    const handStartRot = fromIdx > 1 ? -22 : -4;

    const coffeeStartX = fromIdx > 1 ? 850 : -1550;
    const coffeeStartY = fromIdx > 1 ? 60 : 110;
    const coffeeStartRot = fromIdx > 1 ? 14 : -14;

    gsap.set(hand, {
      x: handStartX,
      y: handStartY,
      rotation: handStartRot,
      opacity: 0
    });

    gsap.set(coffee, {
      x: coffeeStartX,
      y: coffeeStartY,
      rotation: coffeeStartRot,
      opacity: 0
    });

    gsap.set(content, {
      x: -520,
      opacity: 0
    });

    gsap.set([heading, dashes, desc], {
      opacity: 0,
      y: 36,
      filter: 'blur(12px)'
    });

    tl.to(hand, {
      x: 0,
      y: 0,
      rotation: 13,
      opacity: 1,
      duration: 1.15,
      ease: 'expo.out'
    }, 0.08)
      .to(coffee, {
        x: 0,
        y: 0,
        rotation: 0,
        opacity: 1,
        duration: 1.15,
        ease: 'expo.out'
      }, 0.12)
      .to(content, {
        x: 0,
        opacity: 1,
        duration: 1.05,
        ease: 'expo.out'
      }, 0.16)
      .to([heading, dashes, desc], {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.85,
        stagger: 0.09,
        ease: 'power3.out'
      }, 0.22);
  }

  function leavePage2(tl, toIdx) {
    const hand = document.getElementById('p2Hand');
    const coffee = document.getElementById('p2Coffee');
    const content = document.getElementById('p2Content');
    const heading = document.getElementById('p2Heading');
    const dashes = document.getElementById('p2Dashes');
    const desc = document.getElementById('p2Desc');

    const handExitX = toIdx >= 2 ? -1150 : 1850;
    const coffeeExitX = toIdx >= 2 ? 850 : -1550;

    tl.to(hand, {
      x: handExitX,
      y: -30,
      rotation: toIdx >= 2 ? -20 : -5,
      opacity: 0,
      duration: 0.85,
      ease: 'power3.inOut'
    }, 0)
      .to(coffee, {
        x: coffeeExitX,
        y: 45,
        rotation: toIdx >= 2 ? 12 : -12,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.inOut'
      }, 0)
      .to(content, {
        x: -480,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.inOut'
      }, 0)
      .to([heading, dashes, desc], {
        opacity: 0,
        y: -24,
        filter: 'blur(10px)',
        duration: 0.55,
        stagger: 0.04,
        ease: 'power2.in'
      }, 0)
      .add(() => {
        pages[1].classList.remove('is-active');
      });
  }

  // --- СТРАНИЦА 3 ---
  function positionPhotos(mode, animate = true, fromBottom = false) {
    const layout = mode === 'page3' ? PHOTO_LAYOUT.page3 : PHOTO_LAYOUT.page4;

    const slots = [
      {
        el: document.getElementById('photoSlotLeft'),
        p3: document.getElementById('photoP3Left'),
        p4: document.getElementById('photoP4Left'),
        cfg: layout.left
      },
      {
        el: document.getElementById('photoSlotCenter'),
        p3: document.getElementById('photoP3Center'),
        p4: document.getElementById('photoP4Center'),
        cfg: layout.center
      },
      {
        el: document.getElementById('photoSlotRight'),
        p3: document.getElementById('photoP3Right'),
        p4: document.getElementById('photoP4Right'),
        cfg: layout.right
      }
    ];

    slots.forEach((slot, idx) => {
      if (fromBottom) {
        gsap.set(slot.el, {
          x: slot.cfg.x,
          y: 1180,
          rotation: slot.cfg.rot * 1.8,
          opacity: 0
        });
      }

      const targetProps = {
        x: slot.cfg.x,
        y: slot.cfg.y,
        rotation: slot.cfg.rot,
        opacity: 1
      };

      if (!animate) {
        gsap.set(slot.el, targetProps);
        gsap.set(slot.p3, { opacity: mode === 'page3' ? 1 : 0, filter: 'blur(0px)' });
        gsap.set(slot.p4, { opacity: mode === 'page4' ? 1 : 0, filter: 'blur(0px)' });
      } else {
        gsap.to(slot.el, {
          ...targetProps,
          duration: 1.05,
          delay: idx * 0.09,
          ease: 'expo.out',
          overwrite: true
        });

        gsap.to(slot.p3, {
          opacity: mode === 'page3' ? 1 : 0,
          filter: mode === 'page3' ? 'blur(0px)' : 'blur(6px)',
          duration: 0.75,
          delay: idx * 0.06,
          ease: 'power2.inOut',
          overwrite: true
        });

        gsap.to(slot.p4, {
          opacity: mode === 'page4' ? 1 : 0,
          filter: mode === 'page4' ? 'blur(0px)' : 'blur(6px)',
          duration: 0.75,
          delay: idx * 0.06,
          ease: 'power2.inOut',
          overwrite: true
        });
      }
    });
  }

  function enterPage3(tl, fromIdx) {
    clearTypeTimers();
    pages[2].classList.add('is-active');

    const vecLeft = document.getElementById('p3VectorLeft');
    const vecRight = document.getElementById('p3VectorRight');
    const p3Top = document.getElementById('p3TypeTop');
    const p3Bottom = document.getElementById('p3TypeBottom');
    const p4Text = document.getElementById('p4TypeText');

    gsap.set([vecLeft, vecRight], { opacity: 0, scale: 0.94 });
    tl.to([vecLeft, vecRight], {
      opacity: 1,
      scale: 1,
      duration: 0.95,
      ease: 'power3.out'
    }, 0.1);

    if (fromIdx === 3) {
      // Возврат со 4-й страницы на 3-ю
      positionPhotos('page3', true, false);
      tl.add(async () => {
        await eraseText(p4Text, 16);
        await typeText(p3Top, 'БОЛЬШИНСТВО', 28);
        await typeText(p3Bottom, 'выбрали нас', 28);
      }, 0.05);
    } else {
      // Переход со 2-й страницы (или сверху)
      p4Text.textContent = '';
      p3Top.textContent = '';
      p3Bottom.textContent = '';
      positionPhotos('page3', true, true);

      tl.add(async () => {
        await typeText(p3Top, 'БОЛЬШИНСТВО', 30);
        await typeText(p3Bottom, 'выбрали нас', 30);
      }, 0.15);
    }
  }

  function leavePage3ToOther(tl, toIdx) {
    clearTypeTimers();
    const vecLeft = document.getElementById('p3VectorLeft');
    const vecRight = document.getElementById('p3VectorRight');
    const p3Top = document.getElementById('p3TypeTop');
    const p3Bottom = document.getElementById('p3TypeBottom');
    const slots = ['#photoSlotLeft', '#photoSlotCenter', '#photoSlotRight'];

    tl.to([vecLeft, vecRight], {
      opacity: 0,
      duration: 0.5,
      ease: 'power2.in'
    }, 0)
      .to(slots, {
        y: toIdx < 2 ? 1180 : -450,
        opacity: 0,
        duration: 0.65,
        stagger: 0.05,
        ease: 'power3.in'
      }, 0)
      .to([p3Top, p3Bottom], {
        opacity: 0,
        duration: 0.45,
        ease: 'power2.in'
      }, 0)
      .add(() => {
        p3Top.textContent = '';
        p3Bottom.textContent = '';
        gsap.set([p3Top, p3Bottom], { opacity: 1 });
        pages[2].classList.remove('is-active');
      });
  }

  // --- СТРАНИЦА 4 ---
  function enterPage4(tl, fromIdx) {
    clearTypeTimers();
    pages[3].classList.add('is-active');

    const vecLeft = document.getElementById('p3VectorLeft');
    const vecRight = document.getElementById('p3VectorRight');
    const p3Top = document.getElementById('p3TypeTop');
    const p3Bottom = document.getElementById('p3TypeBottom');
    const p4Text = document.getElementById('p4TypeText');

    gsap.to([vecLeft, vecRight], {
      opacity: 0,
      duration: 0.65,
      ease: 'power2.out'
    });

    if (fromIdx === 2) {
      // Переход с 3-й на 4-ю
      positionPhotos('page4', true, false);
      tl.add(async () => {
        await eraseText(p3Bottom, 15);
        await eraseText(p3Top, 15);
        await typeText(p4Text, 'А ТЫЫЫЫ?', 34);
      }, 0.05);
    } else {
      // Возврат с 5-й страницы на 4-ю
      p3Top.textContent = '';
      p3Bottom.textContent = '';
      p4Text.textContent = '';

      const slots = ['#photoSlotLeft', '#photoSlotCenter', '#photoSlotRight'];
      gsap.set(slots, { y: -380, opacity: 0 });
      positionPhotos('page4', true, false);

      tl.add(async () => {
        await typeText(p4Text, 'А ТЫЫЫЫ?', 32);
      }, 0.15);
    }
  }

  function leavePage4To5(tl) {
    clearTypeTimers();
    const p4Text = document.getElementById('p4TypeText');
    const slots = ['#photoSlotLeft', '#photoSlotCenter', '#photoSlotRight'];

    tl.to(slots, {
      y: -420,
      opacity: 0,
      filter: 'blur(10px)',
      duration: 0.65,
      stagger: 0.05,
      ease: 'power3.in'
    }, 0)
      .to(p4Text, {
        opacity: 0,
        y: -30,
        filter: 'blur(10px)',
        duration: 0.5,
        ease: 'power2.in'
      }, 0)
      .add(() => {
        p4Text.textContent = '';
        gsap.set(p4Text, { opacity: 1, y: 0, filter: 'blur(0px)' });
        gsap.set(slots, { filter: 'blur(0px)' });
        pages[3].classList.remove('is-active');
      });
  }

  // --- СТРАНИЦА 5 ---
  function enterPage5(tl) {
    pages[4].classList.add('is-active');

    const streetLabel = document.getElementById('p5StreetLabel');
    const address = document.getElementById('p5Address');
    const findUs = document.getElementById('p5FindUs');
    const navBtns = document.querySelectorAll('#p5BottomNav .p5-nav-btn');

    gsap.set([streetLabel, address, findUs], {
      opacity: 0,
      y: 42,
      filter: 'blur(14px)'
    });

    gsap.set(navBtns, {
      opacity: 0,
      y: 26,
      filter: 'blur(10px)'
    });

    tl.to(streetLabel, {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: 0.8,
      ease: 'expo.out'
    }, 0.1)
      .to(address, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.95,
        ease: 'expo.out'
      }, 0.18)
      .to(findUs, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.8,
        ease: 'expo.out'
      }, 0.28)
      .to(navBtns, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.75,
        stagger: 0.06,
        ease: 'expo.out',
        clearProps: 'transform'
      }, 0.36);
  }

  function leavePage5(tl) {
    const streetLabel = document.getElementById('p5StreetLabel');
    const address = document.getElementById('p5Address');
    const findUs = document.getElementById('p5FindUs');
    const navBtns = document.querySelectorAll('#p5BottomNav .p5-nav-btn');

    tl.to([streetLabel, address, findUs, ...navBtns], {
      opacity: 0,
      y: 40,
      filter: 'blur(12px)',
      duration: 0.55,
      stagger: 0.03,
      ease: 'power3.in'
    }, 0)
      .add(() => {
        pages[4].classList.remove('is-active');
      });
  }

  /* ==========================================================================
     9. КОНТРОЛЛЕР ПЕРЕКЛЮЧЕНИЯ СТРАНИЦ (FULLPAGE SCROLL)
     ========================================================================== */
  const TOTAL_PAGES = 5;
  let currentPage = 0;
  let isTransitioning = false;

  function goToPage(nextPage) {
    if (isTransitioning) return;
    if (nextPage < 0 || nextPage >= TOTAL_PAGES) return;
    if (nextPage === currentPage) return;

    isTransitioning = true;
    const prevPage = currentPage;
    currentPage = nextPage;

    // 1. Фон и зёрна переходят параллельно
    transitionBackground(prevPage, nextPage, false);
    animateBeansTo(nextPage, false);

    // 2. Сценарий ухода предыдущей страницы и появления новой
    const tl = gsap.timeline({
      onComplete: () => {
        isTransitioning = false;
      }
    });

    // Уход с предыдущей
    if (prevPage === 0) {
      leavePage1(tl);
    } else if (prevPage === 1) {
      leavePage2(tl, nextPage);
    } else if (prevPage === 2 && nextPage !== 3) {
      leavePage3ToOther(tl, nextPage);
    } else if (prevPage === 3 && nextPage === 4) {
      leavePage4To5(tl);
    } else if (prevPage === 3 && nextPage < 2) {
      leavePage4To5(tl);
    } else if (prevPage === 4) {
      leavePage5(tl);
    }

    // Вход на новую
    const enterOffset = prevPage === 2 && nextPage === 3 ? 0 : prevPage === 3 && nextPage === 2 ? 0 : 0.35;

    if (nextPage === 0) {
      enterPage1(tl.addLabel('enter', enterOffset));
    } else if (nextPage === 1) {
      enterPage2(tl, prevPage);
    } else if (nextPage === 2) {
      enterPage3(tl, prevPage);
    } else if (nextPage === 3) {
      enterPage4(tl, prevPage);
    } else if (nextPage === 4) {
      enterPage5(tl);
    }

    // Гарантированная разблокировка после завершения самой длинной анимации
    gsap.delayedCall(1.2, () => {
      isTransitioning = false;
    });
  }

  /* ==========================================================================
     10. ОБРАБОТЧИКИ КОЛЕСА МЫШИ, ТАЧПАДА, КЛАВИАТУРЫ И СВАЙПОВ
     ========================================================================== */
  let lastWheelTime = 0;

  window.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      if (isTransitioning) return;

      const now = Date.now();
      if (now - lastWheelTime < 450) return;
      if (Math.abs(e.deltaY) < 12) return;

      lastWheelTime = now;
      if (e.deltaY > 0) {
        goToPage(currentPage + 1);
      } else {
        goToPage(currentPage - 1);
      }
    },
    { passive: false }
  );

  window.addEventListener('keydown', (e) => {
    if (isTransitioning) return;

    if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
      e.preventDefault();
      goToPage(currentPage + 1);
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      e.preventDefault();
      goToPage(currentPage - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      goToPage(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goToPage(TOTAL_PAGES - 1);
    }
  });

  let touchStartY = 0;
  window.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches && e.touches.length > 0) {
        touchStartY = e.touches[0].clientY;
      }
    },
    { passive: true }
  );

  window.addEventListener(
    'touchend',
    (e) => {
      if (isTransitioning) return;
      if (!e.changedTouches || e.changedTouches.length === 0) return;

      const deltaY = touchStartY - e.changedTouches[0].clientY;
      if (Math.abs(deltaY) < 40) return;

      if (deltaY > 0) {
        goToPage(currentPage + 1);
      } else {
        goToPage(currentPage - 1);
      }
    },
    { passive: true }
  );

  // Клик по верхнему логотипу возвращает на 1-ю страницу
  document.getElementById('logoHomeBtn').addEventListener('click', () => {
    if (currentPage !== 0 && !isTransitioning) {
      goToPage(0);
    }
  });

  /* ==========================================================================
     11. ЗАПУСК И ПЕРВОНАЧАЛЬНАЯ ИНИЦИАЛИЗАЦИЯ
     ========================================================================== */
  const preloader = document.getElementById('preloader');
  const preloaderFill = document.getElementById('preloaderFill');

  preloadAllAssets((percent) => {
    if (preloaderFill) preloaderFill.style.width = `${percent}%`;
  }).then(() => {
    updateStageScale();
    setPageVisibility(0);
    transitionBackground(0, 0, true);
    animateBeansTo(0, true);
    initBeanIdleAndParallax();

    const startTl = gsap.timeline();
    enterPage1(startTl);

    gsap.to(preloader, {
      opacity: 0,
      duration: 0.55,
      ease: 'power2.out',
      onComplete: () => {
        preloader.style.display = 'none';
      }
    });
  });
});