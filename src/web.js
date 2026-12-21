(function () {
  'use strict';
  const byId = (id) => document.getElementById(id);
  const arena = byId('arena');
  const ready = byId('ready');
  const result = byId('result');
  const stage = byId('stage');
  const status = byId('stage-status');
  const sound = byId('sound');
  const guide = byId('guide');
  let soundOn = false;
  let audio = null;
  let mode = 'timed';
  let pointer = null;
  const sounds = {
    start: [[390, 520, .12], [520, 780, .16, .09]],
    cut: [[610, 260, .11]],
    combo: [[480, 880, .16]],
    miss: [[370, 165, .22, 0, 'square']],
    perk: [[510, 750, .11], [760, 1110, .12, .08]],
    rush: [[480, 620, .10], [610, 760, .13, .08]],
    rushBoss: [[150, 400, .20, 0, 'triangle'], [280, 90, .15, .32]],
    stack: [[420, 155, .18, 0, 'triangle'], [730, 290, .10, .04]],
    bossThrow: [[260, 155, .13, 0, 'triangle']],
    armor: [[260, 180, .16, 0, 'triangle']],
    overtime: [[275, 140, .23, 0, 'triangle']],
    boss: [[320, 170, .21, 0, 'triangle'], [250, 115, .2, .14, 'triangle']],
    hit: [[220, 65, .13, 0, 'triangle']],
    launch: [[180, 980, .36], [820, 340, .28, .31]],
  };

  function bestKey(mode) {
    return mode === 'endless' ? 'office-slash-best-endless' : 'office-slash-best';
  }
  function readBest(mode) {
    try { return Math.max(0, Number(localStorage.getItem(bestKey(mode))) || 0); }
    catch { return 0; }
  }
  function record(score, mode) {
    const best = Math.max(readBest(mode), score);
    if (mode === 'timed') byId('best').textContent = best;
    try { localStorage.setItem(bestKey(mode), String(best)); } catch {}
    return best;
  }
  function playSound(event) {
    if (!soundOn || !audio || !sounds[event]) return;
    for (const [from, to, length, delay = 0, shape = 'sine'] of sounds[event]) {
      const when = audio.currentTime + delay;
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      oscillator.type = shape;
      oscillator.frequency.setValueAtTime(from, when);
      oscillator.frequency.exponentialRampToValueAtTime(to, when + length);
      gain.gain.setValueAtTime(.001, when);
      gain.gain.exponentialRampToValueAtTime(.095, when + .011);
      gain.gain.exponentialRampToValueAtTime(.001, when + length);
      oscillator.connect(gain);
      gain.connect(audio.destination);
      oscillator.start(when);
      oscillator.stop(when + length + .01);
    }
  }
  function onEvent(event, data) {
    playSound(event);
    if (event === 'start') status.textContent = '划掉烂活，带绿星的福利留着';
    if (event === 'rushBoss') status.textContent = data.second ? '老板又来加活了！' : '老板抱着急件来加活了！';
    if (event === 'rush') status.textContent = '下班前最后一波！';
    if (event === 'boss') status.textContent = '先劈开老板怀里的急件！';
    if (event === 'stack') status.textContent = '急件已劈开，连划老板！';
    if (event === 'launch') status.textContent = '老板飞出去啦！';
    if (event === 'nextRound') status.textContent = '第 ' + data.round + ' 轮开始';
    if (event !== 'finish') return;
    stage.classList.remove('is-playing');
    status.textContent = data.won ? '挑战成功' : '挑战结束';
    const endless = data.mode === 'endless';
    byId('stop-endless').hidden = true;
    byId('result-time').textContent = endless ? '无限加班' : '18:00';
    byId('result-title').textContent = endless ? '收工！' : data.won ? '准点下班！' : '老板还没飞走';
    byId('result-line').textContent = endless
      ? '打飞老板 ' + data.bossesCleared + ' 次，带走 ' + data.perks.length + ' 份福利。'
      : data.won
        ? '老板飞出 ' + data.distance + ' 米，带走 ' + data.perks.length + ' 份福利。'
        : '带走 ' + data.perks.length + ' 份福利，划掉 ' + data.cuts + ' 件烂活。';
    const tray = byId('result-perks');
    const tally = new Map();
    for (const id of data.perkIds) tally.set(id, (tally.get(id) || 0) + 1);
    tray.replaceChildren(...Array.from(tally, ([id, count]) => itemTile(id, false, count)));
    tray.hidden = !tally.size;
    byId('result-score').textContent = data.score;
    result.hidden = false;
    byId('replay').focus({ preventScroll: true });
    byId('result-best').textContent = record(data.score, data.mode);
  }

  function paintItem(canvas, item, caption = false) {
    canvas.width = 224;
    canvas.height = caption ? 220 : 200;
    const ctx = canvas.getContext('2d');
    ctx.translate(canvas.width / 2, caption ? 96 : canvas.height / 2);
    OfficeItems.draw(ctx, item, caption ? 162 : 186, { caption });
  }
  function itemTile(id, notes = false, count = 1) {
    const item = OfficeItems.catalog[id];
    const tile = document.createElement('li');
    const canvas = document.createElement('canvas');
    const name = document.createElement('span');
    canvas.setAttribute('aria-hidden', 'true');
    name.textContent = item.label + (count > 1 ? ' ×' + count : '');
    paintItem(canvas, item);
    tile.append(canvas, name);
    if (notes) {
      const special = item.split ? '切开后弹出两份' : item.armor ? '挥两刀才能切开' : item.urgent ? '漏掉扣 80 分' : '';
      if (special) {
        const note = document.createElement('small');
        note.textContent = special;
        tile.append(note);
      }
    }
    return tile;
  }
  document.querySelectorAll('[data-item]').forEach(canvas => paintItem(canvas, OfficeItems.catalog[canvas.dataset.item], true));
  function showCatalog(perks) {
    byId('show-perks').setAttribute('aria-pressed', String(perks));
    byId('show-work').setAttribute('aria-pressed', String(!perks));
    const ids = perks ? OfficeItems.perkIds : OfficeItems.workIds;
    byId('catalog-items').replaceChildren(...ids.map(id => itemTile(id, true)));
  }
  byId('show-perks').addEventListener('click', () => showCatalog(true));
  byId('show-work').addEventListener('click', () => showCatalog(false));
  showCatalog(true);

  const game = OfficeSlash.create(arena, {
    onEvent,
    makeCanvas: () => document.createElement('canvas'),
    reducedMotion: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
  });
  const sprite = new Image();
  sprite.onload = () => game.setImage(sprite);
  sprite.src = 'assets/boss.png';
  function fit() {
    const metrics = getComputedStyle(stage);
    const top = (parseFloat(metrics.getPropertyValue('--safe-top')) || 0) + 14;
    const bottom = parseFloat(metrics.getPropertyValue('--safe-bottom')) || 0;
    game.resize(arena.clientWidth, arena.clientHeight, window.devicePixelRatio || 1, { top, bottom });
    game.draw();
  }
  new ResizeObserver(fit).observe(arena);
  fit();
  byId('best').textContent = readBest('timed');
  function play(selectedMode) {
    if (guide.open) guide.close();
    pointer = null;
    ready.hidden = true;
    result.hidden = true;
    stage.classList.add('is-playing');
    if (soundOn && audio) audio.resume().catch(() => {});
    mode = selectedMode;
    byId('stop-endless').hidden = mode !== 'endless';
    game.start(mode);
  }
  byId('play').addEventListener('click', () => play('timed'));
  byId('endless').addEventListener('click', () => play('endless'));
  byId('replay').addEventListener('click', () => play(mode));
  byId('stop-endless').addEventListener('click', () => game.stopEndless());
  byId('home').addEventListener('click', () => {
    result.hidden = true;
    ready.hidden = false;
    status.textContent = '准备下班';
    game.showReady();
    game.draw();
    byId('play').focus({ preventScroll: true });
  });
  byId('open-guide').addEventListener('click', () => {
    if (!guide.open) guide.showModal();
  });
  sound.addEventListener('click', () => {
    soundOn = !soundOn;
    if (soundOn && !audio) {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (Audio) audio = new Audio();
    }
    if (soundOn && audio) {
      audio.resume().then(() => playSound('cut')).catch(() => {});
    }
    sound.querySelector('span').textContent = soundOn ? '声音开启' : '声音关闭';
    sound.querySelector('path').setAttribute('d', 'M4 9v6h4l5 4V5L8 9H4Z ' +
      (soundOn ? 'M16 9a4 4 0 0 1 0 6m2-8a7 7 0 0 1 0 10' : 'm16 10 4 4m0-4-4 4'));
    sound.setAttribute('aria-pressed', String(soundOn));
    sound.setAttribute('aria-label', soundOn ? '关闭声音' : '开启声音');
  });
  function position(event) {
    const bounds = arena.getBoundingClientRect();
    return [event.clientX - bounds.left, event.clientY - bounds.top];
  }
  arena.addEventListener('pointerdown', (event) => {
    if (pointer !== null || event.button !== 0 || !stage.classList.contains('is-playing')) return;
    event.preventDefault();
    pointer = event.pointerId;
    arena.setPointerCapture(pointer);
    game.down(...position(event));
  });
  arena.addEventListener('pointermove', (event) => {
    if (event.pointerId !== pointer) return;
    const samples = event.getCoalescedEvents?.();
    for (const sample of samples?.length ? samples : [event]) game.move(...position(sample));
  });
  arena.addEventListener('contextmenu', event => event.preventDefault());
  function release(event) {
    if (event.pointerId !== pointer) return;
    game.up();
    pointer = null;
  }
  arena.addEventListener('pointerup', release);
  arena.addEventListener('pointercancel', release);
  arena.addEventListener('lostpointercapture', release);
  let previous = null;
  function draw(time) {
    if (stage.classList.contains('is-playing') && !document.hidden) {
      game.update(previous === null ? 0 : Math.min(.05, (time - previous) / 1000));
      game.draw();
    }
    previous = time;
    requestAnimationFrame(draw);
  }
  document.addEventListener('visibilitychange', () => {
    previous = null;
    if (document.hidden) {
      pointer = null;
      game.up();
    }
  });
  requestAnimationFrame(draw);
})();
