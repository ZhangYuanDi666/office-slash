(function (root) {
  'use strict';

  const objects = typeof module !== 'undefined' && module.exports ? require('./items.js') : root.OfficeItems;
  const { catalog, draw: drawObject, perkIds, workIds } = objects;
  const ink = '#271833';
  const cream = '#fff0d0';
  const acid = '#d7ff68';
  const red = '#ff8a7a';
  const coralText = '#ffbeae';
  const bladeLife = .155;
  const cutColors = {
    work: '#ffac89', perk: acid, armor: '#ffdb8b', combo: '#e9ff80', boss: '#d9b7ff', stack: '#ffe0ae',
  };
  const font = '"PingFang SC", "Microsoft YaHei", "Noto Sans SC", sans-serif';
  const waves = [
    { at: .25, perk: 1 }, { at: 1.68, perk: 3 }, { at: 3.04, perk: 0 },
    { at: 4.4, perk: 2 }, { at: 5.77, perk: 1 }, { at: 7.1, perk: 3 },
    { at: 8.4, boss: -1 }, { at: 9.7, perk: 2 }, { at: 10.96, perk: 0 },
    { at: 12.22, perk: 1 }, { at: 13.48, perk: 2 }, { at: 14.72 },
    { at: 15.94, perk: 3 }, { at: 17.16, boss: 1 }, { at: 18.32 },
    { at: 19.35, perk: 1, rush: true }, { at: 20.38, rush: true }, { at: 21.41, rush: true },
  ];
  const taunts = ['这可是你自己划掉的！', '好，那我就收回了！', '财务，省下来了！'];
  const regularEnd = 24;
  const roundEnd = 35;
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

  function shuffle(entries) {
    const result = [...entries];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  function path(ctx, points) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (const point of points.slice(1)) ctx.lineTo(point[0], point[1]);
    ctx.closePath();
  }

  function box(ctx, x, y, w, h, r, color, border, lineWidth = 2) {
    const q = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + q, y);
    ctx.lineTo(x + w - q, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + q);
    ctx.lineTo(x + w, y + h - q);
    ctx.quadraticCurveTo(x + w, y + h, x + w - q, y + h);
    ctx.lineTo(x + q, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - q);
    ctx.lineTo(x, y + q);
    ctx.quadraticCurveTo(x, y, x + q, y);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    if (border) {
      ctx.lineWidth = lineWidth;
      ctx.strokeStyle = border;
      ctx.stroke();
    }
  }

  function ellipse(ctx, x, y, rx, ry, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  function label(ctx, text, x, y, size, color = cream, weight = 800, align = 'center') {
    ctx.font = weight + ' ' + size + 'px ' + font;
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
  }

  function paintOffice(ctx, w, h) {
    const wall = ctx.createLinearGradient(0, 0, w * .8, h);
    wall.addColorStop(0, '#493477');
    wall.addColorStop(.65, '#8160b0');
    wall.addColorStop(1, '#a363a2');
    ctx.fillStyle = wall;
    ctx.fillRect(0, 0, w, h);
    const x = w * .30, y = h * .145, ww = w * .67, wh = h * .64;
    const glass = ctx.createLinearGradient(x, y, x, y + wh);
    glass.addColorStop(0, '#b495d9');
    glass.addColorStop(.53, '#dc96bc');
    glass.addColorStop(1, '#ffbb9b');
    box(ctx, x, y, ww, wh, 4, glass, '#5b407f', 5);
    ctx.save();
    ctx.beginPath();
    ctx.rect(x + 3, y + 3, ww - 6, wh - 6);
    ctx.clip();
    ellipse(ctx, x + ww * .72, y + wh * .40, wh * .17, wh * .17, '#ffcba4');
    const heights = [.13, .23, .16, .35, .21, .30, .19, .39, .24, .15, .30, .11, .20];
    for (let i = 0; i < heights.length; i++) {
      const bx = x + (i - .3) * ww / 12;
      const bh = heights[i] * wh;
      box(ctx, bx, y + wh - bh, ww * (.05 + (i % 3) * .014), bh, 1, i % 2 ? '#77568c' : '#946693');
      if (i % 2) {
        for (let row = 1; row <= 3; row++) {
          ctx.fillStyle = '#f4a6af65';
          ctx.fillRect(bx + ww * .013, y + wh - bh + row * wh * .039, ww * .026, 2);
        }
      }
    }
    ctx.fillStyle = '#f9d0db27';
    path(ctx, [[x, y + wh * .32], [x + ww * .55, y], [x + ww * .69, y], [x, y + wh * .55]]);
    ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#5b407f';
    ctx.fillRect(x + ww * .32, y, 4, wh);
    ctx.fillRect(x + ww * .66, y, 4, wh);
    ctx.fillRect(x, y + wh * .69, ww, 4);
    ctx.fillStyle = '#493361';
    ctx.fillRect(x - w * .015, y + wh, ww + w * .03, h * .022);
    ctx.fillStyle = '#47335f';
    ctx.fillRect(0, h * .86, w, h * .14);
    path(ctx, [[0, h * .945], [w, h * .897], [w, h], [0, h]]);
    ctx.fillStyle = '#35254f';
    ctx.fill();
    ctx.save();
    ctx.translate(w * .1, h * .81);
    box(ctx, -w * .1, h * .04, w * .29, h * .045, 3, '#523767');
    box(ctx, -w * .055, -h * .061, w * .125, h * .09, 4, '#3b285b');
    box(ctx, -w * .048, -h * .053, w * .111, h * .064, 2, '#6d5093');
    box(ctx, 0, h * .018, w * .015, h * .025, 1, '#372651');
    ctx.restore();
    ctx.fillStyle = '#fff0df18';
    for (let row = 0; row < h; row += 7) {
      for (let col = row % 2 ? 3 : 0; col < w; col += 7) ctx.fillRect(col, row, 1, 1);
    }
  }

  function cartoonBoss(ctx, x, y, height, angle, image) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    if (image && image.width && image.height) {
      const width = height * image.width / image.height;
      ctx.drawImage(image, -width / 2, -height / 2, width, height);
    } else {
      ctx.scale(height / 158, height / 158);
      box(ctx, -33, 23, 30, 37, 7, '#49356e', ink, 3);
      box(ctx, 3, 23, 30, 37, 7, '#49356e', ink, 3);
      box(ctx, -42, 53, 36, 17, 6, '#291b37', ink, 3);
      box(ctx, 5, 53, 37, 17, 6, '#291b37', ink, 3);
      box(ctx, -42, -18, 84, 64, 16, '#624793', ink, 4);
      path(ctx, [[-19, -20], [19, -20], [0, 29]]);
      ctx.fillStyle = cream;
      ctx.fill();
      path(ctx, [[-5, -12], [6, -12], [5, 12], [0, 20], [-7, 12]]);
      ctx.fillStyle = '#e95e70';
      ctx.fill();
      box(ctx, -49, -72, 98, 77, 29, '#ffba8c', ink, 4);
      path(ctx, [[-49,-46],[-51,-65],[-43,-77],[-19,-79],[1,-91],[37,-86],[53,-70],[49,-44],[27,-66],[-22,-55]]);
      ctx.fillStyle = '#2b1e36';
      ctx.fill();
      ellipse(ctx, -18, -40, 6, 3, ink);
      ellipse(ctx, 18, -40, 6, 3, ink);
      box(ctx, -28, -29, 56, 21, 8, '#fff1d4', ink, 2.5);
      ctx.fillStyle = ink;
      ctx.fillRect(-27, -20, 54, 2);
      ctx.rotate(-.17);
      box(ctx, 26, 2, 33, 34, 4, '#a27acd', ink, 3);
      box(ctx, 35, -1, 15, 6, 2, cream, ink, 2);
    }
    ctx.restore();
  }

  function intersection(from, to, x, y, rotation, hw, hh) {
    const cos = Math.cos(rotation), sin = Math.sin(rotation);
    const ax = (from.x - x) * cos + (from.y - y) * sin;
    const ay = -(from.x - x) * sin + (from.y - y) * cos;
    const bx = (to.x - x) * cos + (to.y - y) * sin;
    const by = -(to.x - x) * sin + (to.y - y) * cos;
    const dx = bx - ax, dy = by - ay;
    let lo = 0, hi = 1;
    for (const [start, d, half] of [[ax, dx, hw], [ay, dy, hh]]) {
      if (!d) {
        if (Math.abs(start) > half) return null;
        continue;
      }
      const a = (-half - start) / d, b = (half - start) / d;
      lo = Math.max(lo, Math.min(a, b));
      hi = Math.min(hi, Math.max(a, b));
      if (lo > hi) return null;
    }
    return lo;
  }

  function create(canvas, { onEvent = () => {}, nativeMenu = false, makeCanvas = null, reducedMotion = false } = {}) {
    const ctx = canvas.getContext('2d');
    let w = 400, h = 560, dpr = 1;
    let hudTop = nativeMenu ? 56 : 15, safeBottom = 0;
    let image = null;
    let backdrop = null;
    let state = 'ready', now = 0, elapsed = 0, score = 0, cuts = 0, wave = 0, stroke = 0;
    let perksKept = [], targets = [], fragments = [], particles = [], popups = [], trail = [];
    let chain = 0, lastCut = -10, misses = 0, tauntAt = -10, boss = null, launch = null;
    let point = null, shake = 0, flash = 0;
    let impacts = [];

    let jobQueue = [], perkQueue = [], cameo = null;
    let mode = 'timed', cycleStart = 0, bossesCleared = 0, bestDistance = 0;
    const narrow = () => w < 485;

    function emit(type, data) { onEvent(type, data); }
    function resize(width, height, ratio = 1, insets = {}) {
      w = width;
      h = height;
      dpr = Math.min(3, ratio);
      hudTop = insets.top ?? (nativeMenu ? 56 : 15);
      safeBottom = insets.bottom ?? 0;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      if (!makeCanvas || w <= 0 || h <= 0) return;
      backdrop ||= makeCanvas();
      if (!backdrop) return;
      backdrop.width = canvas.width;
      backdrop.height = canvas.height;
      const background = backdrop.getContext('2d');
      background.setTransform(dpr, 0, 0, dpr, 0, 0);
      paintOffice(background, w, h);
    }
    function showReady() {
      state = 'ready';
      point = null;
    }
    function start(selectedMode = 'timed') {
      state = 'work';
      mode = selectedMode === 'endless' ? 'endless' : 'timed';
      cycleStart = 0;
      bossesCleared = 0;
      bestDistance = 0;
      elapsed = 0; score = 0; cuts = 0; wave = 0; stroke = 0;
      perksKept = []; targets = []; fragments = []; particles = []; popups = []; trail = [];
      chain = 0; lastCut = -10; misses = 0; tauntAt = -10; boss = null; launch = null;
      point = null; shake = 0; flash = 0; cameo = null; impacts = [];
      const starters = ['folder', 'message', 'printer', 'briefcase', 'alarm', 'mug', 'deck', 'stamp'];
      jobQueue = [...starters, ...shuffle(workIds.filter(id => !starters.includes(id)))];
      perkQueue = ['raise', 'promotion', ...shuffle(perkIds.filter(id => id !== 'raise' && id !== 'promotion'))];
      emit('start', { mode });
    }
    function pace() {
      return 1 + Math.min(5, bossesCleared) * .078;
    }
    function objectSize() {
      return narrow() ? clamp(w * .206, 62, 78) : clamp(w * .128, 83, 106);
    }
    function takeJob() {
      if (!jobQueue.length) jobQueue = shuffle(workIds);
      return jobQueue.shift();
    }
    function takePerk() {
      if (!perkQueue.length) perkQueue = shuffle(perkIds);
      return perkQueue.shift();
    }
    function jumpPose(age, side) {
      const rise = clamp(age / .48, 0, 1);
      const exit = clamp((age - .88) / .7, 0, 1);
      const nx = .5 + side * (.52 - .30 * Math.sin(rise * Math.PI / 2) + exit * .27);
      const ny = .52 + (1 - rise) ** 2 * .70 + exit ** 2 * .63;
      return { nx, ny, angle: side * (.21 + Math.sin(age * 8) * .10) };
    }
    function throwWork(ids, source, delay = 0) {
      ids.forEach((id, i) => {
        const offset = i - (ids.length - 1) / 2;
        targets.push({
          ...catalog[id], hits: 0, lastStroke: -1, source,
          born: elapsed + delay + i * .072,
          lane: .5 + offset * (ids.length > 3 ? .186 : .285),
          drift: 0, lift: (.24 + i % 2 * .115) * h,
          duration: 1.54 + i % 3 * .18, tilt: offset * .12,
          spin: offset * .68, wobble: 0,
        });
      });
    }
    function spawnWave() {
      const plan = waves[wave];
      if (plan.boss) {
        cameo = { at: now, side: plan.boss };
        const pose = jumpPose(.48, cameo.side);
        const source = { nx: pose.nx - cameo.side * .03, ny: pose.ny + .05 };
        throwWork(['lastminute', takeJob(), takeJob(), takeJob(), 'lastminute'], source, .48);
        emit('rushBoss', { second: plan.boss > 0 });
        wave++;
        return;
      }
      if (wave === 15 && mode === 'timed') {
        popup('下班前最后一波！', w / 2, 116, cream, true);
        emit('rush');
      }
      const count = wave === 0 ? 3 : plan.rush || (bossesCleared >= 2 && wave % 2 === 0) ? 5 : 4;
      const reverse = wave > 2 && Math.random() > .5;
      const perkLane = reverse && plan.perk !== undefined ? count - 1 - plan.perk : plan.perk;
      for (let lane = 0; lane < count; lane++) {
        const id = lane === perkLane ? takePerk() : wave === 0 && bossesCleared === 0 ? (lane === 0 ? 'meeting' : 'paper') : takeJob();
        const info = catalog[id];
        const fixed = wave === 0;
        const offset = lane - (count - 1) / 2;
        const gap = count === 3 ? .305 : count === 4 ? .23 : .183;
        targets.push({
          ...info, hits: 0, lastStroke: -1,
          born: elapsed + lane * (fixed ? .045 : .075),
          lane: .5 + offset * gap,
          drift: fixed ? 0 : (Math.random() - .5) * .070,
          lift: (fixed ? .71 : .60 + lane % 2 * .105 + Math.random() * .105) * h,
          duration: fixed ? 2.78 : info.urgent ? 1.79 : 1.94 + Math.random() * .35,
          tilt: offset * .072, spin: fixed ? .32 : (Math.random() - .5) * 1.1,
          wobble: fixed ? 0 : info.urgent ? .024 : .012,
        });
      }
      wave++;
    }
    function where(target) {
      const flight = elapsed - target.born;
      const t = flight / target.duration;
      if (target.splitPiece) {
        return { x: target.originX + flight * target.velocity,
          y: target.originY - 245 * flight + 320 * flight * flight,
          angle: target.tilt + flight * target.spin, t };
      }
      const size = objectSize();
      const ground = h + size * .65;
      const lift = target.lift * 4 * t * (1 - t);
      if (target.source) {
        return {
          x: w * lerp(target.source.nx, target.lane, clamp(t * 1.66, 0, 1)),
          y: lerp(h * target.source.ny, ground, t) - lift,
          angle: target.tilt + target.spin * t, t,
        };
      }
      const margin = size * .61;
      return {
        x: clamp(w * (target.lane + target.drift * t + Math.sin(t * Math.PI * 3) * target.wobble), margin, w - margin),
        y: ground - lift,
        angle: target.tilt + target.spin * (t - .5), t,
      };
    }
    function burst(x, y, color, count = 12) {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 60 + Math.random() * 260;
        const life = .28 + Math.random() * .38;
        particles.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, gravity: 410, size: 3 + Math.random() * 5, color, life, max: life });
      }
    }
    function popup(text, x, y, color, big = false) {
      popups.push({ text, x: clamp(x, 70, w - 70), y: clamp(y, 94, h - 32), color, life: big ? .83 : .63, big });
    }
    function collect(target, x) {
      perksKept.push(target.id);
      score += 100;
      popup(target.label + ' +100', x, h - safeBottom - (mode === 'endless' ? 71 : 43), acid, true);
      burst(x, h - safeBottom - 25, acid, 8);
      emit('perk');
    }
    function finish(won) {
      state = 'done';
      point = null;
      emit('finish', { mode, won, score, distance: bestDistance, cuts, bossesCleared,
        perks: perksKept.map(id => catalog[id].label), perkIds: [...perksKept], misses });
    }
    function stopEndless() {
      if (mode === 'endless' && (state === 'work' || state === 'boss' || state === 'launch')) finish(false);
    }
    function update(dt) {
      now += dt;
      shake = Math.max(0, shake - 28 * dt);
      flash = Math.max(0, flash - dt * 3.7);
      if (state === 'work' || state === 'boss') elapsed += dt;
      const cycleTime = elapsed - cycleStart;
      if (state === 'work' && wave < waves.length && cycleTime >= waves[wave].at / pace()) spawnWave();
      if (state === 'work' || state === 'boss') {
        targets = targets.filter(target => {
          const p = where(target);
          const expired = target.splitPiece ? p.t > 1 || p.y > h + 50 : p.t >= 1;
          if (!expired) return true;
          if (target.kind === 'perk') collect(target, p.x);
          if (target.urgent) {
            score = Math.max(0, score - 80);
            chain = 0; lastCut = -10;
            popup('漏掉催办 −80', p.x, h - safeBottom - (mode === 'endless' ? 73 : 45), coralText, true);
            emit('overtime');
          }
          return false;
        });
      }
      if (state === 'work' && cycleTime >= regularEnd / pace() && wave === waves.length && !targets.some(target => target.kind === 'perk')) {
        targets = [];
        cameo = null;
        state = 'boss';
        boss = { first: now, last: -10, hp: 100, stack: true, nextThrow: mode === 'endless' ? now + 2.7 : Infinity };
        emit('boss');
      }
      if (state === 'boss' && now >= boss.nextThrow) {
        const p = bossPosition();
        throwWork(['lastminute', takeJob(), 'lastminute'], { nx: p.x / w, ny: (p.y + p.size * .14) / h });
        boss.nextThrow = now + 2.45;
        emit('bossThrow');
      }
      if (state === 'boss' && mode === 'timed' && elapsed >= roundEnd) finish(false);
      if (state === 'launch' && now - launch.at >= 1.16) {
        if (mode === 'timed') finish(true);
        else {
          state = 'work';
          cycleStart = elapsed;
          wave = 0;
          point = null;
          popup('第 ' + (bossesCleared + 1) + ' 轮', w / 2, hudTop + 110, acid, true);
          emit('nextRound', { round: bossesCleared + 1 });
        }
      }
      for (const piece of [...particles, ...fragments, ...impacts]) {
        piece.life -= dt;
        piece.x += piece.vx * dt;
        piece.y += piece.vy * dt;
        piece.vy += dt * (piece.gravity || 0);
      }
      impacts = impacts.filter(impact => impact.life > 0);
      particles = particles.filter(piece => piece.life > 0);
      fragments = fragments.filter(piece => piece.life > 0);
      popups = popups.filter(item => (item.life -= dt) > 0);
      trail = trail.filter(item => now - item.at < bladeLife);
    }
    function bossPosition() {
      const age = now - boss.first;
      const size = clamp(h * .45, 154, 251);
      return { x: w * (.5 + Math.sin(age * 2.6) * .22), y: h * (.56 + Math.cos(age * 3.6) * .09), size, angle: Math.sin(age * 2.6) * .13 };
    }
    function cutLine(p, size, swipe) {
      const offset = clamp((swipe.x - p.x) * swipe.nx + (swipe.y - p.y) * swipe.ny, -size * .15, size * .15);
      return { x: p.x + swipe.nx * offset, y: p.y + swipe.ny * offset, offset };
    }
    function impact(p, size, swipe, type) {
      const line = cutLine(p, size, swipe);
      const strong = type === 'boss' || type === 'stack' || type === 'combo';
      const life = strong ? .28 : .21;
      const color = cutColors[type];
      impacts.push({ ...line, life, max: life, size, angle: swipe.angle, color, strong, vx: 0, vy: 0 });
      const count = reducedMotion ? 3 : strong ? 14 : 8;
      for (let i = 0; i < count; i++) {
        const turn = swipe.angle + Math.PI * (i % 2) + (Math.random() - .5) * 2.25;
        const speed = 75 + Math.random() * (strong ? 320 : 255);
        const lifetime = .17 + Math.random() * .27;
        particles.push({
          x: line.x + (Math.random() - .5) * size * .40 * swipe.tx,
          y: line.y + (Math.random() - .5) * size * .40 * swipe.ty,
          vx: Math.cos(turn) * speed, vy: Math.sin(turn) * speed - 36, gravity: 275,
          size: 3 + Math.random() * 4, dir: turn, color: i % 3 === 0 ? cream : color,
          life: lifetime, max: lifetime,
        });
      }
    }
    function splitTarget(target, p, size, swipe) {
      const line = cutLine(p, size, swipe);
      const life = reducedMotion ? .26 : .49;
      for (const side of [-1, 1]) {
        const spread = side * (reducedMotion ? 100 : 165);
        const lift = -67;
        fragments.push({
          ...target, ...p, side, size, life, max: life, gravity: 475, cutAngle: swipe.angle - p.angle, offset: line.offset,
          vx: swipe.nx * spread + swipe.tx * 55, vy: swipe.ny * spread + swipe.ty * 55 + lift,
          spin: side * (reducedMotion ? 1 : 3.1),
        });
        if (target.split) {
          const margin = size * .37;
          const originX = clamp(p.x + side * size * .24, margin, w - margin);
          const velocity = side * Math.min(100, side > 0 ? w - originX - margin : originX - margin);
          targets.push({ ...catalog.revision, hits: 0, lastStroke: -1, splitPiece: true,
            originX, originY: p.y, velocity, duration: 1.34, tilt: side * .2,
            spin: side * .64, born: elapsed + .09 });
        }
      }
    }
    function hitTargets(from, to, swipe) {
      const size = objectSize();
      const intersections = [];
      for (const target of targets) {
        const p = where(target);
        if (p.t < 0 || target.lastStroke === stroke) continue;
        const [hw, hh] = target.hit.map(value => value * size / 86 + 3);
        const at = intersection(from, to, p.x, p.y, p.angle, hw, hh);
        if (at !== null) intersections.push({ target, p, at });
      }
      intersections.sort((a, b) => a.at - b.at);
      for (const { target, p } of intersections) {
        target.hits++;
        target.lastStroke = stroke;
        if (target.armor && target.hits < target.armor) {
          shake = 7;
          impact(p, size, swipe, 'armor');
          popup('再划一刀！', p.x, p.y - 27, '#ffd991', true);
          emit('armor');
          continue;
        }
        targets.splice(targets.indexOf(target), 1);
        splitTarget(target, p, size, swipe);
        if (target.kind === 'perk') {
          chain = 0; lastCut = -10; misses++; tauntAt = now;
          shake = 5;
          impact(p, size, swipe, 'perk');
          popup('福利泡汤', p.x, p.y - 22, '#ffb3a0', true);
          emit('miss');
          continue;
        }
        chain = now - lastCut < .95 ? chain + 1 : 1;
        lastCut = now;
        cuts++;
        score += 100;
        impact(p, size, swipe, chain >= 3 ? 'combo' : 'work');
        if (chain >= 3) {
          shake = 4;
          score += 80;
          popup(chain + ' 连击！', p.x, p.y - 28, acid, true);
          emit('combo');
        } else {
          popup('+100', p.x, p.y - 15, cream);
          emit('cut');
        }
      }
    }
    function slice(from, to, swipe) {
      if (state === 'work' || state === 'boss') hitTargets(from, to, swipe);
      if (state !== 'boss' || now - boss.first < .45 || now - boss.last < .24) return;
      const p = bossPosition();
      const hit = boss.stack
        ? intersection(from, to, p.x + p.size * .12, p.y + p.size * .14, 0, p.size * .32, p.size * .22)
        : intersection(from, to, p.x, p.y, p.angle, p.size * .27, p.size * .43);
      if (hit === null) return;
      boss.last = now;
      if (boss.stack) {
        const pile = { x: p.x + p.size * .12, y: p.y + p.size * .14, angle: 0 };
        const sheetSize = p.size * .66;
        for (const angle of [-.18, .15, -.05]) splitTarget(catalog.lastminute, { ...pile, angle }, sheetSize, swipe);
        impact(pile, sheetSize, swipe, 'stack');
        boss.stack = false;
        boss.nextThrow = now + 2.15;
        const source = { nx: p.x / w, ny: (p.y + p.size * .14) / h };
        throwWork(['lastminute', 'lastminute', 'lastminute'], source, .04);
        shake = 9;
        score += 100;
        popup('急件全飞了！', p.x, p.y - p.size * .17, cream, true);
        emit('stack');
        return;
      }
      boss.hp = Math.max(0, boss.hp - (19 + Math.min(12, perksKept.length * 2)));
      score += 100;
      shake = 7; flash = .27;
      impact(p, p.size * .72, swipe, 'boss');
      emit('hit');
      if (boss.hp === 0) {
        state = 'launch';
        targets = [];
        bossesCleared++;
        const distance = 4 + perksKept.length * 2 + Math.floor(cuts / 5);
        bestDistance = Math.max(bestDistance, distance);
        score += 450 + distance * 20;
        launch = { ...p, at: now, direction: p.x > w * .68 ? -1 : 1 };
        flash = .7;
        burst(p.x, p.y, acid, 30);
        emit('launch');
      }
    }
    function down(x, y) {
      if (state !== 'work' && state !== 'boss') return;
      point = { x, y };
      stroke++;
      trail.push({ x, y, at: now, width: 2, start: true });
    }
    function move(x, y) {
      if (!point || (state !== 'work' && state !== 'boss')) return;
      const old = point;
      const dx = x - old.x, dy = y - old.y;
      const length = Math.hypot(dx, dy);
      if (length < 3) return;
      const tx = dx / length, ty = dy / length;
      const width = clamp(3 + length * .10, 4, 13);
      const last = trail[trail.length - 1];
      if (!last || now - last.at > .07) trail.push({ ...old, at: now, width: 2, start: true });
      point = { x, y };
      trail.push({ x, y, at: now, width, tx, ty });
      if (trail.length > 64) trail.splice(0, trail.length - 64);
      slice(old, point, { x, y, tx, ty, nx: -ty, ny: tx, angle: Math.atan2(ty, tx) });
    }
    function up() { point = null; }

    function badge(text, x, y, width, color, fill = '#30214b') {
      box(ctx, x, y, width, 34, 7, fill, '#ac88d1', 1);
      label(ctx, text, x + width / 2, y + 17, 12, color);
    }

    function hud() {
      const padding = narrow() ? 12 : 19;
      const y = hudTop;
      const width = narrow() ? Math.min(77, (w - 38) / 3) : 100;
      badge('得分 ' + score, padding, y, width, cream);
      badge('福利 ' + perksKept.length, w - width - padding, y, width, acid);
      const seconds = String(Math.max(0, Math.ceil(roundEnd - elapsed))).padStart(2, '0');
      const round = bossesCleared + (state === 'launch' ? 0 : 1);
      badge(mode === 'endless' ? '第 ' + round + ' 轮' : '00:' + seconds, w / 2 - 32, y, 64, cream);
      if (state === 'boss' || state === 'launch') {
        const length = Math.min(w - 48, 330);
        const x = (w - length) / 2;
        label(ctx, boss.stack ? '老板 · 先劈开急件' : '老板 · 就说两句', w / 2, y + 51, 13);
        box(ctx, x, y + 65, length, 11, 6, '#332447', '#221832');
        if (boss.hp) box(ctx, x + 2, y + 67, (length - 4) * boss.hp / 100, 7, 4, red);
      }
    }
    function bubble(text, x, y) {
      ctx.font = '900 15px ' + font;
      const width = Math.min(w - 18, ctx.measureText(text).width + 26);
      const left = clamp(x - width / 2, 8, w - width - 8);
      box(ctx, left + 3, y + 3, width, 32, 8, ink);
      box(ctx, left, y, width, 32, 8, cream, ink, 2);
      label(ctx, text, left + width / 2, y + 16, 15, ink, 900);
    }
    function drawTrail() {
      const drawRibbon = (scale, color, opacity) => {
        ctx.fillStyle = color;
        for (let i = 1; i < trail.length; i++) {
          const from = trail[i - 1], to = trail[i];
          if (to.start) continue;
          const fade = clamp(1 - (now - to.at) / bladeLife, 0, 1);
          const a = (from.start ? 1 : from.width * .8) * fade * scale;
          const b = to.width * fade * scale;
          ctx.globalAlpha = fade * opacity;
          const nx = -to.ty, ny = to.tx;
          const ax = from.start ? nx : -from.ty, ay = from.start ? ny : from.tx;
          path(ctx, [[from.x + ax * a, from.y + ay * a], [to.x + nx * b, to.y + ny * b],
            [to.x - nx * b, to.y - ny * b], [from.x - ax * a, from.y - ay * a]]);
          ctx.fill();
        }
      };
      drawRibbon(1.35, '#9ee9ff', .34);
      drawRibbon(.86, '#c2ffab', .78);
      drawRibbon(.29, '#fffff4', .96);
      const tip = trail[trail.length - 1];
      if (tip && !tip.start) {
        const life = clamp(1 - (now - tip.at) / .084, 0, 1);
        ctx.globalAlpha = life * .9;
        ellipse(ctx, tip.x, tip.y, tip.width * .37, tip.width * .37, '#ffffec');
      }
      ctx.globalAlpha = 1;
    }

    function drawFragment(piece) {
      ctx.save();
      ctx.globalAlpha = clamp(piece.life / piece.max * 2.2, 0, 1);
      ctx.translate(piece.x, piece.y);
      ctx.rotate(piece.angle + (piece.max - piece.life) * piece.spin);
      const ct = Math.cos(piece.cutAngle), st = Math.sin(piece.cutAngle);
      const edge = piece.size * 1.5, side = piece.side * edge;
      const x = -st * piece.offset, y = ct * piece.offset;
      path(ctx, [[x - ct * edge, y - st * edge], [x + ct * edge, y + st * edge],
        [x + ct * edge - st * side, y + st * edge + ct * side], [x - ct * edge - st * side, y - st * edge + ct * side]]);
      ctx.clip();
      drawObject(ctx, piece, piece.size, { caption: false });
      ctx.restore();
    }

    function drawImpacts() {
      for (const item of impacts) {
        const t = 1 - item.life / item.max;
        const reach = item.size * (.48 + .35 * t);
        const width = item.size * (item.strong ? .075 : .051) * (1 - t);
        ctx.save();
        ctx.translate(item.x, item.y);
        ctx.rotate(item.angle);
        ctx.globalAlpha = (1 - t) ** 1.3;
        path(ctx, [[-reach, 0], [-reach * .17, -width], [reach, 0], [reach * .19, width]]);
        ctx.fillStyle = item.color;
        ctx.fill();
        path(ctx, [[-reach * .85, 0], [-reach * .16, -width * .33], [reach * .87, 0], [reach * .13, width * .32]]);
        ctx.fillStyle = '#fffef2';
        ctx.fill();
        if (item.strong && !reducedMotion) {
          ctx.globalAlpha = (1 - t) * .66;
          ctx.beginPath();
          ctx.ellipse(0, 0, item.size * (.27 + t * .50), item.size * (.17 + t * .33), 0, .20, Math.PI * 1.82);
          ctx.strokeStyle = item.color;
          ctx.lineWidth = 2.5 * (1 - t);
          ctx.stroke();
        }
        ctx.restore();
      }
    }
    function drawStack(x, y, size, flipped) {
      ctx.save();
      ctx.translate(x + (flipped ? -.12 : .12) * size, y + size * .14);
      const width = size * .66;
      for (const angle of [-.18, .15, -.05]) {
        ctx.save();
        ctx.rotate(angle);
        drawObject(ctx, catalog.lastminute, width, { caption: false });
        ctx.restore();
      }
      box(ctx, -width * .44, -width * .08, width * .88, width * .20, 4, red, ink);
      label(ctx, '下班前改完', 0, width * .026, width * .15, ink, 900);
      ctx.restore();
    }

    function drawCameo() {
      if (!cameo) return;
      const age = now - cameo.at;
      if (age > 1.6) return;
      const p = jumpPose(age, cameo.side);
      const x = p.nx * w, y = p.ny * h;
      const size = clamp(h * .35, 134, 205);
      cartoonBoss(ctx, x, y, size, p.angle, image);
      if (age < .6) drawStack(x, y, size, cameo.side > 0);
      if (age > .28 && age < 1.10) {
        bubble(cameo.side < 0 ? '这几份下班前改完！' : '再加一摞！', x, y - size * .62);
      }
    }

    function draw() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (backdrop) ctx.drawImage(backdrop, 0, 0, w, h);
      else paintOffice(ctx, w, h);
      if (state === 'ready') return;
      ctx.save();
      if (shake > 0 && !reducedMotion) ctx.translate(Math.sin(now * 130) * shake, Math.cos(now * 107) * shake * .55);
      if (state === 'work') drawCameo();
      const size = objectSize();
      for (const target of targets) {
        const p = where(target);
        if (p.t < 0) continue;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        drawObject(ctx, target, size);
        ctx.restore();
      }
      if (state === 'boss') {
        const p = bossPosition();
        const enter = clamp((now - boss.first) / .45, 0, 1);
        const y = p.y + (1 - enter) ** 2 * h * .56;
        ellipse(ctx, p.x, h * .86, p.size * .25, 9, '#20132e58');
        cartoonBoss(ctx, p.x, y, p.size, p.angle + (now - boss.last < .15 ? .19 : 0), image);
        if (boss.stack) drawStack(p.x, y, p.size, false);
        if (enter > .9 && now - boss.first < 2.2) {
          bubble(boss.stack ? '这摞也得改完！' : '就说两句！', p.x + p.size * .24, y - p.size * .57);
        }
      }
      if (state === 'launch') {
        const age = now - launch.at;
        const moving = Math.max(0, age - .15);
        const x = launch.x + launch.direction * moving * (w * 1.25 + perksKept.length * 15);
        const y = launch.y - moving * h * 1.35;
        if (age < .15) cartoonBoss(ctx, x, y, launch.size, .24, image);
        else {
          ctx.save(); ctx.translate(x, y); ctx.rotate(launch.direction * moving * 6);
          const size = launch.size * .53;
          box(ctx, -size / 2, -size / 2, size, size * .82, 7, '#f7b475', ink, 4);
          ctx.fillStyle = '#ffe3ac'; ctx.fillRect(-size * .075, -size / 2 + 2, size * .15, size * .5);
          label(ctx, '下班', 0, size * .12, Math.round(size * .19), ink, 900);
          ctx.restore();
        }
        if (age > .19) {
          label(ctx, '飞出去啦！', w / 2 + 2, h * .50 + 4, narrow() ? 36 : 57, ink, 950);
          label(ctx, '飞出去啦！', w / 2, h * .50, narrow() ? 36 : 57, acid, 950);
        }
      }
      for (const piece of fragments) drawFragment(piece);
      for (const p of particles) {
        ctx.globalAlpha = p.life / p.max;
        ctx.fillStyle = p.color;
        if (p.dir === undefined) ctx.fillRect(p.x, p.y, p.size, p.size * .55);
        else {
          const length = p.size * (1 + ctx.globalAlpha * 1.8);
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.dir);
          path(ctx, [[-length, 0], [0, -p.size * .45], [p.size, 0], [0, p.size * .45]]);
          ctx.fill();
          ctx.restore();
        }
      }
      ctx.globalAlpha = 1;
      drawTrail();
      drawImpacts();
      for (const item of popups) {
        const y = item.y - (1 - item.life) * 46;
        ctx.globalAlpha = clamp(item.life * 4, 0, 1);
        const size = item.big ? 22 : 15;
        label(ctx, item.text, item.x + 1, y + 2, size, ink, 950);
        label(ctx, item.text, item.x, y, size, item.color, 950);
      }
      ctx.restore();
      if (flash && !reducedMotion) { ctx.fillStyle = 'rgba(255,246,197,' + flash * .57 + ')'; ctx.fillRect(0, 0, w, h); }
      if (state !== 'done') hud();
      if (state === 'work' && bossesCleared === 0 && elapsed < 2.45 && cuts === 0 && misses === 0) {
        const y = hudTop + 56;
        label(ctx, '划烂活，带绿星的福利留着', w / 2 + 1, y + 2, 17, ink);
        label(ctx, '划烂活，带绿星的福利留着', w / 2, y, 17, cream);
      }
      if (state === 'work' && now - tauntAt < 1.6) {
        const y = hudTop + 51;
        cartoonBoss(ctx, w - 37, y + 34, 67, -.13, image);
        bubble(taunts[(misses - 1) % taunts.length], w / 2 - 15, y + 8);
      }
    }
    return { resize, showReady, start, stopEndless, update, draw, down, move, up, setImage(sprite) { image = sprite; } };
  }

  const game = { create, cartoonBoss, label, box, ink, cream, acid };
  if (typeof module !== 'undefined' && module.exports) module.exports = game;
  else root.OfficeSlash = game;
})(typeof globalThis !== 'undefined' ? globalThis : this);
