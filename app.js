(() => {
  // 1. PRELOADER CURTAIN
  const preloader = document.getElementById('preloader');
  if (preloader) {
    setTimeout(() => preloader.classList.add('done'), 900);
  }

  // 2. SCROLL RAIL & HEADER CHROME
  const topChrome = document.getElementById('top-chrome');
  const railPct = document.getElementById('rail-pct');
  const railFill = document.getElementById('rail-fill');

  const curvedDome = document.querySelector('.curved-transition');
  const hotspotFrame = document.querySelector('.hotspot-frame');
  const eraGallery = document.querySelector('.era-mini-gallery');
  const eraTitle = document.querySelector('.era-story h2');

  if (eraTitle) {
    // Wrap text nodes cleanly while keeping .script-accent span
    const nodes = Array.from(eraTitle.childNodes);
    eraTitle.innerHTML = '';
    nodes.forEach((n) => {
      if (n.nodeType === 3) {
        n.textContent.trim().split(/\s+/).filter(Boolean).forEach((w) => {
          const sp = document.createElement('span');
          sp.className = 'era-word';
          sp.textContent = w + ' ';
          eraTitle.appendChild(sp);
        });
      } else {
        eraTitle.appendChild(n);
      }
    });
  }
  const eraWords = document.querySelectorAll('.era-story h2 .era-word');

  function onScroll() {
    const y = window.scrollY;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.round((y / max) * 100));
    if (topChrome) topChrome.classList.toggle('scrolled', y > 40);
    if (railPct) railPct.textContent = String(pct).padStart(2, '0');
    if (railFill) railFill.style.height = `${pct}%`;

    // Scroll-linked parallax & scale on Hero masthead + media
    const mast = document.querySelector('.hero-masthead');
    if (mast && y < window.innerHeight) {
      const ratio = y / window.innerHeight;
      mast.style.transform = `translateY(${(ratio * 65).toFixed(1)}px) scale(${(1 - ratio * 0.08).toFixed(3)})`;
      mast.style.opacity = String(Math.max(0.1, 1 - ratio * 1.15));
    }

    // ERA Residence Scroll-Scrubbed Curved Dome Wipe
    if (curvedDome) {
      const domeRatio = Math.min(1, y / (window.innerHeight * 0.7));
      const scaleX = 1 + (1 - domeRatio) * 0.15;
      const scaleY = 0.7 + domeRatio * 0.6;
      curvedDome.style.transform = `scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`;
    }

    // Opposing scroll parallax on ERA Concept Gallery & Hotspot Frame
    if (hotspotFrame && eraGallery) {
      const rect = hotspotFrame.getBoundingClientRect();
      const offset = (window.innerHeight / 2 - rect.top) * 0.04;
      hotspotFrame.style.transform = `translateY(${Math.max(-18, Math.min(18, offset)).toFixed(1)}px)`;
      eraGallery.style.transform = `translateY(${Math.max(-14, Math.min(14, -offset * 0.7)).toFixed(1)}px)`;
    }

    // Opposing scroll parallax on Asymmetric Living Spaces Gallery
    const agLeft = document.getElementById('ag-col-left');
    const agRight = document.getElementById('ag-col-right');
    if (agLeft && agRight && window.innerWidth > 860) {
      const r = agLeft.getBoundingClientRect();
      const shift = Math.max(-28, Math.min(28, (window.innerHeight / 2 - r.top) * 0.03));
      agLeft.style.transform = `translateY(${shift.toFixed(1)}px)`;
      agRight.style.transform = `translateY(${(-shift).toFixed(1)}px)`;
    }

    // Scroll-scrubbed text horizontal & vertical glide ([data-scroll-text])
    document.querySelectorAll('[data-scroll-text]').forEach((el) => {
      const r = el.getBoundingClientRect();
      const centerDist = (window.innerHeight / 2 - (r.top + r.height / 2)) / window.innerHeight;
      const clamped = Math.max(-1, Math.min(1, centerDist));
      const dir = el.dataset.scrollText === 'left' ? -1 : 1;
      const shiftX = (clamped * 26 * dir).toFixed(1);
      const shiftY = (clamped * -10).toFixed(1);
      el.style.transform = `translate3d(${shiftX}px, ${shiftY}px, 0)`;
    });

    // Scroll-driven rotation on circular hero CTA
    const circleCta = document.querySelector('.circle-cta');
    if (circleCta && y < window.innerHeight) {
      circleCta.style.transform = `rotate(${(y * 0.08).toFixed(1)}deg)`;
    }

    // ERA Self-Drawing SVG Route Path
    const rtSvgPath = document.getElementById('rt-svg-path');
    const rtBox = document.getElementById('route-timeline');
    if (rtSvgPath && rtBox) {
      const r = rtBox.getBoundingClientRect();
      const prog = Math.max(0, Math.min(1, (window.innerHeight * 0.9 - r.top) / (window.innerHeight * 0.55)));
      rtSvgPath.style.strokeDashoffset = String(Math.round(1000 * (1 - prog)));
    }

    // ERA Pinned Horizontal Voyage Track
    const horizSec = document.getElementById('horizontal-voyage');
    const horizTrack = document.getElementById('horiz-track');
    if (horizSec && horizTrack) {
      const hr = horizSec.getBoundingClientRect();
      const totalScroll = Math.max(1, horizSec.offsetHeight - window.innerHeight);
      const hProg = Math.max(0, Math.min(1, -hr.top / totalScroll));
      const maxTx = Math.max(0, horizTrack.scrollWidth - window.innerWidth + 60);
      horizTrack.style.transform = `translate3d(${-(hProg * maxTx).toFixed(1)}px, 0, 0)`;
    }

    // ERA Above-Footer Shrinking Curtain Inset + Concierge Scale
    const livingCurtain = document.getElementById('living-curtain');
    const conciergeInner = document.getElementById('concierge-inner');
    if (livingCurtain && conciergeInner) {
      const cRect = conciergeInner.getBoundingClientRect();
      const prog = Math.max(0, Math.min(1, (window.innerHeight - cRect.top) / (window.innerHeight * 0.85)));
      const insetV = (prog * 3.5).toFixed(2);
      const insetH = (prog * 7.5).toFixed(2);
      livingCurtain.style.clipPath = `inset(0% ${insetH}% ${insetV}% ${insetH}%)`;
      const cScale = 0.94 + prog * 0.06;
      conciergeInner.style.transform = `scale(${cScale.toFixed(3)})`;
      conciergeInner.style.opacity = String(0.55 + prog * 0.45);
    }

    // Word-by-word scroll reveal on ERA Concept Headline
    if (eraTitle && eraWords.length) {
      const r = eraTitle.getBoundingClientRect();
      const prog = Math.max(0, Math.min(1, (window.innerHeight * 0.85 - r.top) / (window.innerHeight * 0.45)));
      const lit = Math.floor(prog * eraWords.length);
      eraWords.forEach((w, i) => w.classList.toggle('lit', i <= lit));
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ERA SplitText Choreography (Chars & Masked Lines)
  document.querySelectorAll('[data-split="chars"]').forEach((el) => {
    const raw = el.textContent || '';
    el.innerHTML = '';
    let idx = 0;
    raw.split(' ').forEach((word, wIdx, arr) => {
      const wSpan = document.createElement('span');
      wSpan.style.display = 'inline-block';
      wSpan.style.whiteSpace = 'nowrap';
      word.split('').forEach((ch) => {
        const cSpan = document.createElement('span');
        cSpan.className = 'split-char';
        cSpan.style.setProperty('--char-delay', `${idx * 26}ms`);
        cSpan.textContent = ch;
        wSpan.appendChild(cSpan);
        idx += 1;
      });
      el.appendChild(wSpan);
      if (wIdx < arr.length - 1) el.appendChild(document.createTextNode(' '));
    });
  });

  document.querySelectorAll('[data-split="lines"]').forEach((el) => {
    const html = el.innerHTML;
    el.innerHTML = `<span class="split-line-mask"><span class="split-line" style="--line-delay: 140ms">${html}</span></span>`;
  });

  // Scroll-triggered reveal observer (including sequenced cards & SplitText)
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const seqDelay = Number(entry.target.dataset.seq || 0) * 110;
        setTimeout(() => {
          entry.target.classList.add('in-view');
          entry.target.querySelectorAll('[data-split]').forEach((child) => child.classList.add('in-view'));
        }, seqDelay);
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.04 });
  document.querySelectorAll('.scroll-reveal, .era-seq-card, [data-split], .concierge-inner, .concierge-bottom').forEach((el) => revealObs.observe(el));

  // Fallback scroll check so clip-path cards, SplitText, and FAQ rows NEVER stay hidden
  function checkVisibleReveals() {
    document.querySelectorAll('.scroll-reveal:not(.in-view), .era-seq-card:not(.in-view), [data-split]:not(.in-view), .concierge-inner:not(.in-view), .concierge-bottom:not(.in-view)').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.96) {
        const seqDelay = Number(el.dataset.seq || 0) * 100;
        setTimeout(() => {
          el.classList.add('in-view');
          el.querySelectorAll('[data-split]').forEach((child) => child.classList.add('in-view'));
        }, seqDelay);
      }
    });
  }
  window.addEventListener('scroll', checkVisibleReveals, { passive: true });
  setTimeout(checkVisibleReveals, 120);

  // Tabbed Amenity Showcase (#amen-tabs)
  const amenImg = document.getElementById('amen-img');
  const amenTag = document.getElementById('amen-tag');
  const amenTitle = document.getElementById('amen-title');
  const amenDesc = document.getElementById('amen-desc');
  document.querySelectorAll('.amen-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.amen-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      if (amenImg && tab.dataset.img) amenImg.src = tab.dataset.img;
      if (amenTag) amenTag.textContent = tab.dataset.tag || '';
      if (amenTitle) amenTitle.textContent = tab.dataset.title || '';
      if (amenDesc) amenDesc.textContent = tab.dataset.desc || '';
    });
  });

  // ERA Architectural Hotspots
  const hsTitle = document.getElementById('hs-title');
  const hsDesc = document.getElementById('hs-desc');
  document.querySelectorAll('.hotspot-pin').forEach((pin) => {
    pin.addEventListener('click', () => {
      document.querySelectorAll('.hotspot-pin').forEach((p) => p.classList.remove('active'));
      pin.classList.add('active');
      if (hsTitle) hsTitle.textContent = pin.dataset.title || '';
      if (hsDesc) hsDesc.textContent = pin.dataset.desc || '';
    });
  });

  // Mobile Drawer
  const hamburger = document.getElementById('hamburger');
  const mobileDrawer = document.getElementById('mobile-drawer');
  if (hamburger && mobileDrawer) {
    hamburger.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', String(open));
    });
    mobileDrawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. ERA RESIDENCE DAY / NIGHT ATMOSPHERE TOGGLE
  const heroMedia = document.getElementById('hero-media');
  document.querySelectorAll('.dn-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.dn-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      if (heroMedia) heroMedia.classList.toggle('night', btn.dataset.mode === 'night');
    });
  });

  // 4. DESTINATIONS DATA
  const destinations = {
    alps: {
      key: 'alps',
      label: 'SWISS ALPS // WINTER EDITION',
      region: 'ZERMATT, SWITZERLAND',
      title: 'Alpine Timber Chalet',
      coords: '46.02° N, 7.75° E',
      lat: 46, lon: 8,
      img: 'images/dest-alps.jpg',
      price: 2450,
      desc: 'Private cantilevered sanctuary overlooking snow-dusted Matterhorn ridges with heated cedar terrace and heli-pad access.',
      weather: { cond: 'ALPINE SNOWFALL', temp: '-2°C', wind: '12 km/h', hum: '68%', vis: '18 km', time: '14:30 CET', fx: 'snow' },
      itinerary: [
        { day: 'DAY 01', title: 'Private Heli-Arrival', desc: 'Touch down on the ridge pad followed by fireside sommelier tasting.', tag: 'ARRIVAL // 1,850M' },
        { day: 'DAY 02', title: 'Glacier Ridge Traverse', desc: 'Guided off-piste powder descent and private thermal cedar spa.', tag: 'ALPINE // PRIVATE GUIDE' },
        { day: 'DAY 03', title: 'Stargazing Observatory', desc: 'Chef’s tasting menu under crystal-clear Matterhorn skies.', tag: 'DINING // MICHELIN' },
      ],
    },
    amalfi: {
      key: 'amalfi',
      label: 'AMALFI COAST // GOLDEN EDITION',
      region: 'RAVELLO, ITALY',
      title: 'Cliffside Limestone Villa',
      coords: '40.65° N, 14.61° E',
      lat: 40, lon: 15,
      img: 'images/dest-amalfi.jpg',
      price: 2850,
      desc: 'Sun-drenched Mediterranean estate carved into limestone cliffs with private infinity pool, lemon groves, and Riva yacht berth.',
      weather: { cond: 'COASTAL SUNSHINE', temp: '24°C', wind: '9 km/h', hum: '54%', vis: '28 km', time: '15:10 CET', fx: 'sun' },
      itinerary: [
        { day: 'DAY 01', title: 'Riva Yacht Transfer', desc: 'Private wooden speedboat arrival from Naples along the Amalfi cliffs.', tag: 'MARITIME // PRIVATE' },
        { day: 'DAY 02', title: 'Ravello Garden & Spa', desc: 'Morning cliffside infinity swim and private citrus grove lunch.', tag: 'WELLNESS // TERRACE' },
        { day: 'DAY 03', title: 'Capri Sunset Charter', desc: 'Golden-hour sail around Faraglioni rocks with onboard cellar.', tag: 'VOYAGE // SUNSET' },
      ],
    },
    kyoto: {
      key: 'kyoto',
      label: 'KYOTO // TWILIGHT EDITION',
      region: 'ARASHIYAMA, JAPAN',
      title: 'Imperial Garden Ryokan',
      coords: '35.01° N, 135.67° E',
      lat: 35, lon: 135,
      img: 'images/dest-kyoto.jpg',
      price: 2100,
      desc: 'Tranquil cedar-and-stone sanctuary surrounded by moss gardens, bamboo groves, and warm paper-lantern reflection ponds.',
      weather: { cond: 'SERENE TWILIGHT', temp: '16°C', wind: '6 km/h', hum: '62%', vis: '22 km', time: '22:30 JST', fx: 'lantern' },
      itinerary: [
        { day: 'DAY 01', title: 'Private Tea Ceremony', desc: 'Evening matcha ritual beside the illuminated moss reflection pond.', tag: 'CULTURE // HERITAGE' },
        { day: 'DAY 02', title: 'Dawn Bamboo Walk', desc: 'Exclusive early-morning access to Arashiyama’s silent bamboo trails.', tag: 'SANCTUARY // 06:00' },
        { day: 'DAY 03', title: 'Kaiseki Pavilion', desc: 'Nine-course seasonal kaiseki prepared by a third-generation master.', tag: 'CULINARY // 9-COURSE' },
      ],
    },
    maldives: {
      key: 'maldives',
      label: 'MALDIVES // LAGOON EDITION',
      region: 'BAA ATOLL, MALDIVES',
      title: 'Overwater Lagoon Pavilion',
      coords: '5.11° N, 72.95° E',
      lat: 5, lon: 73,
      img: 'images/dest-maldives.jpg',
      price: 3400,
      desc: 'Minimalist teakwood pavilion suspended over a crystal-clear turquoise lagoon with private reef access and open-air cinema.',
      weather: { cond: 'TROPICAL BREEZE', temp: '29°C', wind: '14 km/h', hum: '71%', vis: '30 km', time: '18:00 MVT', fx: 'sun' },
      itinerary: [
        { day: 'DAY 01', title: 'Seaplane Lagoon Landing', desc: 'Direct landing at your private teakwood jetty with chilled Champagne.', tag: 'ATOLL // SEAPLANE' },
        { day: 'DAY 02', title: 'Manta Reef Dive', desc: 'Marine biologist-led snorkel through UNESCO biosphere coral gardens.', tag: 'OCEAN // BIOSPHERE' },
        { day: 'DAY 03', title: 'Sandbank Torchlight', desc: 'Private chef dinner on a secluded tidal sandbank at dusk.', tag: 'PRIVATE // SANDBANK' },
      ],
    },
  };

  let activeDestKey = 'alps';

  // 5. REAL 3D EARTH GLOBAL MAP (Continents + Flight Arcs + Zoom + Clickable Pins)
  const globeCanvas = document.getElementById('globe-canvas');
  const gCtx = globeCanvas ? globeCanvas.getContext('2d') : null;
  let rotY = -0.2;
  let targetRotY = -0.2;
  let rotX = 0.35;
  let globeZoom = 1.0;
  let isDragging = false;
  let lastDragX = 0;

  // Simplified real-world continent polygons [lat, lon]
  const continents = [
    // North America
    [[70,-165],[71,-130],[60,-95],[50,-55],[40,-70],[25,-80],[15,-85],[20,-105],[32,-117],[50,-128],[60,-150]],
    // South America
    [[12,-72],[5,-52],[-5,-35],[-22,-40],[-40,-62],[-55,-68],[-45,-75],[-18,-70],[0,-80]],
    // Europe
    [[36,-9],[43,-9],[48,-4],[54,8],[60,5],[70,25],[65,55],[45,40],[40,26],[38,15]],
    // Africa
    [[35,-5],[32,32],[12,44],[2,45],[-15,40],[-34,20],[-20,12],[5,5],[12,-17]],
    // Asia
    [[70,60],[72,135],[60,165],[42,140],[22,120],[10,105],[8,78],[24,62],[35,36],[55,58]],
    // Australia
    [[-12,130],[-14,142],[-28,153],[-38,145],[-34,115],[-22,114]],
  ];

  function projectSphere(latDeg, lonDeg, r, cx, cy) {
    const lat = (latDeg * Math.PI) / 180;
    const lon = (lonDeg * Math.PI) / 180 + rotY;
    const x0 = r * Math.cos(lat) * Math.sin(lon);
    const y0 = -r * Math.sin(lat);
    const z0 = r * Math.cos(lat) * Math.cos(lon);

    const y1 = y0 * Math.cos(rotX) - z0 * Math.sin(rotX);
    const z1 = y0 * Math.sin(rotX) + z0 * Math.cos(rotX);
    return { x: cx + x0, y: cy + y1, z: z1 };
  }

  let globePins = [];
  let arcTick = 0;
  function renderGlobe() {
    if (gCtx && globeCanvas) {
      arcTick += 0.025;
      if (!isDragging) {
        rotY += (targetRotY - rotY) * 0.04;
        targetRotY += 0.0022;
      }
      const w = globeCanvas.width;
      const h = globeCanvas.height;
      const cx = w / 2;
      const cy = h / 2;
      const r = Math.min(w, h) * 0.37 * globeZoom;
      const compassEl = document.getElementById('globe-compass');
      if (compassEl) {
        const svg = compassEl.querySelector('svg');
        if (svg) svg.style.transform = `rotate(${((rotY * 180) / Math.PI).toFixed(1)}deg)`;
      }

      gCtx.clearRect(0, 0, w, h);

      // Outer atmospheric halo
      const halo = gCtx.createRadialGradient(cx, cy, r * 0.75, cx, cy, r * 1.25);
      halo.addColorStop(0, 'rgba(216, 195, 158, 0.2)');
      halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
      gCtx.fillStyle = halo;
      gCtx.beginPath();
      gCtx.arc(cx, cy, r * 1.25, 0, Math.PI * 2);
      gCtx.fill();

      // 3D Ocean Sphere Shading
      const oceanGrad = gCtx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r);
      oceanGrad.addColorStop(0, '#2a4635');
      oceanGrad.addColorStop(0.65, '#192a20');
      oceanGrad.addColorStop(1, '#0d1611');
      gCtx.fillStyle = oceanGrad;
      gCtx.beginPath();
      gCtx.arc(cx, cy, r, 0, Math.PI * 2);
      gCtx.fill();

      // Clip to globe sphere for graticule & continents
      gCtx.save();
      gCtx.beginPath();
      gCtx.arc(cx, cy, r, 0, Math.PI * 2);
      gCtx.clip();

      // Latitude & Longitude graticule
      gCtx.strokeStyle = 'rgba(216, 195, 158, 0.12)';
      gCtx.lineWidth = 1;
      for (let lat = -60; lat <= 60; lat += 30) {
        gCtx.beginPath();
        for (let lon = -180; lon <= 180; lon += 10) {
          const p = projectSphere(lat, lon, r, cx, cy);
          if (lon === -180) gCtx.moveTo(p.x, p.y);
          else gCtx.lineTo(p.x, p.y);
        }
        gCtx.stroke();
      }
      for (let lon = 0; lon < 180; lon += 30) {
        gCtx.beginPath();
        for (let lat = -90; lat <= 90; lat += 10) {
          const p = projectSphere(lat, lon, r, cx, cy);
          if (lat === -90) gCtx.moveTo(p.x, p.y);
          else gCtx.lineTo(p.x, p.y);
        }
        gCtx.stroke();
      }

      // Render Real Continent Landmasses (front hemisphere)
      continents.forEach((poly) => {
        const pts = poly.map(([la, lo]) => projectSphere(la, lo, r, cx, cy));
        if (pts.some((p) => p.z > -r * 0.15)) {
          gCtx.beginPath();
          pts.forEach((p, idx) => {
            if (idx === 0) gCtx.moveTo(p.x, p.y);
            else gCtx.lineTo(p.x, p.y);
          });
          gCtx.closePath();
          gCtx.fillStyle = 'rgba(216, 195, 158, 0.42)';
          gCtx.fill();
          gCtx.strokeStyle = 'rgba(255, 251, 231, 0.55)';
          gCtx.lineWidth = 1.2;
          gCtx.stroke();
        }
      });

      gCtx.restore();

      // Sphere Rim Highlight
      gCtx.strokeStyle = 'rgba(255, 251, 231, 0.42)';
      gCtx.lineWidth = 1.5;
      gCtx.beginPath();
      gCtx.arc(cx, cy, r, 0, Math.PI * 2);
      gCtx.stroke();

      // Flight Arcs & Destination Pins
      const pinList = Object.values(destinations).map((d) => ({
        d,
        p: projectSphere(d.lat, d.lon, r, cx, cy),
      }));

      for (let i = 0; i < pinList.length - 1; i++) {
        const a = pinList[i].p;
        const b = pinList[i + 1].p;
        if (a.z > 0 && b.z > 0) {
          const cxArc = (a.x + b.x) / 2;
          const cyArc = (a.y + b.y) / 2 - 28;
          gCtx.strokeStyle = 'rgba(255, 251, 231, 0.32)';
          gCtx.setLineDash([4, 4]);
          gCtx.beginPath();
          gCtx.moveTo(a.x, a.y);
          gCtx.quadraticCurveTo(cxArc, cyArc, b.x, b.y);
          gCtx.stroke();
          gCtx.setLineDash([]);

          // Moving Flight Beacon Dot along Bezier arc
          const t = (arcTick * 0.32 + i * 0.33) % 1;
          const bx = (1 - t) * (1 - t) * a.x + 2 * (1 - t) * t * cxArc + t * t * b.x;
          const by = (1 - t) * (1 - t) * a.y + 2 * (1 - t) * t * cyArc + t * t * b.y;
          gCtx.beginPath();
          gCtx.arc(bx, by, 3.2, 0, Math.PI * 2);
          gCtx.fillStyle = '#FFFBE7';
          gCtx.fill();
        }
      }

      globePins = [];
      pinList.forEach(({ d, p }) => {
        if (p.z > -r * 0.2) {
          const isAct = d.key === activeDestKey;
          globePins.push({ key: d.key, x: p.x, y: p.y });
          gCtx.beginPath();
          gCtx.arc(p.x, p.y, isAct ? 8 : 5, 0, Math.PI * 2);
          gCtx.fillStyle = isAct ? '#FFFBE7' : '#D8C39E';
          gCtx.fill();
          if (isAct) {
            const pulseR = 12 + Math.sin(arcTick * 2) * 4;
            gCtx.strokeStyle = 'rgba(255, 251, 231, 0.75)';
            gCtx.lineWidth = 2;
            gCtx.beginPath();
            gCtx.arc(p.x, p.y, pulseR, 0, Math.PI * 2);
            gCtx.stroke();
          }
          gCtx.font = '600 11px "JetBrains Mono", monospace';
          gCtx.fillStyle = '#FFFBE7';
          gCtx.fillText(d.key.toUpperCase(), p.x + 12, p.y + 4);
        }
      });
    }
    requestAnimationFrame(renderGlobe);
  }
  renderGlobe();

  const zoomInBtn = document.getElementById('globe-zoom-in');
  const zoomOutBtn = document.getElementById('globe-zoom-out');
  if (zoomInBtn) zoomInBtn.addEventListener('click', () => { globeZoom = Math.min(1.25, globeZoom + 0.1); });
  if (zoomOutBtn) zoomOutBtn.addEventListener('click', () => { globeZoom = Math.max(0.8, globeZoom - 0.1); });

  if (globeCanvas) {
    globeCanvas.addEventListener('pointerdown', (e) => {
      isDragging = true;
      lastDragX = e.clientX;
      const rect = globeCanvas.getBoundingClientRect();
      const sx = ((e.clientX - rect.left) / rect.width) * globeCanvas.width;
      const sy = ((e.clientY - rect.top) / rect.height) * globeCanvas.height;
      const hit = globePins.find((pin) => Math.hypot(pin.x - sx, pin.y - sy) < 22);
      if (hit) selectDestination(hit.key);
    });
    window.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - lastDragX;
      lastDragX = e.clientX;
      rotY += dx * 0.008;
      targetRotY = rotY;
    });
    window.addEventListener('pointerup', () => { isDragging = false; });
  }

  // 3D Tilt on Destination Card
  const destCard = document.getElementById('dest-card');
  if (destCard) {
    destCard.addEventListener('mousemove', (e) => {
      const r = destCard.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      destCard.style.transform = `perspective(900px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg)`;
    });
    destCard.addEventListener('mouseleave', () => {
      destCard.style.transform = '';
    });
  }

  // 6. ANIMATED WEATHER CANVAS
  const wCanvas = document.getElementById('weather-canvas');
  const wCtx = wCanvas ? wCanvas.getContext('2d') : null;
  const particles = Array.from({ length: 36 }, () => ({
    x: Math.random() * 360,
    y: Math.random() * 220,
    r: Math.random() * 2.5 + 1,
    vy: Math.random() * 1.1 + 0.4,
    vx: (Math.random() - 0.5) * 0.5,
  }));

  function renderWeather() {
    if (wCtx && wCanvas) {
      const fx = destinations[activeDestKey].weather.fx;
      const w = wCanvas.width;
      const h = wCanvas.height;
      wCtx.clearRect(0, 0, w, h);

      particles.forEach((p) => {
        p.y = (p.y + (fx === 'snow' ? p.vy : -p.vy * 0.5) + h) % h;
        p.x = (p.x + p.vx + w) % w;
        wCtx.beginPath();
        wCtx.arc(p.x, p.y, fx === 'sun' ? p.r * 1.4 : p.r, 0, Math.PI * 2);
        wCtx.fillStyle = fx === 'snow'
          ? 'rgba(255, 251, 231, 0.55)'
          : fx === 'sun'
          ? 'rgba(216, 195, 158, 0.35)'
          : 'rgba(234, 178, 121, 0.48)';
        wCtx.fill();
      });
    }
    requestAnimationFrame(renderWeather);
  }
  renderWeather();

  // 7. SYNC DESTINATION SELECTION
  const bkDest = document.getElementById('bk-dest');
  function selectDestination(key) {
    const d = destinations[key];
    if (!d) return;
    activeDestKey = key;
    targetRotY = -(d.lon * Math.PI) / 180;

    document.querySelectorAll('.dest-pill').forEach((p) => p.classList.toggle('active', p.dataset.dest === key));
    document.getElementById('dc-img').src = d.img;
    document.getElementById('dc-badge').textContent = d.coords;
    document.getElementById('dc-region').textContent = d.region;
    document.getElementById('dc-title').textContent = d.title;
    document.getElementById('dc-desc').textContent = d.desc;
    document.getElementById('dc-price').textContent = formatNightlyRate(d.price);
    playUiTick(520);
    updateAmbientPitch(key);

    // Weather & Itinerary
    const weatherCard = document.querySelector('.weather-card');
    if (weatherCard) {
      weatherCard.classList.remove('in-view');
      void weatherCard.offsetWidth;
      const wRect = weatherCard.getBoundingClientRect();
      if (wRect.top < window.innerHeight * 0.98) {
        setTimeout(() => weatherCard.classList.add('in-view'), 50);
      }
    }
    document.getElementById('wi-dest-label').textContent = d.label;
    document.getElementById('wc-condition').textContent = d.weather.cond;
    document.getElementById('wc-time').textContent = d.weather.time;
    document.getElementById('wc-temp').textContent = d.weather.temp;
    document.getElementById('wc-wind').textContent = d.weather.wind;
    document.getElementById('wc-hum').textContent = d.weather.hum;
    document.getElementById('wc-vis').textContent = d.weather.vis;

    const itContainer = document.getElementById('itinerary-cards');
    itContainer.innerHTML = d.itinerary.map((it, idx) => `
      <article class="it-card era-seq-card" data-seq="${idx + 1}">
        <div>
          <div class="it-day mono"><span class="split-line-mask"><span class="split-line" style="--line-delay:${120 + idx * 120}ms">${it.day}</span></span></div>
          <h3 class="serif">${it.title.split(' ').map((w, wi) => `<span style="display:inline-block;white-space:nowrap;">${w.split('').map((ch, ci) => `<span class="split-char" style="--char-delay:${(wi * 4 + ci) * 24 + idx * 110}ms">${ch}</span>`).join('')}</span>`).join(' ')}</h3>
          <p><span class="split-line-mask"><span class="split-line" style="--line-delay:${220 + idx * 120}ms">${it.desc}</span></span></p>
        </div>
        <div class="it-tag mono"><span class="split-line-mask"><span class="split-line" style="--line-delay:${300 + idx * 120}ms">${it.tag}</span></span></div>
      </article>
    `).join('');

    itContainer.querySelectorAll('.era-seq-card').forEach((card) => {
      const wiRect = itContainer.getBoundingClientRect();
      if (wiRect.top < window.innerHeight * 0.95) {
        const delay = Number(card.dataset.seq || 0) * 130;
        setTimeout(() => card.classList.add('in-view'), delay);
      } else {
        revealObs.observe(card);
      }
    });

    if (bkDest) bkDest.value = key;
  }

  document.querySelectorAll('.dest-pill').forEach((btn) => {
    btn.addEventListener('click', () => selectDestination(btn.dataset.dest));
  });

  // 8. TO TOP & COOKIES CARD
  const toTopBtn = document.getElementById('to-top-btn');
  if (toTopBtn) {
    toTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  const cookieCard = document.getElementById('cookie-card');
  const cookieAccept = document.getElementById('cookie-accept');
  const cookieDecline = document.getElementById('cookie-decline');
  [cookieAccept, cookieDecline].forEach((btn) => {
    if (btn && cookieCard) {
      btn.addEventListener('click', () => cookieCard.classList.add('dismissed'));
    }
  });

  // 9. PRIMLAND EXPLORE DOCK
  document.querySelectorAll('#explore-dock .ed-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectDestination(btn.dataset.dest);
      document.querySelectorAll('#explore-dock .ed-btn').forEach((b) => b.classList.toggle('active', b === btn));
      const globeSec = document.getElementById('globe-explorer');
      if (globeSec) globeSec.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // 10. SON DAVEN ADAPTIVE AMBIENT SOUNDSCAPE + TACTILE UI SFX (Pure Web Audio)
  const audioEqBtn = document.getElementById('audio-eq');
  const audioEqLabel = document.getElementById('audio-eq-label');
  let audioCtx = null;
  let audioGain = null;
  let oscNodes = [];
  let sfxEnabled = true;
  let ambientPlaying = false;

  const destChords = {
    alps: [146.83, 220.0, 293.66],
    amalfi: [164.81, 207.65, 246.94],
    kyoto: [196.0, 220.0, 293.66],
    maldives: [130.81, 196.0, 246.94],
  };

  function ensureAudioCtx() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playUiTick(freq = 640, type = 'chime') {
    if (!sfxEnabled) return;
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const o1 = ctx.createOscillator();
      const o2 = ctx.createOscillator();
      const g = ctx.createGain();
      o1.type = type === 'whoosh' ? 'triangle' : 'sine';
      o2.type = 'triangle';
      o1.frequency.setValueAtTime(freq, now);
      o1.frequency.exponentialRampToValueAtTime(type === 'whoosh' ? freq * 1.45 : freq * 0.98, now + 0.16);
      o2.frequency.setValueAtTime(freq * 1.5, now);

      g.gain.setValueAtTime(0.14, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

      o1.connect(g);
      o2.connect(g);
      g.connect(ctx.destination);
      o1.start(now);
      o2.start(now);
      o1.stop(now + 0.23);
      o2.stop(now + 0.23);
    } catch (_) {}
  }

  function updateAmbientPitch(key) {
    if (!audioCtx || !oscNodes.length) return;
    const chord = destChords[key] || destChords.alps;
    oscNodes.forEach((osc, i) => {
      if (osc && chord[i]) osc.frequency.setTargetAtTime(chord[i], audioCtx.currentTime, 0.5);
    });
  }

  function startAmbient() {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    if (!audioGain) {
      audioGain = ctx.createGain();
      audioGain.gain.value = 0.055;
      audioGain.connect(ctx.destination);
      const chord = destChords[activeDestKey] || destChords.alps;
      chord.forEach((freq) => {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.value = freq;
        osc.connect(audioGain);
        osc.start();
        oscNodes.push(osc);
      });
    } else {
      audioGain.gain.setTargetAtTime(0.055, ctx.currentTime, 0.25);
    }
  }

  if (audioEqBtn) {
    audioEqBtn.addEventListener('click', () => {
      ambientPlaying = !ambientPlaying;
      sfxEnabled = true;
      audioEqBtn.classList.toggle('playing', ambientPlaying);
      audioEqBtn.setAttribute('aria-pressed', String(ambientPlaying));
      if (audioEqLabel) audioEqLabel.textContent = ambientPlaying ? 'SOUND: ON' : 'SOUND: OFF';
      try {
        if (ambientPlaying) {
          startAmbient();
          playUiTick(780, 'chime');
        } else if (audioGain && audioCtx) {
          audioGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.2);
          playUiTick(420, 'chime');
        }
      } catch (_) {}
    });
  }

  // Wire tactile Web Audio SFX to all interactive UI controls
  document.querySelectorAll('.dn-btn, .hotspot-pin, .amen-tab, .season-btn, .faq-ed-q, .chrome-pill, .circle-cta').forEach((el) => {
    el.addEventListener('click', () => playUiTick(660, 'chime'));
  });

  // 11. LIVE CURRENCY SWITCHER & SUITE DRAWER FILTERS
  const currRates = { USD: { sym: '$', rate: 1 }, EUR: { sym: '€', rate: 0.92 }, CHF: { sym: 'CHF ', rate: 0.88 } };
  let activeCurr = 'USD';

  function formatNightlyRate(usdPrice) {
    const c = currRates[activeCurr];
    const val = Math.round(usdPrice * c.rate);
    return `${c.sym}${val.toLocaleString('en-US')} / NIGHT`;
  }

  document.querySelectorAll('.curr-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCurr = btn.dataset.curr;
      document.querySelectorAll('.curr-btn').forEach((b) => b.classList.toggle('active', b === btn));
      const d = destinations[activeDestKey];
      document.getElementById('dc-price').textContent = formatNightlyRate(d.price);
      renderSuiteDrawer();
      playUiTick(680);
    });
  });

  // Route Timeline Interactive Proximity Nodes
  const rtDetail = document.getElementById('rt-detail');
  document.querySelectorAll('#rt-nodes .rt-node').forEach((node) => {
    node.addEventListener('click', () => {
      document.querySelectorAll('#rt-nodes .rt-node').forEach((n) => n.classList.remove('active'));
      node.classList.add('active');
      if (rtDetail) rtDetail.textContent = node.dataset.detail || '';
      playUiTick(580);
    });
  });

  // 12. ERA SANCTUARY SUITE DRAWER (FILTERABLE 1 / 4 SLIDER)
  const suiteCategories = { alps: 'alpine', amalfi: 'coastal', kyoto: 'cultural', maldives: 'island' };
  let filteredKeys = ['alps', 'amalfi', 'kyoto', 'maldives'];
  let suiteIdx = 0;
  const suiteDrawer = document.getElementById('suite-drawer');
  const suiteBackdrop = document.getElementById('suite-backdrop');

  function renderSuiteDrawer() {
    const key = filteredKeys[suiteIdx] || 'alps';
    const d = destinations[key];
    document.getElementById('sd-counter').textContent = `${suiteIdx + 1} / ${filteredKeys.length}`;
    document.getElementById('sd-progress-fill').style.width = `${((suiteIdx + 1) / filteredKeys.length) * 100}%`;
    document.getElementById('sd-img').src = d.img;
    document.getElementById('sd-region').textContent = d.region;
    document.getElementById('sd-title').textContent = d.title;
    document.getElementById('sd-desc').textContent = d.desc;
    document.getElementById('sd-specs').textContent = `PRIVATE CONCIERGE • UP TO 6 GUESTS • ${formatNightlyRate(d.price)}`;
  }

  document.querySelectorAll('#sd-filters .sd-filter').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#sd-filters .sd-filter').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.cat;
      filteredKeys = cat === 'all'
        ? ['alps', 'amalfi', 'kyoto', 'maldives']
        : ['alps', 'amalfi', 'kyoto', 'maldives'].filter((k) => suiteCategories[k] === cat);
      suiteIdx = 0;
      renderSuiteDrawer();
      playUiTick(620);
    });
  });

  function toggleSuiteDrawer(open) {
    if (suiteDrawer) suiteDrawer.classList.toggle('open', open);
    if (suiteBackdrop) suiteBackdrop.classList.toggle('open', open);
    if (open) renderSuiteDrawer();
    playUiTick(open ? 660 : 440);
  }

  const openDrawerBtn = document.getElementById('open-suite-drawer');
  const closeDrawerBtn = document.getElementById('close-suite-drawer');
  if (openDrawerBtn) openDrawerBtn.addEventListener('click', () => toggleSuiteDrawer(true));
  if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', () => toggleSuiteDrawer(false));
  if (suiteBackdrop) suiteBackdrop.addEventListener('click', () => toggleSuiteDrawer(false));

  const sdPrev = document.getElementById('sd-prev');
  const sdNext = document.getElementById('sd-next');
  const sdJump = document.getElementById('sd-jump');
  if (sdPrev) sdPrev.addEventListener('click', () => { suiteIdx = (suiteIdx - 1 + filteredKeys.length) % filteredKeys.length; renderSuiteDrawer(); playUiTick(540); });
  if (sdNext) sdNext.addEventListener('click', () => { suiteIdx = (suiteIdx + 1) % filteredKeys.length; renderSuiteDrawer(); playUiTick(600); });
  if (sdJump) {
    sdJump.addEventListener('click', () => {
      selectDestination(filteredKeys[suiteIdx] || 'alps');
      toggleSuiteDrawer(false);
      const globeSec = document.getElementById('globe-explorer');
      if (globeSec) globeSec.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // 13. MAGNETIC EDITORIAL CURSOR RING
  const edCursor = document.getElementById('editorial-cursor');
  if (edCursor && window.matchMedia('(pointer: fine)').matches) {
    let cx = -100, cy = -100, tx = -100, ty = -100;
    window.addEventListener('mousemove', (e) => { tx = e.clientX; ty = e.clientY; });
    function moveCursor() {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      edCursor.style.left = `${cx}px`;
      edCursor.style.top = `${cy}px`;
      requestAnimationFrame(moveCursor);
    }
    moveCursor();
    document.querySelectorAll('a, button, .hotspot-pin, .ag-card').forEach((el) => {
      el.addEventListener('mouseenter', () => edCursor.classList.add('active'));
      el.addEventListener('mouseleave', () => edCursor.classList.remove('active'));
    });
  }

  // 12. SON DAVEN WINTER / SUMMER SEASON TOGGLE & FAQ ACCORDION
  let activeSeason = 'winter';
  document.querySelectorAll('.season-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeSeason = btn.dataset.season;
      document.querySelectorAll('.season-btn').forEach((b) => b.classList.toggle('active', b === btn));
      const d = destinations[activeDestKey];
      const lbl = document.getElementById('wi-dest-label');
      const condEl = document.getElementById('wc-condition');
      const tempEl = document.getElementById('wc-temp');
      if (activeSeason === 'summer') {
        if (lbl) lbl.textContent = `${d.key.toUpperCase()} // SUMMER EDITION`;
        if (condEl) condEl.textContent = 'HIGHLAND SUNSHINE';
        if (tempEl) tempEl.textContent = d.key === 'alps' ? '19°C' : d.key === 'kyoto' ? '27°C' : '31°C';
      } else {
        if (lbl) lbl.textContent = d.label;
        if (condEl) condEl.textContent = d.weather.cond;
        if (tempEl) tempEl.textContent = d.weather.temp;
      }
    });
  });

  document.querySelectorAll('.faq-ed-q').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-ed-item');
      const open = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
  });

  selectDestination('alps');
})();
