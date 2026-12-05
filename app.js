(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // -----------------------------
  // Data: Split-Screen 3D Story Steps
  // -----------------------------
  const SPLIT_STATES = [
    {
      id: 'LOG // INTERCEPT-01A',
      mode: '3D DISH RECEIVER',
      title: 'Sub-Quantum Phase Reflection Array',
      caption: 'CARRIER: 212.6004 MHz · PARITY: 99.998% · ANOMALOUS PULSE LOCKED',
      rx: 0.44,
      ry: 0.35,
      zoom: 1.0,
      wireMix: 0.18
    },
    {
      id: 'LOG // PROOF-02B',
      mode: '3D SOLAR TELEMETRY',
      title: 'Predictive Solar Coordinates (+14m Ahead)',
      caption: 'AR3912 · N18 W42 · X2.44 FLARE PREDICTED BEFORE ORBITAL SENSORS',
      rx: 0.32,
      ry: 1.05,
      zoom: 1.08,
      wireMix: 0.45
    },
    {
      id: 'LOG // DECODE-03C',
      mode: 'CAD DATA-CUBE X-RAY',
      title: 'Multi-Layer Parity & Packet Reconstruction',
      caption: 'CHRONO-PHASE v9 · SLICING TECH, SCIENCE, CLIMATE & CIV FRAMES',
      rx: 0.56,
      ry: 1.85,
      zoom: 1.12,
      wireMix: 0.95
    },
    {
      id: 'LOG // RELEASE-04D',
      mode: 'TWO-WAY CENTURY BRIDGE',
      title: 'Open 2026 ↔ 2126 Public Relay',
      caption: 'ACCESS: PUBLIC COMMONS · BI-DIRECTIONAL ECHO BUFFER ACTIVE',
      rx: 0.38,
      ry: 2.6,
      zoom: 1.04,
      wireMix: 0.55
    }
  ];

  // -----------------------------
  // Data: Featured Transmissions
  // -----------------------------
  const TRANSMISSIONS = [
    {
      id: 'msg-001',
      code: 'MSG-001',
      domain: 'environment',
      domainLabel: 'ENVIRONMENT',
      waveFreq: 0.028,
      title: 'The Quiet Oceans & The Atmospheric Accord',
      sender: 'From: Coastal Restoration Registry, Sector 2126',
      integrity: 98.4,
      reconstructedIntegrity: 99.9,
      preview: 'How pelagic kelp belts and basalt mineralization brought CO₂ down to 318 ppm by 2112.',
      paragraphs: [
        'In 2026, you still measure oceans by shipping lanes and thermal anomalies. By 2094, the Coastal Accord retired deep-sea acoustic trawling and seeded 1.8 million square kilometers of self-anchoring mineralizing kelp forests.',
        'Combined with enhanced silicate weathering along volcanic coastlines, atmospheric carbon began falling 4.1 ppm per year without blocking sunlight.',
        'If you stand beside the Arabian Sea in our century, you can hear {frag:whale pods migrating sixty miles offshore|whales returning sixty miles from shore}—a sound your generation feared would vanish.'
      ],
      rawHex: `0x2126 0x0001 :: [ENV_ACCORD_LOG]\nSHA3-512: 9f44c0e1a8b7...77c2\nPAYLOAD:\n49 6E 20 32 30 32 36 2C 20 79 6F 75 20 73 74 69\n6C 6C 20 6D 65 61 73 75 72 65 20 6F 63 65 61 6E\n[SYNC_FRAME: KELP_CARBON_318PPM_TARGET_ACHIEVED]`
    },
    {
      id: 'msg-004',
      code: 'MSG-004',
      domain: 'technology',
      domainLabel: 'TECHNOLOGY',
      waveFreq: 0.044,
      title: 'Post-Silicon Bio-Photonic Lattices',
      sender: 'From: Zurich Optical Substrate Collective, 2126',
      integrity: 94.1,
      reconstructedIntegrity: 99.6,
      preview: 'Why massive cooling towers disappeared when compute moved from electrons to living photonics.',
      paragraphs: [
        'Your data centers consume rivers to cool copper and silicon. Around 2064, energy rationing forced engineers to abandon electron resistance altogether.',
        'We grow computational lattices inside transparent biopolymer wafers doped with engineered diatom optics. Light passes through without heat dissipation, delivering {frag:[SIGNAL_LOSS_88%]|14.2 petabits per second at 0.2% of 2026 power}.',
        'Every school library in 2126 holds more inference capacity on a windowpane than an entire 2026 hyperscale campus.'
      ],
      rawHex: `0x2126 0x0004 :: [TECH_BIOPHOTON]\nSHA3-512: 3b19f8d209c1...14a9\nPAYLOAD:\n59 6F 75 72 20 64 61 74 61 20 63 65 6E 74 65 72\n73 20 63 6F 6E 73 75 6D 65 20 72 69 76 65 72 73\n[OPTIC_SUBSTRATE: ZERO_THERMAL_OVERHEAD_CONFIRMED]`
    },
    {
      id: 'msg-009',
      code: 'MSG-009',
      domain: 'science',
      domainLabel: 'SCIENCE',
      waveFreq: 0.056,
      title: 'Non-Local Chronometric Phase Echoes',
      sender: 'From: CERN-Meridian Vacuum Lab, 2126',
      integrity: 91.7,
      reconstructedIntegrity: 98.8,
      preview: 'The discovery that enabled backward-causal information bridges across a 100-year harmonic.',
      paragraphs: [
        'Nothing with rest mass can travel backward in time—that rule still holds in 2126. What we found in 2119 is far subtler: phase-locked vacuum cavities exhibit a {frag:[CORRUPTED_EIGENSTATE]|100-year harmonic boundary reflection}.',
        'Think of it not as sending a letter upstream, but as plucking a string long enough for the standing wave to resonate at an earlier node.',
        'Because energy requirements scale exponentially, we can only sustain narrow text packets at 212.6 MHz—and only for 72 hours.'
      ],
      rawHex: `0x2126 0x0009 :: [SCI_CHRONOPHASE]\nSHA3-512: 88e2a1004fd9...c031\nPAYLOAD:\n4E 6F 74 68 69 6E 67 20 77 69 74 68 20 72 65 73\n74 20 6D 61 73 73 20 63 61 6E 20 74 72 61 76 65\n[RESONANCE_NODE: DELTA_T_100YRS_WINDOW_72H]`
    },
    {
      id: 'msg-014',
      code: 'MSG-014',
      domain: 'civilization',
      domainLabel: 'CIVILIZATION',
      waveFreq: 0.036,
      title: 'Why We Chose December 2026',
      sender: 'From: Elena Sato, Civic Memory Archive, 2126',
      integrity: 86.2,
      reconstructedIntegrity: 97.4,
      preview: 'A personal transmission explaining why 2126 reached back to our exact week.',
      paragraphs: [
        'Our historians argued for months over which decade to contact. If we aimed too early, receivers would mistake the packet for static. Too late, and the decisions shaping our biosphere would already be locked in.',
        'You live at the hinge point. Your algorithms, energy treaties, and civic trust are still soft clay. We did not transmit blueprints because you must build your own future—we transmitted proof that {frag:[PACKET_FRAGMENT_LOST]|humanity made it through the bottleneck}.',
        'Keep the public relay open. When our 72-hour resonance fades, your own archives become the message we inherit.'
      ],
      rawHex: `0x2126 0x0014 :: [CIV_HINGE_2026]\nSHA3-512: 71d0c945be22...9e80\nPAYLOAD:\n59 6F 75 20 6C 69 76 65 20 61 74 20 74 68 65 20\n68 69 6E 67 65 20 70 6F 69 6E 74 2E 2E 2E\n[HUMAN_NOTE: DO_NOT_LOSE_HOPE_IN_2026]`
    }
  ];

  // -----------------------------
  // Data: Discovery Modal Details
  // -----------------------------
  const DISCOVERIES = {
    tech: {
      tag: 'PILLAR 01 · FUTURE TECHNOLOGY',
      title: 'Bio-Photonic Living Compute',
      summary: 'By encoding logic gates inside optically active crystalline diatom lattices, 2126 eliminated thermal bottlenecks and industrial water cooling.',
      baseline2026: 'High-wattage silicon GPUs, massive freshwater cooling loops, and rare-earth supply chains.',
      reality2126: 'Self-repairing photonic glass tiles operating at ambient room temperature with 99.8% lower energy draw.',
      source: 'Verified in MSG-004 · Zurich Optical Substrate Collective'
    },
    science: {
      tag: 'PILLAR 02 · SCIENTIFIC DISCOVERY',
      title: 'Chronometric Phase Echoes',
      summary: 'A narrow informational bridge formed when entangled vacuum cavities lock across century-scale harmonic intervals.',
      baseline2026: 'Backward-in-time communication considered strictly impossible outside speculative equations.',
      reality2126: 'Zero-mass phase modulation permits low-bandwidth text packets across an exact 100.00-year boundary.',
      source: 'Verified in MSG-009 · CERN-Meridian Vacuum Lab'
    },
    climate: {
      tag: 'PILLAR 03 · ENVIRONMENTAL CHANGE',
      title: 'Stratospheric & Ocean Recovery',
      summary: 'Coordinated marine kelp restoration and automated coastal mineralization reversed centuries of carbon accumulation.',
      baseline2026: 'Atmospheric CO₂ near 426 ppm, bleached coral corridors, and rising ocean heatwaves.',
      reality2126: 'Stabilized 318 ppm atmosphere, +64% reef regeneration, and protected acoustic ocean sanctuaries.',
      source: 'Verified in MSG-001 · Coastal Restoration Registry'
    },
    civilization: {
      tag: 'PILLAR 04 · HUMAN CIVILIZATION',
      title: 'Post-Scarcity Federated Commons',
      summary: 'Abundant clean orbital power and open local fabrication shifted societies from overwork to ecological stewardship and cultural preservation.',
      baseline2026: '40+ hour workweeks, centralized resource fragility, and rapid loss of indigenous languages.',
      reality2126: '18-hour civic workweek average, 100% clean regional micro-grids, and 1,420 revitalized languages.',
      source: 'Verified in MSG-014 · Civic Memory Archive'
    }
  };

  // -----------------------------
  // 3D Projection Math Helpers
  // -----------------------------
  function lerp(a, b, t) { return a + (b - a) * t; }
  function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }
  function smoothstep(e0, e1, x) {
    const t = clamp((x - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  }

  function project3D(x, y, z, rx, ry, rz, camDist, cx, cy, focal) {
    const cosX = Math.cos(rx), sinX = Math.sin(rx);
    const y1 = y * cosX - z * sinX;
    const z1 = y * sinX + z * cosX;

    const cosY = Math.cos(ry), sinY = Math.sin(ry);
    const x2 = x * cosY + z1 * sinY;
    const z2 = -x * sinY + z1 * cosY;

    const cosZ = Math.cos(rz), sinZ = Math.sin(rz);
    const x3 = x2 * cosZ - y1 * sinZ;
    const y3 = x2 * sinZ + y1 * cosZ;

    const pz = z2 + camDist;
    if (pz <= 20) return null;
    const scale = focal / (focal + pz);
    return { x: cx + x3 * scale, y: cy + y3 * scale, z: pz, scale };
  }

  function draw3DBox(ctx, cx, cy, focal, camDist, rx, ry, rz, bx, by, bz, w, h, d, fillStyle, strokeStyle) {
    const hw = w / 2, hh = h / 2, hd = d / 2;
    const corners = [
      [-hw, -hh, -hd], [hw, -hh, -hd], [hw, hh, -hd], [-hw, hh, -hd],
      [-hw, -hh, hd], [hw, -hh, hd], [hw, hh, hd], [-hw, hh, hd]
    ].map(([vx, vy, vz]) => project3D(bx + vx, by + vy, bz + vz, rx, ry, rz, camDist, cx, cy, focal));

    if (corners.some((c) => !c)) return;

    const faces = [
      [0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4],
      [2, 3, 7, 6], [1, 2, 6, 5], [0, 3, 7, 4]
    ];

    const sorted = faces
      .map((f) => ({
        f,
        avgZ: (corners[f[0]].z + corners[f[1]].z + corners[f[2]].z + corners[f[3]].z) / 4
      }))
      .sort((a, b) => b.avgZ - a.avgZ);

    for (const item of sorted) {
      const [a, b, c, dIdx] = item.f;
      ctx.beginPath();
      ctx.moveTo(corners[a].x, corners[a].y);
      ctx.lineTo(corners[b].x, corners[b].y);
      ctx.lineTo(corners[c].x, corners[c].y);
      ctx.lineTo(corners[dIdx].x, corners[dIdx].y);
      ctx.closePath();
      if (fillStyle) {
        ctx.fillStyle = fillStyle;
        ctx.fill();
      }
      if (strokeStyle) {
        ctx.strokeStyle = strokeStyle;
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }
    }
  }

  function draw3DRing(ctx, cx, cy, focal, camDist, rx, ry, rz, ox, oy, oz, radius, segs, strokeStyle, lineWidth = 1.3) {
    ctx.beginPath();
    let started = false;
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const pt = project3D(ox + Math.cos(a) * radius, oy, oz + Math.sin(a) * radius, rx, ry, rz, camDist, cx, cy, focal);
      if (!pt) continue;
      if (!started) {
        ctx.moveTo(pt.x, pt.y);
        started = true;
      } else {
        ctx.lineTo(pt.x, pt.y);
      }
    }
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }

  // Draw a curved 3D Parabolic Dish Bowl
  function draw3DDish(ctx, cx, cy, focal, camDist, rx, ry, rz, dishY, dishR, depth, tiltAngle, strokeCol, fillCol, focalCol) {
    const rings = 4;
    const ribs = 10;
    const cosT = Math.cos(tiltAngle), sinT = Math.sin(tiltAngle);

    function dishPt(rNorm, theta) {
      const lx = Math.cos(theta) * (rNorm * dishR);
      const lz = Math.sin(theta) * (rNorm * dishR);
      const ly = -(rNorm * rNorm) * depth;
      // Tilt dish upward toward sky
      const ty = ly * cosT - lz * sinT;
      const tz = ly * sinT + lz * cosT;
      return project3D(lx, dishY + ty, tz, rx, ry, rz, camDist, cx, cy, focal);
    }

    // Concentric parabolic rings
    for (let r = 1; r <= rings; r++) {
      const rNorm = r / rings;
      ctx.beginPath();
      let started = false;
      for (let s = 0; s <= 32; s++) {
        const pt = dishPt(rNorm, (s / 32) * Math.PI * 2);
        if (!pt) continue;
        if (!started) { ctx.moveTo(pt.x, pt.y); started = true; }
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.closePath();
      if (r === rings && fillCol) {
        ctx.fillStyle = fillCol;
        ctx.fill();
      }
      ctx.strokeStyle = strokeCol;
      ctx.lineWidth = r === rings ? 1.8 : 1.0;
      ctx.stroke();
    }

    // Radial ribs
    for (let i = 0; i < ribs; i++) {
      const theta = (i / ribs) * Math.PI * 2;
      const center = dishPt(0, 0);
      const rim = dishPt(1, theta);
      const mid = dishPt(0.55, theta);
      if (center && mid && rim) {
        ctx.beginPath();
        ctx.moveTo(center.x, center.y);
        ctx.lineTo(mid.x, mid.y);
        ctx.lineTo(rim.x, rim.y);
        ctx.strokeStyle = strokeCol;
        ctx.lineWidth = 1.05;
        ctx.stroke();
      }
    }

    // Collector spire at focal point
    const base = dishPt(0, 0);
    const tipLocalY = -depth * 1.45;
    const tip = project3D(0, dishY + tipLocalY * cosT, tipLocalY * sinT, rx, ry, rz, camDist, cx, cy, focal);
    if (base && tip) {
      ctx.beginPath();
      ctx.moveTo(base.x, base.y);
      ctx.lineTo(tip.x, tip.y);
      ctx.strokeStyle = focalCol;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(tip.x, tip.y, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = focalCol;
      ctx.fill();
    }
    return tip;
  }

  function drawCalloutPin(ctx, pt, dx, dy, label, color) {
    if (!pt) return;
    const ex = pt.x + dx;
    const ey = pt.y + dy;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
    ctx.lineTo(ex, ey);
    ctx.lineTo(ex + (dx >= 0 ? 52 : -52), ey);
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.1;
    ctx.stroke();

    ctx.font = '600 10px "JetBrains Mono", monospace';
    ctx.fillStyle = color;
    ctx.textAlign = dx >= 0 ? 'left' : 'right';
    ctx.fillText(label, ex + (dx >= 0 ? 4 : -4), ey - 5);
  }

  // -----------------------------
  // Helper: Cryptographic Scramble Sweep
  // -----------------------------
  const CIPHER_GLYPHS = '0123456789ABCDEF#%*ΔΩ';

  function scrambleReveal(element, finalText, durationMs = 320) {
    if (!element) return;
    if (prefersReducedMotion) {
      element.textContent = finalText;
      return;
    }
    const start = performance.now();
    const len = finalText.length;

    function tick(now) {
      const progress = Math.min(1, (now - start) / durationMs);
      const lockedCount = Math.floor(progress * len);
      let out = '';
      for (let i = 0; i < len; i++) {
        const ch = finalText[i];
        if (i < lockedCount || ch === ' ' || ch === '·' || ch === '—') out += ch;
        else out += CIPHER_GLYPHS[Math.floor(Math.random() * CIPHER_GLYPHS.length)];
      }
      element.textContent = out;
      if (progress < 1) requestAnimationFrame(tick);
      else element.textContent = finalText;
    }
    requestAnimationFrame(tick);
  }

  // -----------------------------
  // Global State
  // -----------------------------
  let currentFreq = 212.6;
  let pointerX = 0;
  let pointerY = 0;
  const floatingChips = document.querySelectorAll('.floating-chip[data-float-depth]');

  window.addEventListener('pointermove', (e) => {
    pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
    pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    if (!prefersReducedMotion) {
      floatingChips.forEach((chip) => {
        const depth = Number(chip.dataset.floatDepth) || 16;
        chip.style.setProperty('--fx', `${(-pointerX * depth).toFixed(1)}px`);
        chip.style.setProperty('--fy', `${(-pointerY * depth).toFixed(1)}px`);
      });
    }
  }, { passive: true });

  // -----------------------------
  // 1. Live Dual-Century Clocks + Countdown
  // -----------------------------
  const clock2026El = document.getElementById('clock-2026');
  const clock2126El = document.getElementById('clock-2126');
  const countdownEl = document.getElementById('window-countdown');
  const windowCloseMs = Date.UTC(2026, 11, 7, 10, 30, 0);

  function pad2(n) { return String(n).padStart(2, '0'); }

  function updateClocks() {
    const now = new Date();
    const y = now.getFullYear();
    const m = pad2(now.getMonth() + 1);
    const d = pad2(now.getDate());
    const hh = pad2(now.getHours());
    const mm = pad2(now.getMinutes());
    const ss = pad2(now.getSeconds());

    if (clock2026El) clock2026El.textContent = `${y}.${m}.${d} · ${hh}:${mm}:${ss}`;
    if (clock2126El) clock2126El.textContent = `${y + 100}.${m}.${d} · ${hh}:${mm}:${ss}`;

    if (countdownEl) {
      const diff = Math.max(0, windowCloseMs - now.getTime());
      const totalSec = Math.floor(diff / 1000);
      const hrs = Math.floor(totalSec / 3600);
      const mins = Math.floor((totalSec % 3600) / 60);
      const secs = totalSec % 60;
      countdownEl.textContent = `${pad2(hrs)}:${pad2(mins)}:${pad2(secs)}`;
    }
  }
  updateClocks();
  setInterval(updateClocks, 1000);

  // -----------------------------
  // 2. Scroll-Driven 3D Cinema Stage (#cinema-3d-canvas)
  // -----------------------------
  const cinemaTrack = document.getElementById('cinema-stage');
  const cinemaCanvas = document.getElementById('cinema-3d-canvas');
  const cinemaBeats = document.querySelectorAll('.cinema-beat');
  const phaseLabelEl = document.getElementById('cinema-phase-label');

  let cinemaProgress = 0;

  function updateCinemaProgress() {
    if (!cinemaTrack) return;
    const rect = cinemaTrack.getBoundingClientRect();
    const maxScroll = Math.max(1, cinemaTrack.offsetHeight - window.innerHeight);
    cinemaProgress = clamp(-rect.top / maxScroll, 0, 1);

    const activeBeat = cinemaProgress < 0.34 ? 0 : cinemaProgress < 0.68 ? 1 : 2;
    cinemaBeats.forEach((beat, idx) => beat.classList.toggle('is-active', idx === activeBeat));

    if (phaseLabelEl) {
      if (activeBeat === 0) phaseLabelEl.textContent = 'PHASE 01 / 03 · SILHOUETTE';
      else if (activeBeat === 1) phaseLabelEl.textContent = 'PHASE 02 / 03 · 3D ORBIT';
      else phaseLabelEl.textContent = 'PHASE 03 / 03 · CAD WIREFRAME';
    }
  }

  window.addEventListener('scroll', updateCinemaProgress, { passive: true });
  updateCinemaProgress();

  if (cinemaCanvas) {
    const ctx = cinemaCanvas.getContext('2d');
    let cw = 0;
    let ch = 0;
    let time = 0;

    const relayTowers = [
      { x: -175, z: -135, h: 74, w: 34 },
      { x: 185, z: -120, h: 68, w: 32 },
      { x: -165, z: 130, h: 62, w: 30 },
      { x: 175, z: 138, h: 86, w: 38 },
      { x: -255, z: 12, h: 52, w: 28 },
      { x: 260, z: -8, h: 56, w: 28 }
    ];

    const particles3D = Array.from({ length: 180 }, () => ({
      x: (Math.random() - 0.5) * 980,
      y: (Math.random() - 0.5) * 460,
      z: (Math.random() - 0.5) * 760,
      r: Math.random() * 1.8 + 0.6
    }));

    function resizeCinema() {
      cw = cinemaCanvas.width = cinemaCanvas.offsetWidth || window.innerWidth;
      ch = cinemaCanvas.height = cinemaCanvas.offsetHeight || window.innerHeight;
    }
    resizeCinema();
    window.addEventListener('resize', resizeCinema);

    function renderCinema() {
      const cx = cw * 0.5;
      const cy = ch * 0.54;
      const focal = Math.min(cw, ch) * 0.74;
      const p = cinemaProgress;

      const orbitMix = smoothstep(0.16, 0.56, p);
      const wireMix = smoothstep(0.55, 0.88, p);

      const rx = lerp(0.1, 0.58, orbitMix) + pointerY * 0.06;
      const ry = lerp(0.18, 0.88, orbitMix) + lerp(0, 0.95, wireMix) + Math.sin(time * 0.25) * 0.08 + pointerX * 0.09;
      const rz = lerp(0, -0.05, orbitMix);
      const camDist = lerp(340, 495, orbitMix) - wireMix * 60;

      const signedOffset = currentFreq - 212.6;
      const lockQuality = Math.max(0, 1 - Math.abs(signedOffset) / 20);

      ctx.fillStyle = '#040509';
      ctx.fillRect(0, 0, cw, ch);

      // Warm Amber Backlight Bloom (Silhouette -> Orbit)
      const amberAlpha = (1 - wireMix) * 0.36;
      if (amberAlpha > 0.01) {
        const bgGrad = ctx.createRadialGradient(cx, cy + 8, 22, cx, cy, Math.max(cw, ch) * 0.56);
        bgGrad.addColorStop(0, `rgba(245, 158, 11, ${amberAlpha.toFixed(3)})`);
        bgGrad.addColorStop(0.45, `rgba(232, 185, 49, ${(amberAlpha * 0.36).toFixed(3)})`);
        bgGrad.addColorStop(1, 'rgba(4, 5, 9, 0)');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, cw, ch);
      }

      if (wireMix > 0.05) {
        const cyanGlow = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.max(cw, ch) * 0.48);
        cyanGlow.addColorStop(0, `rgba(56, 189, 248, ${(wireMix * 0.19).toFixed(3)})`);
        cyanGlow.addColorStop(1, 'rgba(4, 5, 9, 0)');
        ctx.fillStyle = cyanGlow;
        ctx.fillRect(0, 0, cw, ch);
      }

      // 3D Ground Perspective Grid
      const gridAlpha = 0.07 + orbitMix * 0.13 + wireMix * 0.13;
      ctx.strokeStyle = wireMix > 0.5
        ? `rgba(56, 189, 248, ${gridAlpha.toFixed(3)})`
        : `rgba(232, 185, 49, ${gridAlpha.toFixed(3)})`;
      ctx.lineWidth = 1;

      for (let gx = -360; gx <= 360; gx += 60) {
        const a = project3D(gx, 66, -360, rx, ry, rz, camDist, cx, cy, focal);
        const b = project3D(gx, 66, 360, rx, ry, rz, camDist, cx, cy, focal);
        if (a && b) { ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
      }
      for (let gz = -360; gz <= 360; gz += 60) {
        const a = project3D(-360, 66, gz, rx, ry, rz, camDist, cx, cy, focal);
        const b = project3D(360, 66, gz, rx, ry, rz, camDist, cx, cy, focal);
        if (a && b) { ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
      }

      // Expanding 3D Shockwave Pulse Rings across the Observatory Floor
      for (let k = 0; k < 3; k++) {
        const pulsePhase = ((time * 0.45 + k * 0.33) % 1);
        const r = 65 + pulsePhase * 240;
        const alpha = (1 - pulsePhase) * 0.32 * lockQuality;
        draw3DRing(
          ctx, cx, cy, focal, camDist, rx, ry, rz, 0, 64, 0, r, 48,
          wireMix > 0.5 ? `rgba(56, 189, 248, ${alpha.toFixed(3)})` : `rgba(232, 185, 49, ${alpha.toFixed(3)})`,
          1.4
        );
      }

      // Volumetric 3D Starfield Particles
      for (const pt of particles3D) {
        const proj = project3D(pt.x, pt.y, pt.z, rx * 0.5, ry * 0.7 + time * 0.04, 0, camDist + 80, cx, cy, focal);
        if (!proj) continue;
        ctx.beginPath();
        ctx.arc(proj.x, proj.y, Math.max(0.6, pt.r * proj.scale * 1.35), 0, Math.PI * 2);
        ctx.fillStyle = wireMix > 0.5 ? 'rgba(56, 189, 248, 0.45)' : 'rgba(232, 185, 49, 0.48)';
        ctx.fill();
      }

      // Outer Relay Towers + Energy Conduits
      const towerVis = smoothstep(0.14, 0.54, p);
      if (towerVis > 0.02) {
        const fillCol = wireMix > 0.65
          ? `rgba(8, 20, 32, ${(0.32 * towerVis).toFixed(2)})`
          : `rgba(12, 11, 10, ${(0.9 * towerVis).toFixed(2)})`;
        const edgeCol = wireMix > 0.4
          ? `rgba(56, 189, 248, ${(lerp(0.25, 0.85, wireMix) * towerVis).toFixed(2)})`
          : `rgba(245, 158, 11, ${(0.6 * towerVis).toFixed(2)})`;

        for (const t of relayTowers) {
          draw3DBox(ctx, cx, cy, focal, camDist, rx, ry, rz, t.x, 66 - t.h / 2, t.z, t.w, t.h, t.w, fillCol, edgeCol);
          const topPt = project3D(t.x, 66 - t.h, t.z, rx, ry, rz, camDist, cx, cy, focal);
          const corePt = project3D(0, -18, 0, rx, ry, rz, camDist, cx, cy, focal);
          if (topPt && corePt && lockQuality > 0.35) {
            ctx.beginPath();
            ctx.moveTo(topPt.x, topPt.y);
            ctx.lineTo(corePt.x, corePt.y);
            ctx.strokeStyle = wireMix > 0.5
              ? `rgba(56, 189, 248, ${(0.36 * towerVis).toFixed(2)})`
              : `rgba(232, 185, 49, ${(0.32 * towerVis).toFixed(2)})`;
            ctx.lineWidth = 1.1;
            ctx.stroke();
          }
        }
      }

      // Central Observatory Pedestal + Detailed 3D Curved Parabolic Dish
      const coreFill = wireMix > 0.6 ? 'rgba(8, 22, 34, 0.32)' : 'rgba(10, 10, 13, 0.94)';
      const coreStroke = wireMix > 0.35
        ? `rgba(56, 189, 248, ${lerp(0.45, 0.95, wireMix).toFixed(2)})`
        : 'rgba(245, 158, 11, 0.84)';

      draw3DBox(ctx, cx, cy, focal, camDist, rx, ry, rz, 0, 38, 0, 128, 56, 76, coreFill, coreStroke);
      draw3DBox(ctx, cx, cy, focal, camDist, rx, ry, rz, 0, -2, 0, 52, 28, 52, coreFill, coreStroke);

      const dishTip = draw3DDish(
        ctx, cx, cy, focal, camDist, rx, ry + Math.sin(time * 0.3) * 0.08, rz,
        -22, 92, 42, -0.45,
        coreStroke,
        wireMix > 0.6 ? 'rgba(56, 189, 248, 0.08)' : 'rgba(18, 14, 10, 0.72)',
        wireMix > 0.4 ? '#38BDF8' : '#E8B931'
      );

      // Incoming 2126 Photon Beam Shooting Into Dish Collector
      const beamSource = project3D(220, -240, -180, rx, ry, rz, camDist, cx, cy, focal);
      if (dishTip && beamSource && lockQuality > 0.25) {
        ctx.beginPath();
        ctx.moveTo(beamSource.x, beamSource.y);
        ctx.lineTo(dishTip.x, dishTip.y);
        ctx.strokeStyle = wireMix > 0.45 ? 'rgba(56, 189, 248, 0.42)' : 'rgba(232, 185, 49, 0.45)';
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // Moving luminous packet traveling down the beam
        const pktT = (time * 0.75) % 1;
        const px = lerp(beamSource.x, dishTip.x, pktT);
        const py = lerp(beamSource.y, dishTip.y, pktT);
        ctx.beginPath();
        ctx.arc(px, py, 3.8, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
      }

      // Concentric 3D Chrono-Horizon Gimbal Rings
      const dishSpin = time * 0.55 + signedOffset * 0.15;
      draw3DRing(ctx, cx, cy, focal, camDist, rx + 0.55, ry + dishSpin, 0.2, 0, -22, 0, 128, 56,
        wireMix > 0.4 ? 'rgba(56, 189, 248, 0.85)' : 'rgba(232, 185, 49, 0.88)', 1.8);
      draw3DRing(ctx, cx, cy, focal, camDist, rx - 0.55, ry - dishSpin * 0.8, 0.35, 0, -22, 0, 102, 48,
        'rgba(56, 189, 248, 0.62)', 1.4);

      // Phase 3 CAD Callout Pins & Laser Scan Sweep
      if (wireMix > 0.45 && cw > 640) {
        ctx.save();
        ctx.globalAlpha = smoothstep(0.45, 0.85, wireMix);
        drawCalloutPin(ctx, dishTip, 65, -42, '212.6 MHz LOCK', '#38BDF8');
        const baseCorner = project3D(-64, 38, 38, rx, ry, rz, camDist, cx, cy, focal);
        drawCalloutPin(ctx, baseCorner, -68, 32, 'PARITY 99.998%', '#E8B931');
        ctx.restore();
      }

      if (wireMix > 0.2 && !prefersReducedMotion) {
        const scanY = (time * 95) % ch;
        const scanGrad = ctx.createLinearGradient(0, scanY - 18, 0, scanY + 18);
        scanGrad.addColorStop(0, 'rgba(56, 189, 248, 0)');
        scanGrad.addColorStop(0.5, `rgba(56, 189, 248, ${(0.24 * wireMix).toFixed(2)})`);
        scanGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = scanGrad;
        ctx.fillRect(0, scanY - 18, cw, 36);
      }

      if (!prefersReducedMotion) {
        time += 0.016;
        requestAnimationFrame(renderCinema);
      }
    }
    renderCinema();
  }

  // -----------------------------
  // 3. Stage 3 Sticky Split-Screen 3D Schematic (4 Unique 3D Scenes)
  // -----------------------------
  const storyCards = document.querySelectorAll('.story-step-card');
  const splitCanvas = document.getElementById('split-3d-canvas');
  const splitIdEl = document.getElementById('split-viewport-id');
  const splitModeEl = document.getElementById('split-viewport-mode');
  const splitTitleEl = document.getElementById('split-viewport-title');
  const splitCaptionEl = document.getElementById('split-viewport-caption');

  let activeSplitStep = 0;
  let splitCam = { rx: 0.44, ry: 0.35, zoom: 1.0, wireMix: 0.18 };

  function setSplitStep(index) {
    if (index < 0 || index >= SPLIT_STATES.length) return;
    if (activeSplitStep === index && storyCards[index]?.classList.contains('is-active')) return;
    activeSplitStep = index;
    const st = SPLIT_STATES[index];

    storyCards.forEach((c, i) => c.classList.toggle('is-active', i === index));
    scrambleReveal(splitIdEl, st.id, 240);
    if (splitModeEl) splitModeEl.textContent = st.mode;
    scrambleReveal(splitTitleEl, st.title, 300);
    if (splitCaptionEl) splitCaptionEl.textContent = st.caption;
  }

  storyCards.forEach((card) => {
    const idx = Number(card.dataset.storyStep);
    card.addEventListener('click', () => setSplitStep(idx));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setSplitStep(idx);
      }
    });
  });

  if ('IntersectionObserver' in window) {
    const stepObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setSplitStep(Number(entry.target.dataset.storyStep));
      });
    }, { rootMargin: '-38% 0px -42% 0px', threshold: 0.1 });
    storyCards.forEach((c) => stepObs.observe(c));
  }

  if (splitCanvas) {
    const sCtx = splitCanvas.getContext('2d');
    let sTime = 0;

    function renderSplit3D() {
      const target = SPLIT_STATES[activeSplitStep];
      splitCam.rx = lerp(splitCam.rx, target.rx, 0.08);
      splitCam.ry = lerp(splitCam.ry, target.ry, 0.06);
      splitCam.zoom = lerp(splitCam.zoom, target.zoom, 0.08);
      splitCam.wireMix = lerp(splitCam.wireMix, target.wireMix, 0.08);

      const w = splitCanvas.width;
      const h = splitCanvas.height;
      const cx = w * 0.5;
      const cy = h * 0.52;
      const focal = 420 * splitCam.zoom;
      const camDist = 360;
      const rx = splitCam.rx + pointerY * 0.08;
      const ry = splitCam.ry + sTime * 0.28 + pointerX * 0.12;

      sCtx.fillStyle = '#04060a';
      sCtx.fillRect(0, 0, w, h);

      // CAD Ground Grid
      sCtx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
      sCtx.lineWidth = 1;
      for (let gx = -200; gx <= 200; gx += 50) {
        const a = project3D(gx, 82, -200, rx, ry, 0, camDist, cx, cy, focal);
        const b = project3D(gx, 82, 200, rx, ry, 0, camDist, cx, cy, focal);
        if (a && b) { sCtx.beginPath(); sCtx.moveTo(a.x, a.y); sCtx.lineTo(b.x, b.y); sCtx.stroke(); }
      }
      for (let gz = -200; gz <= 200; gz += 50) {
        const a = project3D(-200, 82, gz, rx, ry, 0, camDist, cx, cy, focal);
        const b = project3D(200, 82, gz, rx, ry, 0, camDist, cx, cy, focal);
        if (a && b) { sCtx.beginPath(); sCtx.moveTo(a.x, a.y); sCtx.lineTo(b.x, b.y); sCtx.stroke(); }
      }

      if (activeSplitStep === 0) {
        // Scene 0: 3D Parabolic Receiver Dish + Expanding Wave Ripples
        draw3DBox(sCtx, cx, cy, focal, camDist, rx, ry, 0, 0, 52, 0, 120, 44, 72, 'rgba(16, 18, 26, 0.92)', 'rgba(232, 185, 49, 0.78)');
        const tip = draw3DDish(sCtx, cx, cy, focal, camDist, rx, ry, 0, 10, 88, 38, -0.45, 'rgba(232, 185, 49, 0.88)', 'rgba(20, 18, 12, 0.7)', '#38BDF8');
        for (let k = 0; k < 3; k++) {
          const p = (sTime * 0.5 + k * 0.33) % 1;
          draw3DRing(sCtx, cx, cy, focal, camDist, rx, ry, 0, 0, 80, 0, 60 + p * 140, 40, `rgba(56, 189, 248, ${(1 - p) * 0.45})`, 1.4);
        }
        drawCalloutPin(sCtx, tip, 55, -30, '212.60 MHz', '#E8B931');
      } else if (activeSplitStep === 1) {
        // Scene 1: 3D Solar Sphere + Erupting Flare Arc + Lock Reticle
        const R = 74;
        for (let lat = -2; lat <= 2; lat++) {
          const yOff = (lat / 3) * R;
          const rLat = Math.sqrt(Math.max(4, R * R - yOff * yOff));
          draw3DRing(sCtx, cx, cy, focal, camDist, rx, ry, 0, 0, yOff - 10, 0, rLat, 36, 'rgba(245, 158, 11, 0.55)', 1.2);
        }
        for (let lon = 0; lon < 6; lon++) {
          draw3DRing(sCtx, cx, cy, focal, camDist, rx + Math.PI / 2, ry + (lon / 6) * Math.PI, 0, 0, -10, 0, R, 36, 'rgba(232, 185, 49, 0.4)', 1.1);
        }
        // Erupting 3D Flare Arc
        sCtx.beginPath();
        let flareTarget = null;
        for (let i = 0; i <= 24; i++) {
          const t = i / 24;
          const a = -0.3 + t * 0.9;
          const arcLift = Math.sin(t * Math.PI) * (42 + Math.sin(sTime * 3) * 6);
          const pt = project3D(Math.cos(a) * (R + arcLift), -10 - Math.sin(a) * 40, Math.sin(a) * (R + arcLift), rx, ry, 0, camDist, cx, cy, focal);
          if (!pt) continue;
          if (i === 12) flareTarget = pt;
          if (i === 0) sCtx.moveTo(pt.x, pt.y);
          else sCtx.lineTo(pt.x, pt.y);
        }
        sCtx.strokeStyle = '#38BDF8';
        sCtx.lineWidth = 2.4;
        sCtx.stroke();
        drawCalloutPin(sCtx, flareTarget, 48, -32, 'AR3912 · +14m LEAD', '#38BDF8');
      } else if (activeSplitStep === 2) {
        // Scene 2: Exploded 3D Holographic CAD Data-Cube + Laser Scan
        const pulse = Math.sin(sTime * 1.4) * 14;
        draw3DBox(sCtx, cx, cy, focal, camDist, rx, ry, 0, 0, -10, 0, 140 + pulse, 140 + pulse, 140 + pulse, 'rgba(56, 189, 248, 0.05)', 'rgba(56, 189, 248, 0.55)');
        draw3DBox(sCtx, cx, cy, focal, camDist, rx + 0.25, -ry * 1.2, 0.2, 0, -10, 0, 96, 96, 96, 'rgba(232, 185, 49, 0.08)', 'rgba(232, 185, 49, 0.85)');
        draw3DBox(sCtx, cx, cy, focal, camDist, rx, ry * 1.6, 0, 0, -10, 0, 48, 48, 48, 'rgba(56, 189, 248, 0.22)', '#FFFFFF');

        if (!prefersReducedMotion) {
          const sy = (sTime * 115) % h;
          sCtx.fillStyle = 'rgba(56, 189, 248, 0.35)';
          sCtx.fillRect(0, sy, w, 3);
        }
      } else {
        // Scene 3: Twin Interlocking 2026 <-> 2126 3D Portal Rings + Figure-8 Orbiting Photons
        draw3DRing(sCtx, cx, cy, focal, camDist, rx + 0.55, ry * 0.4, 0.3, -64, -10, 0, 68, 44, 'rgba(56, 189, 248, 0.88)', 2.1);
        draw3DRing(sCtx, cx, cy, focal, camDist, rx - 0.45, -ry * 0.4, -0.3, 64, -10, 0, 68, 44, 'rgba(232, 185, 49, 0.92)', 2.1);

        // Orbiting bi-directional packets
        for (let k = 0; k < 6; k++) {
          const a = sTime * 1.6 + (k / 6) * Math.PI * 2;
          const fx = Math.sin(a) * 118;
          const fz = Math.sin(a * 2) * 48;
          const fy = -10 + Math.cos(a) * 26;
          const pt = project3D(fx, fy, fz, rx, ry * 0.25, 0, camDist, cx, cy, focal);
          if (pt) {
            sCtx.beginPath();
            sCtx.arc(pt.x, pt.y, 4 * pt.scale, 0, Math.PI * 2);
            sCtx.fillStyle = k % 2 === 0 ? '#38BDF8' : '#E8B931';
            sCtx.fill();
          }
        }
      }

      if (!prefersReducedMotion) {
        sTime += 0.016;
        requestAnimationFrame(renderSplit3D);
      }
    }
    renderSplit3D();
  }

  // -----------------------------
  // 4. Scroll Progress, Active Nav, Reveals & 3D Tilt
  // -----------------------------
  const progressBar = document.getElementById('scroll-progress-bar');
  const navLinks = document.querySelectorAll('.desktop-nav a[data-nav]');

  function updateGlobalScroll() {
    const scrollTop = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? clamp((scrollTop / maxScroll) * 100, 0, 100) : 0;
    if (progressBar) progressBar.style.width = `${pct.toFixed(2)}%`;
  }
  window.addEventListener('scroll', updateGlobalScroll, { passive: true });
  updateGlobalScroll();

  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach((el) => revealObs.observe(el));

    const sectionObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((a) => a.classList.toggle('is-active', a.dataset.nav === id));
        }
      });
    }, { rootMargin: '-35% 0px -50% 0px' });

    ['cinema-stage', 'story', 'transmissions', 'discoveries', 'echo'].forEach((id) => {
      const sec = document.getElementById(id);
      if (sec) sectionObs.observe(sec);
    });
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  if (window.matchMedia('(hover: hover)').matches && !prefersReducedMotion) {
    document.querySelectorAll('[data-tilt-3d]').forEach((card) => {
      const maxDeg = card.getAttribute('data-tilt-3d') === 'subtle' ? 3 : 6;
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty('--rx', `${(-ny * maxDeg * 2).toFixed(2)}deg`);
        card.style.setProperty('--ry', `${(nx * maxDeg * 2).toFixed(2)}deg`);
        card.style.setProperty('--tz', '10px');
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
        card.style.setProperty('--tz', '0px');
      });
    });
  }

  // -----------------------------
  // 5. Carrier Frequency Tuner + Audio Synth
  // -----------------------------
  const freqSlider = document.getElementById('freq-slider');
  const autoTuneBtn = document.getElementById('auto-tune-btn');
  const hudFreq = document.getElementById('hud-freq');
  const hudSnr = document.getElementById('hud-snr');
  const headerDot = document.getElementById('header-status-dot');
  const headerStatusText = document.getElementById('header-status-text');
  const heroIntegrityVal = document.getElementById('hero-integrity-val');

  const audioToggle = document.getElementById('audio-toggle');
  const audioLabel = document.getElementById('audio-label');
  let audioCtx = null;
  let osc1 = null;
  let osc2 = null;
  let audioActive = false;

  function updateTunerTelemetry(sliderVal) {
    currentFreq = sliderVal / 10;
    const signedOffset = currentFreq - 212.6;
    const distance = Math.abs(signedOffset);
    const lockQuality = Math.max(0, 1 - distance / 20);
    const snr = (11.4 + lockQuality * 31.4).toFixed(1);
    const integrity = (62.0 + lockQuality * 36.4).toFixed(1);

    if (hudFreq) hudFreq.textContent = `${currentFreq.toFixed(2)} MHz`;
    if (hudSnr) hudSnr.textContent = `SNR ${snr} dB`;
    if (heroIntegrityVal) heroIntegrityVal.textContent = `${integrity}%`;

    const isLocked = distance <= 1.2;
    if (headerDot) headerDot.classList.toggle('is-drifting', !isLocked);
    if (headerStatusText) {
      headerStatusText.textContent = isLocked ? '212.6 MHz · LOCKED' : `${currentFreq.toFixed(1)} MHz · DRIFT`;
    }

    if (audioActive && osc1 && osc2 && audioCtx) {
      osc1.frequency.setTargetAtTime(144 + signedOffset * 1.8, audioCtx.currentTime, 0.05);
      osc2.frequency.setTargetAtTime(216 - signedOffset * 1.4, audioCtx.currentTime, 0.05);
    }
  }

  freqSlider?.addEventListener('input', (e) => updateTunerTelemetry(Number(e.target.value)));
  autoTuneBtn?.addEventListener('click', () => {
    if (freqSlider) freqSlider.value = '2126';
    updateTunerTelemetry(2126);
  });

  if (audioToggle) {
    audioToggle.addEventListener('click', () => {
      if (!audioActive) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        audioCtx = new AudioContextClass();
        const masterGain = audioCtx.createGain();
        masterGain.gain.value = 0.032;
        masterGain.connect(audioCtx.destination);

        osc1 = audioCtx.createOscillator();
        osc2 = audioCtx.createOscillator();
        osc1.type = 'sine';
        osc2.type = 'triangle';
        const signedOffset = currentFreq - 212.6;
        osc1.frequency.value = 144 + signedOffset * 1.8;
        osc2.frequency.value = 216 - signedOffset * 1.4;
        osc1.connect(masterGain);
        osc2.connect(masterGain);
        osc1.start();
        osc2.start();

        audioActive = true;
        audioToggle.setAttribute('aria-pressed', 'true');
        if (audioLabel) audioLabel.textContent = 'Audio On';
      } else {
        osc1?.stop();
        osc2?.stop();
        audioCtx?.close();
        audioCtx = null;
        audioActive = false;
        audioToggle.setAttribute('aria-pressed', 'false');
        if (audioLabel) audioLabel.textContent = 'Audio';
      }
    });
  }

  // -----------------------------
  // 6. Mobile Navigation Drawer
  // -----------------------------
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');

  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => {
      const isOpen = mobileBtn.getAttribute('aria-expanded') === 'true';
      mobileBtn.setAttribute('aria-expanded', String(!isOpen));
      mobileDrawer.hidden = isOpen;
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileBtn.setAttribute('aria-expanded', 'false');
        mobileDrawer.hidden = true;
      });
    });
  }

  // -----------------------------
  // 7. Featured Transmissions Archive + Live Packet Mini-Waveform
  // -----------------------------
  const txListEl = document.getElementById('transmission-list');
  const filterChips = document.querySelectorAll('.filter-chip');
  const readerTerminal = document.getElementById('reader-terminal');
  const readerCode = document.getElementById('reader-code');
  const readerDomain = document.getElementById('reader-domain');
  const readerTitle = document.getElementById('reader-title');
  const readerSender = document.getElementById('reader-sender');
  const readerIntegrity = document.getElementById('reader-integrity');
  const readerBar = document.getElementById('reader-integrity-bar');
  const readerBody = document.getElementById('reader-body');
  const readerWaveCanvas = document.getElementById('reader-wave-canvas');
  const modeDecodedBtn = document.getElementById('mode-decoded');
  const modeRawBtn = document.getElementById('mode-raw');
  const reconstructBtn = document.getElementById('reconstruct-btn');
  const reconstructHint = document.getElementById('reconstruction-hint');
  const copyMsgBtn = document.getElementById('copy-msg-btn');
  const copyToast = document.getElementById('copy-toast');

  let activeFilter = 'all';
  let selectedTxId = TRANSMISSIONS[0].id;
  let viewMode = 'decoded';
  const reconstructedIds = new Set();

  if (readerWaveCanvas) {
    const rwCtx = readerWaveCanvas.getContext('2d');
    let rwPhase = 0;

    function drawReaderWave() {
      const tx = TRANSMISSIONS.find((t) => t.id === selectedTxId) || TRANSMISSIONS[0];
      const isRestored = reconstructedIds.has(tx.id);
      const w = readerWaveCanvas.width;
      const h = readerWaveCanvas.height;
      const mid = h / 2;

      rwCtx.clearRect(0, 0, w, h);

      rwCtx.beginPath();
      for (let x = 0; x <= w; x += 3) {
        const amp = isRestored ? 14 : 11;
        const jitter = isRestored ? 0 : Math.sin(x * 0.45 + rwPhase * 7) * (100 - tx.integrity) * 0.25;
        const y = mid + Math.sin(x * tx.waveFreq + rwPhase) * amp * Math.sin((x / w) * Math.PI) + jitter;
        if (x === 0) rwCtx.moveTo(x, y);
        else rwCtx.lineTo(x, y);
      }
      rwCtx.strokeStyle = isRestored ? '#34D399' : '#E8B931';
      rwCtx.lineWidth = 1.6;
      rwCtx.stroke();

      if (!prefersReducedMotion) {
        rwPhase += 0.06;
        requestAnimationFrame(drawReaderWave);
      }
    }
    drawReaderWave();
  }

  function formatParagraph(text, isRestored) {
    return text.replace(/\{frag:([^|]+)\|([^}]+)\}/g, (_, corrupted, clean) =>
      isRestored ? `<span class="restored-span">${clean}</span>` : `<span class="corrupted-span">${corrupted}</span>`
    );
  }

  function plainParagraph(text, isRestored) {
    return text.replace(/\{frag:([^|]+)\|([^}]+)\}/g, (_, corrupted, clean) =>
      isRestored ? clean : corrupted
    );
  }

  function renderTxList() {
    if (!txListEl) return;
    const filtered = activeFilter === 'all'
      ? TRANSMISSIONS
      : TRANSMISSIONS.filter((t) => t.domain === activeFilter);

    if (!filtered.some((t) => t.id === selectedTxId) && filtered.length > 0) {
      selectedTxId = filtered[0].id;
    }

    txListEl.innerHTML = filtered.map((tx) => {
      const isSelected = tx.id === selectedTxId;
      const pct = reconstructedIds.has(tx.id) ? tx.reconstructedIntegrity : tx.integrity;
      return `
        <button type="button" class="tx-card ${isSelected ? 'is-selected' : ''}" role="option" aria-selected="${isSelected}" data-tx="${tx.id}">
          <div class="tx-card-top">
            <span class="tx-code">${tx.code} · ${pct}% INTEGRITY</span>
            <span class="tx-pill">${tx.domainLabel}</span>
          </div>
          <h3>${tx.title}</h3>
          <p>${tx.preview}</p>
        </button>
      `;
    }).join('');

    txListEl.querySelectorAll('.tx-card').forEach((card) => {
      card.addEventListener('click', () => {
        selectedTxId = card.dataset.tx;
        renderTxList();
        renderReader(true);
      });
    });
  }

  function renderReader(animateHeader = false) {
    const tx = TRANSMISSIONS.find((t) => t.id === selectedTxId);
    if (!tx) return;

    const isRestored = reconstructedIds.has(tx.id);
    const pct = isRestored ? tx.reconstructedIntegrity : tx.integrity;

    if (readerCode) readerCode.textContent = tx.code;
    if (readerDomain) readerDomain.textContent = tx.domainLabel;
    if (animateHeader) scrambleReveal(readerTitle, tx.title, 300);
    else if (readerTitle) readerTitle.textContent = tx.title;
    if (readerSender) readerSender.textContent = tx.sender;
    if (readerIntegrity) readerIntegrity.textContent = `Integrity: ${pct}%`;
    if (readerBar) readerBar.style.width = `${pct}%`;

    if (readerBody) {
      readerBody.innerHTML = viewMode === 'raw'
        ? `<pre class="raw-packet-pre">${tx.rawHex}</pre>`
        : tx.paragraphs.map((p) => `<p>${formatParagraph(p, isRestored)}</p>`).join('');
    }

    if (reconstructBtn && reconstructHint) {
      if (isRestored) {
        reconstructBtn.disabled = true;
        reconstructBtn.textContent = 'Sector Restored ✓';
        reconstructHint.textContent = 'Checksum verified. Damaged phrase recovered from parity harmonics.';
      } else {
        reconstructBtn.disabled = false;
        reconstructBtn.textContent = 'Run Signal Reconstruction';
        reconstructHint.textContent = 'Corrupted sector detected. Run parity reconstruction to recover full text.';
      }
    }
  }

  function switchViewMode(nextMode) {
    if (viewMode === nextMode) return;
    viewMode = nextMode;
    modeDecodedBtn?.classList.toggle('is-active', nextMode === 'decoded');
    modeRawBtn?.classList.toggle('is-active', nextMode === 'raw');
    if (readerBody && !prefersReducedMotion) {
      readerBody.classList.add('is-flipping');
      setTimeout(() => {
        renderReader(false);
        readerBody.classList.remove('is-flipping');
      }, 150);
    } else {
      renderReader(false);
    }
  }

  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      activeFilter = chip.dataset.filter;
      filterChips.forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      renderTxList();
      renderReader(true);
    });
  });

  modeDecodedBtn?.addEventListener('click', () => switchViewMode('decoded'));
  modeRawBtn?.addEventListener('click', () => switchViewMode('raw'));

  reconstructBtn?.addEventListener('click', () => {
    if (reconstructBtn.disabled) return;
    reconstructBtn.disabled = true;
    reconstructBtn.textContent = 'Reconstructing Parity...';

    if (readerTerminal) {
      readerTerminal.classList.remove('is-reconstructing');
      void readerTerminal.offsetWidth;
      readerTerminal.classList.add('is-reconstructing');
    }

    setTimeout(() => {
      reconstructedIds.add(selectedTxId);
      viewMode = 'decoded';
      modeDecodedBtn?.classList.add('is-active');
      modeRawBtn?.classList.remove('is-active');
      renderTxList();
      renderReader(false);
      readerTerminal?.classList.remove('is-reconstructing');
    }, prefersReducedMotion ? 10 : 520);
  });

  copyMsgBtn?.addEventListener('click', async () => {
    const tx = TRANSMISSIONS.find((t) => t.id === selectedTxId);
    if (!tx) return;
    const isRestored = reconstructedIds.has(tx.id);
    const text = `${tx.code}: ${tx.title}\n${tx.sender}\n\n` +
      tx.paragraphs.map((p) => plainParagraph(p, isRestored)).join('\n\n');

    try {
      await navigator.clipboard.writeText(text);
      if (copyToast) copyToast.textContent = 'Transcript copied to clipboard.';
    } catch {
      if (copyToast) copyToast.textContent = 'Transcript ready (clipboard permission unavailable).';
    }
    setTimeout(() => {
      if (copyToast) copyToast.textContent = '';
    }, 2800);
  });

  renderTxList();
  renderReader(false);

  // -----------------------------
  // 8. Discovery Modal
  // -----------------------------
  const modalBackdrop = document.getElementById('discovery-modal');
  const modalTag = document.getElementById('modal-tag');
  const modalTitle = document.getElementById('modal-title');
  const modalSummary = document.getElementById('modal-summary');
  const modal2026 = document.getElementById('modal-2026');
  const modal2126 = document.getElementById('modal-2126');
  const modalSource = document.getElementById('modal-source');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalDoneBtn = document.getElementById('modal-done-btn');

  function openDiscoveryModal(key) {
    const item = DISCOVERIES[key];
    if (!item || !modalBackdrop) return;
    if (modalTag) modalTag.textContent = item.tag;
    if (modalTitle) modalTitle.textContent = item.title;
    if (modalSummary) modalSummary.textContent = item.summary;
    if (modal2026) modal2026.textContent = item.baseline2026;
    if (modal2126) modal2126.textContent = item.reality2126;
    if (modalSource) modalSource.textContent = item.source;
    modalBackdrop.hidden = false;
    modalCloseBtn?.focus();
  }

  function closeDiscoveryModal() {
    if (modalBackdrop) modalBackdrop.hidden = true;
  }

  document.querySelectorAll('.bento-card').forEach((card) => {
    card.addEventListener('click', () => openDiscoveryModal(card.dataset.discovery));
  });

  modalCloseBtn?.addEventListener('click', closeDiscoveryModal);
  modalDoneBtn?.addEventListener('click', closeDiscoveryModal);
  modalBackdrop?.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeDiscoveryModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop && !modalBackdrop.hidden) closeDiscoveryModal();
  });

  // -----------------------------
  // 9. Hypothesis Poll + 2026 Echo Buffer
  // -----------------------------
  const safeStorage = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch {
        return fallback;
      }
    },
    set(key, val) {
      try {
        localStorage.setItem(key, JSON.stringify(val));
      } catch {
        // Ignore storage errors
      }
    }
  };

  const pollState = safeStorage.get('relay2126_poll', {
    votes: { warning: 685, memory: 443, test: 300 },
    userChoice: null
  });

  const pollOptions = document.querySelectorAll('.poll-option');
  const pollStatus = document.getElementById('poll-status');

  function renderPoll() {
    const total = pollState.votes.warning + pollState.votes.memory + pollState.votes.test;
    pollOptions.forEach((btn) => {
      const key = btn.dataset.poll;
      const pct = Math.round((pollState.votes[key] / total) * 100);
      const pctEl = btn.querySelector('.poll-pct');
      const barEl = btn.querySelector('.poll-bar span');
      if (pctEl) pctEl.textContent = `${pct}%`;
      if (barEl) barEl.style.width = `${pct}%`;
      btn.classList.toggle('is-voted', pollState.userChoice === key);
    });
    if (pollStatus) {
      pollStatus.textContent = pollState.userChoice
        ? `${total.toLocaleString()} verified 2026 votes recorded · Your vote logged`
        : `${total.toLocaleString()} verified 2026 votes recorded`;
    }
  }

  pollOptions.forEach((btn) => {
    btn.addEventListener('click', () => {
      const choice = btn.dataset.poll;
      if (pollState.userChoice && pollState.userChoice !== choice) {
        pollState.votes[pollState.userChoice] = Math.max(0, pollState.votes[pollState.userChoice] - 1);
      }
      if (pollState.userChoice !== choice) {
        pollState.votes[choice] += 1;
        pollState.userChoice = choice;
        safeStorage.set('relay2126_poll', pollState);
      }
      renderPoll();
    });
  });
  renderPoll();

  const defaultEchoes = [
    {
      id: 'ECHO-2026-0419',
      author: 'Aarav · Bengaluru',
      message: 'Tell us which river systems recovered first—we are planting mangroves here next month.'
    },
    {
      id: 'ECHO-2026-0418',
      author: 'Lina · Oslo',
      message: 'Glad to hear bio-photonics replaced cooling towers. Keep sending the optical paper citations!'
    },
    {
      id: 'ECHO-2026-0417',
      author: 'Sullia Student Array',
      message: 'Dec 3, 2026: We heard you clearly at 212.60 MHz. We will keep the public portal alive.'
    }
  ];

  const echoes = safeStorage.get('relay2126_echoes', defaultEchoes);
  const echoForm = document.getElementById('echo-form');
  const echoAuthor = document.getElementById('echo-author');
  const echoMessage = document.getElementById('echo-message');
  const echoSubmitBtn = document.getElementById('echo-submit-btn');
  const charCounter = document.getElementById('char-counter');
  const echoFeed = document.getElementById('echo-feed');
  const echoCount = document.getElementById('echo-count');

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  function renderEchoes(highlightFirst = false) {
    if (!echoFeed) return;
    echoFeed.innerHTML = echoes.map((item, idx) => `
      <li class="echo-item ${highlightFirst && idx === 0 ? 'is-new' : ''}">
        <div class="echo-item-top">
          <span>${escapeHtml(item.author)}</span>
          <span>${escapeHtml(item.id)}</span>
        </div>
        <p>${escapeHtml(item.message)}</p>
      </li>
    `).join('');
    if (echoCount) echoCount.textContent = `${echoes.length} QUEUED`;
  }

  echoMessage?.addEventListener('input', () => {
    if (charCounter) charCounter.textContent = `${echoMessage.value.length} / 220`;
  });

  echoForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const author = echoAuthor?.value.trim();
    const message = echoMessage?.value.trim();
    if (!author || !message) return;

    if (echoSubmitBtn) {
      echoSubmitBtn.disabled = true;
      echoSubmitBtn.textContent = 'Encoding Carrier...';
    }

    setTimeout(() => {
      const randomCode = Math.floor(1000 + Math.random() * 8999);
      echoes.unshift({
        id: `ECHO-2026-${randomCode}`,
        author,
        message
      });
      if (echoes.length > 12) echoes.pop();
      safeStorage.set('relay2126_echoes', echoes);

      if (echoAuthor) echoAuthor.value = '';
      if (echoMessage) echoMessage.value = '';
      if (charCounter) charCounter.textContent = '0 / 220';
      if (echoSubmitBtn) {
        echoSubmitBtn.disabled = false;
        echoSubmitBtn.textContent = 'Encode & Queue Echo';
      }
      renderEchoes(true);
    }, prefersReducedMotion ? 10 : 380);
  });

  renderEchoes(false);
})();
