(() => {
  'use strict';

  const TRANSLATIONS = {
    de: {
      pageTitle: 'Coffee&Cookies · Stresemannstr. 107, Berlin (Konzept-Demo)',
      skip: 'Direkt zu Adresse & Kontakt',
      demoBadge: 'Konzept-Demo',
      nav1: 'Ankommen',
      nav2: 'Erste Tasse',
      nav3: 'Etwas Süßes',
      nav4: 'Verweilen',
      nav5: 'Besuch',
      s1Title: 'Ankommen in der Stresemannstraße',
      s1Body: 'Herbstlaub auf dem Gehweg, dahinter die großen Fenster und warmes Licht. Ein ruhiger Schritt näher an die Tür.',
      s1Meta: 'Stresemannstr. 107 · 10963 Berlin',
      scrollCue: 'Scrollen zum Eintreten',
      s2Title: 'Die erste Tasse',
      s2Body: 'Dunkles Porzellan auf warmer Eiche. Feiner Milchschaum, frisch bezogen und ohne Eile serviert.',
      s3Title: 'Etwas Süßes dazu',
      s3Body: 'Neben der Tasse ein frischer Griff in die Auslage. Ein eigenes Cookie-Foto folgt, sobald die Auswahl bestätigt ist.',
      s3Note: 'Cookie-Foto & Gebäckauswahl: wird noch bestätigt',
      s4Title: 'Noch ein Moment am Tisch',
      s4Body: 'Kobaltblauer Samt, gesteppte Bänke, frische Rosen und warmes Licht aus den Bernsteinkugeln.',
      s5Title: 'Vorbeischauen',
      phoneLabel: 'Telefon',
      hoursLabel: 'Öffnungszeiten',
      menuLabel: 'Karte & Preise',
      tbc: 'wird noch bestätigt',
      ctaCall: 'Jetzt anrufen',
      ctaDirections: 'Route öffnen',
      ctaInstagram: 'Instagram',
      demoFootnote: 'Konzept-Demo · Entwurf auf Basis realer Café-Fotos. Fehlende Angaben sind mit „wird noch bestätigt“ markiert.',
      alt1: 'Außenansicht von Coffee&Cookies in der Stresemannstraße 107 im Herbst mit Schirmen und Bistrostühlen',
      alt2: 'Schwarze Espressotasse mit feiner Latte Art auf heller Eichentischplatte',
      alt2b: 'Nahaufnahme der Rosetta-Milchschaumzeichnung in der Tasse',
      alt3a: 'Kaffeetasse auf dem Holztisch',
      alt3b: 'Frische Becher mit Joghurt, Beeren und Granola sowie Sesambagel aus der Vitrine von Coffee&Cookies',
      alt4a: 'Innenraum mit weißer Ziegelwand, marineblau-goldenem Sechseckbild und warmen Pendelleuchten',
      alt4b: 'Sitzbereich mit kobaltblauen Samtsesseln, grauer Sitzbank, Rosen in weißen Vasen und Espressotasse',
      alt5: 'Schwarze Espressotasse und Wasserglas auf dem Holztisch mit roten Rosen im Hintergrund',
      altSeal: 'Coffee&Cookies Tassen-Emblem'
    },
    en: {
      pageTitle: 'Coffee&Cookies · Stresemannstr. 107, Berlin (Concept Demo)',
      skip: 'Skip to address & contact',
      demoBadge: 'Concept Demo',
      nav1: 'Arrive',
      nav2: 'First cup',
      nav3: 'Something sweet',
      nav4: 'Stay a while',
      nav5: 'Visit',
      s1Title: 'Arrive on Stresemannstraße',
      s1Body: 'Autumn leaves along the pavement, tall windows and warm light inside. One quiet step closer to the door.',
      s1Meta: 'Stresemannstr. 107 · 10963 Berlin',
      scrollCue: 'Scroll to step inside',
      s2Title: 'The first cup',
      s2Body: 'Dark porcelain on warm oak. Fine microfoam, freshly pulled and served without rush.',
      s3Title: 'Something sweet beside it',
      s3Body: 'Beside the cup, a fresh pairing from the counter. Dedicated cookie photography will follow once the selection is confirmed.',
      s3Note: 'Cookie photo & pastry selection: to be confirmed (wird noch bestätigt)',
      s4Title: 'Stay a while',
      s4Body: 'Cobalt velvet chairs, fluted banquettes, fresh roses, and warm amber light from the pendant globes.',
      s5Title: 'Visit us',
      phoneLabel: 'Phone',
      hoursLabel: 'Opening hours',
      menuLabel: 'Menu & prices',
      tbc: 'to be confirmed (wird noch bestätigt)',
      ctaCall: 'Call now',
      ctaDirections: 'Directions',
      ctaInstagram: 'Instagram',
      demoFootnote: 'Concept demo · Preview built from real café photography. Missing details are marked “wird noch bestätigt”.',
      alt1: 'Exterior of Coffee&Cookies at Stresemannstraße 107 in autumn with umbrellas and bistro seating',
      alt2: 'Dark espresso cup with rosetta latte art on a pale oak table',
      alt2b: 'Close-up of the rosetta microfoam pattern',
      alt3a: 'Coffee cup on the wooden table',
      alt3b: 'Fresh berry granola yogurt cups and sesame bagels from the Coffee&Cookies counter',
      alt4a: 'Café interior with white brick wall, navy-and-gold geometric art, and warm globe pendants',
      alt4b: 'Seating area with cobalt velvet chairs, fluted banquette, roses in white vases, and an espresso cup',
      alt5: 'Dark espresso cup and water glass on an oak table with red roses behind',
      altSeal: 'Coffee&Cookies cup emblem'
    }
  };

  let currentLang = 'de';
  let masterTrigger = null;
  const sceneStops = [0, 0.25, 0.50, 0.74, 1.0];
  const scenes = Array.from(document.querySelectorAll('.scene'));
  const dots = Array.from(document.querySelectorAll('.scene-dot'));
  const langButtons = Array.from(document.querySelectorAll('.lang-btn'));

  function applyLanguage(lang) {
    currentLang = TRANSLATIONS[lang] ? lang : 'de';
    const dict = TRANSLATIONS[currentLang];
    document.documentElement.lang = currentLang;
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const key = el.getAttribute('data-i18n-alt');
      if (dict[key] !== undefined) {
        el.setAttribute('alt', dict[key]);
      }
    });

    langButtons.forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  // Progressive lazy-loading for later scenes so initial paint only loads Scenes 1 & 2
  function loadLazyImages(selectors) {
    const imgs = document.querySelectorAll(selectors);
    imgs.forEach((img) => {
      if (img.dataset.loaded === 'true') return;
      if (img.dataset.srcset) img.srcset = img.dataset.srcset;
      if (img.dataset.src) img.src = img.dataset.src;
      img.dataset.loaded = 'true';
      img.addEventListener('load', () => {
        if (window.ScrollTrigger) window.ScrollTrigger.refresh();
      }, { once: true });
    });
  }

  function setActiveScene(index) {
    scenes.forEach((sec, i) => {
      const active = i === index;
      if (active) {
        sec.removeAttribute('inert');
        sec.removeAttribute('aria-hidden');
      } else {
        sec.setAttribute('inert', '');
        sec.setAttribute('aria-hidden', 'true');
      }
    });

    dots.forEach((dot, i) => {
      const active = i === index;
      dot.classList.toggle('is-active', active);
      if (active) {
        dot.setAttribute('aria-current', 'step');
      } else {
        dot.removeAttribute('aria-current');
      }
    });

    if (index >= 1) loadLazyImages('#scene-3 .lazy-media');
    if (index >= 2) loadLazyImages('#scene-4 .lazy-media, #scene-5 .lazy-media');
  }

  function scrollToScene(index) {
    const clamped = Math.max(0, Math.min(sceneStops.length - 1, index));
    if (clamped >= 2) loadLazyImages('#scene-3 .lazy-media, #scene-4 .lazy-media, #scene-5 .lazy-media');

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !masterTrigger) {
      scenes[clamped]?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      return;
    }

    const targetY = masterTrigger.start + (masterTrigger.end - masterTrigger.start) * sceneStops[clamped];
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  }

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.dataset.sceneTarget || 0);
      scrollToScene(idx);
    });
  });

  // Ensure skip link lands on Scene 5 even in pinned mode
  const skipLink = document.querySelector('.skip-link');
  if (skipLink) {
    skipLink.addEventListener('click', (e) => {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reducedMotion && masterTrigger) {
        e.preventDefault();
        scrollToScene(4);
        const heading = document.getElementById('h-scene-5');
        if (heading) {
          heading.setAttribute('tabindex', '-1');
          heading.focus({ preventScroll: true });
        }
      }
    });
  }

  function initScrollStory() {
    if (typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') {
      // Graceful fallback if scripts fail
      loadLazyImages('.lazy-media');
      scenes.forEach((s) => {
        s.style.opacity = '1';
        s.style.visibility = 'visible';
        s.style.position = 'relative';
        s.removeAttribute('inert');
        s.removeAttribute('aria-hidden');
      });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: reduce)', () => {
      loadLazyImages('.lazy-media');
      scenes.forEach((s) => {
        s.removeAttribute('inert');
        s.removeAttribute('aria-hidden');
      });
      return () => {};
    });

    mm.add(
      {
        isMobile: '(max-width: 767px) and (prefers-reduced-motion: no-preference)',
        isDesktop: '(min-width: 768px) and (prefers-reduced-motion: no-preference)'
      },
      (context) => {
        const { isMobile } = context.conditions;

        const stageEl = document.getElementById('story-stage');
        const contourSvg = document.getElementById('gold-contour-svg');
        const contourLine = document.getElementById('gold-contour-line');
        const contourHalo = document.getElementById('gold-contour-halo');

        // ------------------------------------------------------------------
        // Subject silhouettes in normalized image coordinates (u, v in 0..1)
        // Ordered clockwise starting near 12 o'clock for twist-free morphing.
        // ------------------------------------------------------------------
        const PERSON_UV = [
          [0.598, 0.312], [0.614, 0.320], [0.621, 0.336], [0.628, 0.356],
          [0.627, 0.388], [0.618, 0.415], [0.604, 0.436], [0.594, 0.460],
          [0.587, 0.486], [0.584, 0.496], [0.562, 0.496], [0.553, 0.486],
          [0.554, 0.460], [0.552, 0.435], [0.564, 0.410], [0.576, 0.396],
          [0.575, 0.376], [0.584, 0.352], [0.588, 0.334], [0.588, 0.320]
        ];

        const CUP_UV = [
          [0.505, 0.390], [0.615, 0.408], [0.715, 0.466], [0.775, 0.545],
          [0.790, 0.618], [0.768, 0.702], [0.702, 0.782], [0.608, 0.832],
          [0.505, 0.848], [0.398, 0.830], [0.305, 0.778], [0.242, 0.698],
          [0.220, 0.618], [0.240, 0.525], [0.295, 0.448], [0.325, 0.412],
          [0.308, 0.365], [0.342, 0.334], [0.375, 0.346], [0.405, 0.404]
        ];

        const VITRINE_BAGEL_UV = [
          [0.765, 0.584], [0.878, 0.600], [0.968, 0.646], [0.988, 0.706],
          [0.946, 0.768], [0.842, 0.798], [0.702, 0.792], [0.598, 0.752],
          [0.556, 0.692], [0.568, 0.630], [0.654, 0.592]
        ];

        const CHAIR_UV = [
          [0.365, 0.382], [0.452, 0.392], [0.502, 0.435], [0.495, 0.505],
          [0.468, 0.565], [0.420, 0.602], [0.335, 0.622], [0.242, 0.616],
          [0.175, 0.582], [0.155, 0.522], [0.178, 0.465], [0.238, 0.418],
          [0.295, 0.388]
        ];

        // Top-down brand seal cup rim + handle at 3 o'clock (starts at 12 o'clock clockwise)
        const SEAL_CUP_UV = [
          [0.500, 0.162], [0.615, 0.186], [0.708, 0.258], [0.762, 0.356],
          [0.774, 0.415], [0.872, 0.415], [0.886, 0.440], [0.872, 0.466],
          [0.774, 0.466], [0.754, 0.556], [0.695, 0.642], [0.605, 0.698],
          [0.500, 0.718], [0.390, 0.698], [0.298, 0.640], [0.242, 0.548],
          [0.224, 0.440], [0.242, 0.332], [0.298, 0.240], [0.390, 0.182]
        ];

        // Map normalized image (u, v) to stage pixel coordinates accounting for object-fit: cover
        function mapImagePointsToStage(imgSelector, uvPoints, offset = { dx: 0, dy: 0 }) {
          const img = document.querySelector(imgSelector);
          const stageRect = stageEl.getBoundingClientRect();
          if (!img || !stageRect.width) {
            return uvPoints.map(([u, v]) => [u * 400, v * 400]);
          }
          const box = img.getBoundingClientRect();
          const natW = Number(img.getAttribute('width')) || img.naturalWidth || box.width;
          const natH = Number(img.getAttribute('height')) || img.naturalHeight || box.height;
          const style = getComputedStyle(img);
          const objPos = (style.objectPosition || '50% 50%').split(/\s+/);
          const posX = parseFloat(objPos[0]) / 100 || 0.5;
          const posY = parseFloat(objPos[1] || objPos[0]) / 100 || 0.5;

          const boxRatio = box.width / box.height;
          const imgRatio = natW / natH;
          let renderW = box.width;
          let renderH = box.height;
          if (style.objectFit === 'cover') {
            if (imgRatio > boxRatio) {
              renderH = box.height;
              renderW = box.height * imgRatio;
            } else {
              renderW = box.width;
              renderH = box.width / imgRatio;
            }
          }
          const imgLeft = box.left - stageRect.left + (box.width - renderW) * posX + (offset.dx || 0);
          const imgTop = box.top - stageRect.top + (box.height - renderH) * posY + (offset.dy || 0);

          return uvPoints.map(([u, v]) => [imgLeft + u * renderW, imgTop + v * renderH]);
        }

        // Resample a closed polygon into N equidistant points so all shapes share point count
        function resampleClosed(pts, count = 64) {
          const closed = pts.concat([pts[0]]);
          const cum = [0];
          for (let i = 1; i < closed.length; i++) {
            const dx = closed[i][0] - closed[i - 1][0];
            const dy = closed[i][1] - closed[i - 1][1];
            cum.push(cum[i - 1] + Math.hypot(dx, dy));
          }
          const total = cum[cum.length - 1] || 1;
          const out = [];
          let seg = 0;
          for (let k = 0; k < count; k++) {
            const target = (k / count) * total;
            while (seg < cum.length - 2 && cum[seg + 1] < target) seg++;
            const span = cum[seg + 1] - cum[seg] || 1;
            const t = (target - cum[seg]) / span;
            out.push([
              closed[seg][0] + (closed[seg + 1][0] - closed[seg][0]) * t,
              closed[seg][1] + (closed[seg + 1][1] - closed[seg][1]) * t
            ]);
          }
          return out;
        }

        // Convert closed point ring to smooth cubic Bezier SVG path (Catmull-Rom)
        function pointsToSvgPath(pts) {
          const n = pts.length;
          let d = `M ${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
          for (let i = 0; i < n; i++) {
            const p0 = pts[(i - 1 + n) % n];
            const p1 = pts[i];
            const p2 = pts[(i + 1) % n];
            const p3 = pts[(i + 2) % n];
            const c1x = p1[0] + (p2[0] - p0[0]) / 6;
            const c1y = p1[1] + (p2[1] - p0[1]) / 6;
            const c2x = p2[0] - (p3[0] - p1[0]) / 6;
            const c2y = p2[1] - (p3[1] - p1[1]) / 6;
            d += ` C ${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
          }
          return d + ' Z';
        }

        function renderContourAt(morphProgress) {
          const clamped = Math.max(0, Math.min(shapes.length - 1, morphProgress));
          const i0 = Math.floor(clamped);
          const i1 = Math.min(shapes.length - 1, i0 + 1);
          const f = clamped - i0;
          const a = shapes[i0];
          const b = shapes[i1];
          const blended = new Array(a.length);
          for (let i = 0; i < a.length; i++) {
            blended[i] = [
              a[i][0] + (b[i][0] - a[i][0]) * f,
              a[i][1] + (b[i][1] - a[i][1]) * f
            ];
          }
          const d = pointsToSvgPath(blended);
          contourLine.setAttribute('d', d);
          contourHalo.setAttribute('d', d);
        }

        // Sync SVG viewBox and measure all 5 rest silhouettes BEFORE initial gsap.set offsets
        const stageBox = stageEl.getBoundingClientRect();
        contourSvg.setAttribute('viewBox', `0 0 ${Math.round(stageBox.width)} ${Math.round(stageBox.height)}`);

        const shapes = [
          resampleClosed(mapImagePointsToStage('#scene-1 .layer-bg img', PERSON_UV), 64),
          resampleClosed(mapImagePointsToStage('#scene-2 .cup-photo-frame img', CUP_UV), 64),
          resampleClosed(mapImagePointsToStage('#scene-3 .sweet-photo-shell img', VITRINE_BAGEL_UV), 64),
          resampleClosed(mapImagePointsToStage('#scene-4 .interior-mid img', CHAIR_UV, { dy: isMobile ? 0 : -14 }), 64),
          resampleClosed(mapImagePointsToStage('#scene-5 .brand-seal', SEAL_CUP_UV), 64)
        ];

        function easeInOutQuad(x) {
          return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
        }

        function morphStepAtTime(t) {
          const segments = [
            { t0: 0.20, t1: 1.40, from: 0, to: 1 },
            { t0: 2.65, t1: 3.60, from: 1, to: 2 },
            { t0: 4.45, t1: 5.50, from: 2, to: 3 },
            { t0: 6.40, t1: 7.35, from: 3, to: 4 }
          ];
          if (t <= segments[0].t0) return 0;
          for (let i = 0; i < segments.length; i++) {
            const s = segments[i];
            if (t <= s.t1) {
              const raw = Math.max(0, Math.min(1, (t - s.t0) / (s.t1 - s.t0)));
              return s.from + (s.to - s.from) * easeInOutQuad(raw);
            }
            const next = segments[i + 1];
            if (!next || t < next.t0) return s.to;
          }
          return 4;
        }

        renderContourAt(0);

        // Reset initial scene visibility cleanly
        gsap.set('#scene-1', { autoAlpha: 1 });
        gsap.set(['#scene-2', '#scene-3', '#scene-4', '#scene-5'], { autoAlpha: 0 });
        setActiveScene(0);

        gsap.set('#scene-2 .cup-photo-frame', { scale: 0.94, y: 24 });
        gsap.set('#scene-2 .cup-macro-inset', { y: 36, autoAlpha: 0 });
        gsap.set('#scene-3 .sweet-cup-anchor', { x: isMobile ? 0 : -40, autoAlpha: 0 });
        gsap.set('#scene-3 .sweet-pairing-card', { x: isMobile ? 60 : 90, autoAlpha: 0 });
        gsap.set('#scene-4 .interior-back', { scale: 1.08, y: 18 });
        gsap.set('#scene-4 .interior-mid', { y: 56, autoAlpha: 0 });
        gsap.set('#scene-5 .visit-card', { y: 40, autoAlpha: 0 });
        gsap.set('#scene-5 .brand-seal-wrap', { scale: 0.85, autoAlpha: 0 });

        const tl = gsap.timeline({
          defaults: { ease: 'power2.inOut' },
          onUpdate: function () {
            renderContourAt(morphStepAtTime(this.time()));
          },
          scrollTrigger: {
            trigger: '#story-scroll-track',
            pin: '#story-stage',
            start: 'top top',
            end: isMobile ? '+=4200' : '+=4800',
            scrub: 0.9,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress;
              if (p >= 0.14) loadLazyImages('#scene-3 .lazy-media');
              if (p >= 0.36) loadLazyImages('#scene-4 .lazy-media, #scene-5 .lazy-media');

              let activeIdx = 0;
              if (p >= 0.82) activeIdx = 4;
              else if (p >= 0.60) activeIdx = 3;
              else if (p >= 0.38) activeIdx = 2;
              else if (p >= 0.17) activeIdx = 1;
              setActiveScene(activeIdx);
            }
          }
        });

        masterTrigger = tl.scrollTrigger;

        // ------------------------------------------------------------------
        // Beat 1 -> 2: Storefront push-in & person outline morphs to coffee cup
        // ------------------------------------------------------------------
        tl.to('#scene-1 .layer-bg img', { scale: 1.24, duration: 1.2 }, 0)
          .to('#scene-1 .layer-door-glow', { opacity: 0.9, duration: 1.0 }, 0.1)
          .to('#scene-1 .scene-copy', { y: -24, autoAlpha: 0, duration: 0.55 }, 0.45)
          .to('#scene-1', { autoAlpha: 0, duration: 0.7 }, 0.85)
          .to('#scene-2', { autoAlpha: 1, duration: 0.75 }, 0.85)
          .to('#scene-2 .cup-photo-frame', { scale: 1, y: 0, duration: 0.95 }, 0.95)
          .to('#scene-2 .cup-macro-inset', { y: 0, autoAlpha: 1, duration: 0.7 }, 1.2)

        // Hold Beat 2 briefly so copy & steam read calmly
          .to({}, { duration: 0.55 }, 1.85)

        // ------------------------------------------------------------------
        // Beat 2 -> 3: Cup glides left, Sweet pairing & bagel outline slides in
        // ------------------------------------------------------------------
          .to('#scene-2 .scene-copy', { y: -20, autoAlpha: 0, duration: 0.45 }, 2.35)
          .to('#scene-2 .cup-macro-inset', { y: -24, autoAlpha: 0, duration: 0.45 }, 2.35)
          .to('#scene-2', { autoAlpha: 0, duration: 0.6 }, 2.55)
          .to('#scene-3', { autoAlpha: 1, duration: 0.6 }, 2.55)
          .to('#scene-3 .sweet-cup-anchor', { x: 0, autoAlpha: 1, duration: 0.7 }, 2.55)
          .to('#scene-3 .sweet-pairing-card', { x: 0, autoAlpha: 1, duration: 0.85 }, 2.75)

        // Hold Beat 3
          .to({}, { duration: 0.55 }, 3.65)

        // ------------------------------------------------------------------
        // Beat 3 -> 4: Pull back into the room, outline morphs to velvet chair
        // ------------------------------------------------------------------
          .to('#scene-3 .scene-copy', { y: -20, autoAlpha: 0, duration: 0.45 }, 4.15)
          .to('#scene-3', { autoAlpha: 0, duration: 0.65 }, 4.35)
          .to('#scene-4', { autoAlpha: 1, duration: 0.7 }, 4.35)
          .to('#scene-4 .interior-back', { scale: 1.0, y: -12, duration: 1.3 }, 4.35)
          .to('#scene-4 .interior-mid', { y: isMobile ? 0 : -14, autoAlpha: 1, duration: 0.95 }, 4.55)

        // Hold Beat 4
          .to({}, { duration: 0.55 }, 5.55)

        // ------------------------------------------------------------------
        // Beat 4 -> 5: Settle on Visit card + Brand cup emblem outline
        // ------------------------------------------------------------------
          .to('#scene-4 .scene-copy', { y: -20, autoAlpha: 0, duration: 0.45 }, 6.05)
          .to('#scene-4', { autoAlpha: 0, duration: 0.65 }, 6.25)
          .to('#scene-5', { autoAlpha: 1, duration: 0.7 }, 6.25)
          .to('#scene-5 .brand-seal-wrap', { scale: 1, autoAlpha: 1, duration: 0.75 }, 6.45)
          .to('#scene-5 .visit-card', { y: 0, autoAlpha: 1, duration: 0.8 }, 6.5)
          .to({}, { duration: 0.95 }, 6.4);

        return () => {
          masterTrigger = null;
        };
      }
    );
  }

  applyLanguage('de');

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initScrollStory);
  } else {
    initScrollStory();
  }

  window.addEventListener('load', () => {
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
  });
})();
