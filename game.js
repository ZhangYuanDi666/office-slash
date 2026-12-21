const { create, cartoonBoss, box, label, ink, cream, acid } = require('./src/engine.js');
const { catalog, draw: drawObject } = require('./src/items.js');

const canvas = wx.createCanvas();
const ctx = canvas.getContext('2d');
const getMetrics = () => wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync();
const sprite = wx.createImage();
let w = 0, h = 0, dpr = 1, safeTop = 0, safeBottom = 0;
let result = null, menu = true, menuDirty = true, finger = null, hidden = false;
let mode = 'timed';
const bestKeys = { timed: 'office-slash-best', endless: 'office-slash-best-endless' };
const best = { timed: Number(wx.getStorageSync(bestKeys.timed)) || 0, endless: Number(wx.getStorageSync(bestKeys.endless)) || 0 };

const game = create(canvas, {
  nativeMenu: true,
  makeCanvas: () => wx.createOffscreenCanvas ? wx.createOffscreenCanvas({ type: '2d', width: 1, height: 1 }) : null,
  onEvent(event, data) {
    if (event === 'launch' && wx.vibrateShort) wx.vibrateShort({ type: 'medium' });
    if (event !== 'finish') return;
    result = data;
    menu = true;
    menuDirty = true;
    finger = null;
    best[mode] = Math.max(best[mode], data.score);
    wx.setStorageSync(bestKeys[mode], best[mode]);
  },
});
sprite.onload = () => {
  game.setImage(sprite);
  menuDirty = true;
};
sprite.src = 'assets/boss.png';

function fit(override = {}) {
  const metrics = getMetrics();
  w = override.windowWidth || metrics.windowWidth;
  h = override.windowHeight || metrics.windowHeight;
  dpr = Math.min(3, metrics.pixelRatio || 1);
  const capsule = wx.getMenuButtonBoundingClientRect ? wx.getMenuButtonBoundingClientRect() : null;
  safeTop = Math.max(14, (capsule?.bottom || metrics.statusBarHeight || 22) + 10);
  const bottom = metrics.safeArea?.bottom;
  safeBottom = bottom ? Math.max(0, h + (metrics.screenTop || 0) - bottom) : 0;
  game.resize(w, h, dpr, { top: safeTop, bottom: safeBottom });
  menuDirty = true;
}
fit();
if (wx.onWindowResize) wx.onWindowResize(fit);

function buttonRect() {
  const width = Math.min(w - 42, 315);
  const height = 52;
  if (result) return { x: (w - width) / 2, y: h * .664, width, height };
  return { x: (w - width) / 2, y: h - safeBottom - height - 77, width, height };
}
function endlessButton() {
  const main = buttonRect();
  return { ...main, y: main.y + main.height + 8, height: 44 };
}
function homeButton() {
  const main = buttonRect();
  return { x: (w - 110) / 2, y: main.y + main.height + 7, width: 110, height: 44 };
}
function stopButton() {
  return { x: w - 98, y: h - safeBottom - 51, width: 85, height: 44 };
}
function contains(rect, x, y) {
  return x >= rect.x && x <= rect.x + rect.width && y >= rect.y && y <= rect.y + rect.height;
}

function drawResults() {
  ctx.fillStyle = '#211633ab';
  ctx.fillRect(0, 0, w, h);
  box(ctx, 16, h * .22, w - 32, h * .58, 17, '#33234f', '#bda2e7');
  label(ctx, mode === 'endless' ? '无限加班' : '18:00', w / 2, h * .278, 18, acid);
  label(ctx, mode === 'endless' ? '收工！' : result.won ? '准点下班！' : '老板还没飞走', w / 2, h * .335, Math.min(w * .095, 37));
  const summary = mode === 'endless'
    ? '打飞老板 ' + result.bossesCleared + ' 次，带走 ' + result.perks.length + ' 份福利'
    : result.won ? '老板飞出 ' + result.distance + ' 米，带走 ' + result.perks.length + ' 份福利'
      : '带走 ' + result.perks.length + ' 份福利，切掉 ' + result.cuts + ' 件烂活';
  label(ctx, summary, w / 2, h * .403, 13);
  label(ctx, '得分 ' + result.score + '   最佳 ' + best[mode], w / 2, h * .46, 16, acid);
  const distinctPerks = [...new Set(result.perkIds)];
  for (let row = 0; row < 2; row++) {
    const received = distinctPerks.slice(row * 6, (row + 1) * 6);
    const gap = Math.min((w - 42) / 6, 46);
    received.forEach((id, i) => {
      ctx.save();
      ctx.translate(w / 2 + (i - (received.length - 1) / 2) * gap, h * (.535 + row * .068));
      drawObject(ctx, catalog[id], Math.min(gap * .73, 35), { caption: false });
      ctx.restore();
    });
  }
}

function drawIntro() {
  const backdrop = ctx.createLinearGradient(0, 0, 0, h);
  backdrop.addColorStop(0, '#2d1c51');
  backdrop.addColorStop(.57, '#4a2f7963');
  backdrop.addColorStop(1, '#2a1d3f');
  ctx.fillStyle = backdrop;
  ctx.fillRect(0, 0, w, h);
  const clockY = Math.max(safeTop + 20, h * .15);
  const headline = Math.min(w * .123, h * .09, 61);
  label(ctx, '17:59 · 下班倒计时', w / 2, clockY, 13, acid);
  label(ctx, '老板，', w * .33, clockY + headline * .83, headline, cream, 950);
  label(ctx, '你也飞一个！', w / 2, clockY + headline * 1.8, headline, acid, 950);
  const bossHeight = Math.min(h * .33, w * .79);
  cartoonBoss(ctx, w * .53, h * .54, bossHeight, -.09, sprite);
  for (const [id, x, y, angle] of [['meeting', .18, .60, -.25], ['raise', .84, .62, .22]]) {
    ctx.save();
    ctx.translate(w * x, h * y);
    ctx.rotate(angle);
    drawObject(ctx, catalog[id], Math.min(w * .19, 81));
    ctx.restore();
  }
  label(ctx, '划掉烂活，绿星福利落下 +100', w / 2, buttonRect().y - 16, 13, cream);
  label(ctx, '最佳 ' + best.timed, w / 2, h - safeBottom - 12, 11, cream);
}

function drawMenu() {
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (result) drawResults();
  else drawIntro();
  const { x, y, width, height } = buttonRect();
  box(ctx, x, y + 5, width, height, 11, ink);
  box(ctx, x, y, width, height, 11, acid, ink, 2);
  label(ctx, result ? '再来一局' : '开始下班', x + width / 2, y + height / 2, 20, ink, 950);
  if (!result) {
    label(ctx, '35 秒', x + width - 33, y + height / 2, 11, ink);
    const b = endlessButton();
    box(ctx, b.x, b.y, b.width, b.height, 10, '#49336b', '#a383c9', 1);
    label(ctx, '无限加班', w / 2, b.y + b.height / 2, 15, cream);
    label(ctx, '不限时', b.x + b.width - 33, b.y + b.height / 2, 11, cream);
  } else {
    const b = homeButton();
    label(ctx, '返回首页', w / 2, b.y + b.height / 2, 12, cream);
  }
}
function drawStop() {
  const b = stopButton();
  box(ctx, b.x, b.y, b.width, b.height, 8, '#30214b', '#a98ac9', 1);
  label(ctx, '结束结算', b.x + b.width / 2, b.y + b.height / 2, 12, cream);
}

wx.onTouchStart(({ changedTouches }) => {
  if (finger !== null || !changedTouches.length) return;
  const touch = changedTouches[0];
  const x = touch.clientX ?? touch.x, y = touch.clientY ?? touch.y;
  if (menu) {
    if (result && contains(homeButton(), x, y)) {
      result = null;
      menuDirty = true;
      game.showReady();
      return;
    }
    const endless = !result && contains(endlessButton(), x, y);
    if (!endless && !contains(buttonRect(), x, y)) return;
    if (!result) mode = endless ? 'endless' : 'timed';
    menu = false;
    result = null;
    game.start(mode);
    return;
  }
  if (mode === 'endless' && contains(stopButton(), x, y)) {
    game.stopEndless();
    return;
  }
  finger = touch.identifier;
  game.down(x, y);
});
wx.onTouchMove(({ changedTouches }) => {
  const touch = changedTouches.find(item => item.identifier === finger);
  if (touch) game.move(touch.clientX ?? touch.x, touch.clientY ?? touch.y);
});
function release({ changedTouches }) {
  if (!changedTouches.some(touch => touch.identifier === finger)) return;
  finger = null;
  game.up();
}
wx.onTouchEnd(release);
wx.onTouchCancel(release);

const frame = typeof requestAnimationFrame === 'function' ? requestAnimationFrame : canvas.requestAnimationFrame.bind(canvas);
let previous = null;
wx.onHide(() => {
  hidden = true;
  previous = null;
  finger = null;
  game.up();
});
if (wx.onShow) wx.onShow(() => {
  hidden = false;
  previous = null;
  menuDirty = true;
});
function draw(time) {
  if (!hidden && (!menu || menuDirty)) {
    game.update(previous === null ? 0 : Math.min(.05, (time - previous) / 1000));
    game.draw();
    if (menu) {
      drawMenu();
      menuDirty = false;
    } else if (mode === 'endless') drawStop();
  }
  previous = hidden ? null : time;
  frame(draw);
}
frame(draw);
