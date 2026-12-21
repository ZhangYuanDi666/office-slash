(function (root) {
  'use strict';

  const ink = '#281b38';
  const cream = '#fff1d5';
  const lime = '#d7ff68';
  const coral = '#ff8a7a';
  const gold = '#ffc773';
  const mint = '#81e6aa';
  const pink = '#ffa5ba';
  const purple = '#c8abfa';

  function path(ctx, color, points, width = 3) {
    ctx.beginPath();
    for (const [x, y] of points) ctx.lineTo(x, y);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    if (width) outline(ctx, ink, width);
  }

  function outline(ctx, color, width) {
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  function rect(ctx, x, y, w, h, r, color, width = 3) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    if (width) outline(ctx, ink, width);
  }

  function oval(ctx, x, y, rx, ry, color, width = 3) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    if (width) outline(ctx, ink, width);
  }

  function line(ctx, color, width, points) {
    ctx.beginPath();
    for (const [x, y] of points) ctx.lineTo(x, y);
    outline(ctx, color, width);
  }

  function words(ctx, text, x, y, size, color, border = 0) {
    ctx.font = '900 ' + size + 'px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (border) {
      ctx.strokeStyle = ink;
      ctx.lineJoin = 'round';
      ctx.lineWidth = border;
      ctx.strokeText(text, x, y);
    }
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
  }

  function sparkle(ctx, x, y, size, color) {
    path(ctx, color, [[x, y - size], [x + size * .23, y - size * .23], [x + size, y],
      [x + size * .23, y + size * .23], [x, y + size], [x - size * .23, y + size * .23],
      [x - size, y], [x - size * .23, y - size * .23]], 1.5);
  }

  const illustrations = {
    meeting(ctx) {
      line(ctx, coral, 3, [[-27,-22],[-32,-29],[-36,-25]]);
      line(ctx, coral, 3, [[27,-23],[32,-29],[37,-26]]);
      rect(ctx,-7,-29,14,13,5,pink);
      ctx.beginPath(); ctx.moveTo(-28,13); ctx.quadraticCurveTo(-27,-22,0,-23);
      ctx.quadraticCurveTo(27,-22,28,13); ctx.closePath(); ctx.fillStyle = coral; ctx.fill(); outline(ctx,ink,3);
      line(ctx,cream,3,[[-17,2],[-14,-8],[-8,-12]]);
      rect(ctx,-37,11,74,12,5,'#d95775');
      rect(ctx,-27,22,54,6,3,pink);
    },
    paper(ctx) {
      path(ctx, '#ffb4a1', [[-29,-12],[-16,-27],[25,-24],[31,-13],[27,20],[-23,22]]);
      path(ctx, cream, [[-20,-17],[20,-16],[28,-7],[22,25],[-22,25],[-30,13]]);
      line(ctx,'#e46f7c',3,[[-13,-4],[12,-3]]);
      line(ctx,'#e46f7c',3,[[-14,4],[4,5]]);
      path(ctx,coral,[[5,16],[29,-6],[36,3],[12,25],[0,29]]);
      line(ctx,cream,2.5,[[26,-1],[31,5]]);
    },
    folder(ctx) {
      path(ctx,'#cc5679',[[-35,-17],[-26,-26],[-7,-26],[-1,-18],[35,-18],[35,22],[-34,22]]);
      path(ctx,cream,[[-22,-14],[23,-24],[29,8],[-15,16]]);
      line(ctx,'#e77680',2.5,[[-12,-8],[12,-13]]);
      path(ctx,coral,[[-33,-5],[37,-5],[28,24],[-30,24]]);
      rect(ctx,-19,5,21,8,2,cream,2);
      line(ctx,'#d45671',2,[[14,14],[25,14]]);
    },
    revision(ctx) {
      path(ctx,'#ffb19d',[[-28,-13],[-18,-23],[24,-21],[31,-11],[26,23],[-26,21]]);
      path(ctx,cream,[[-19,-20],[14,-27],[26,-18],[29,14],[-14,22]]);
      line(ctx,coral,3,[[-10,-7],[14,-12]]);
      line(ctx,coral,3,[[-8,1],[9,-3]]);
      oval(ctx,21,17,14,12,'#d95775');
      words(ctx,'v2',21,17,14,cream);
    },
    message(ctx) {
      rect(ctx,-32,-23,63,41,13,coral);
      path(ctx,coral,[[-19,14],[-22,29],[-6,17]],0);
      line(ctx,ink,3,[[-20,18],[-22,29],[-7,18]]);
      for (const x of [-15,0,15]) oval(ctx,x,-3,3,3,cream,0);
      oval(ctx,27,-20,12,12,'#bc4063');
      words(ctx,'!',27,-19,16,cream);
    },
    printer(ctx) {
      path(ctx,cream,[[-21,-28],[20,-28],[24,-1],[-24,-1]]);
      line(ctx,'#ec8493',2.4,[[-12,-20],[10,-20]]);
      rect(ctx,-39,-12,78,34,8,'#b74970');
      rect(ctx,-35,-8,70,20,6,coral,0);
      oval(ctx,26,-1,4,4,cream,0);
      rect(ctx,-24,4,46,9,4,ink,0);
      path(ctx,pink,[[-19,10],[17,10],[28,27],[-28,27]]);
      line(ctx,'#bd5075',2.5,[[-13,19],[8,19]]);
    },
    briefcase(ctx, { hits, armor }) {
      rect(ctx,-14,-29,28,13,5,'#a45379');
      rect(ctx,-38,-19,76,44,8,'#7c3e68');
      rect(ctx,-36,-18,72,21,7,'#d15975',0);
      line(ctx,ink,2.7,[[-36,2],[37,2]]);
      for (const x of [-20,12]) rect(ctx,x,-4,8,16,2,hits ? '#9a5876' : gold,2);
      words(ctx,hits ? '1' : String(armor || 2),0,15,13,cream);
      if (hits) line(ctx,cream,2.8,[[3,-16],[-3,-6],[4,1],[-4,7]]);
    },
    alarm(ctx) {
      line(ctx, '#ffac8a', 3, [[-22,-29],[-18,-34]]);
      line(ctx, '#ffac8a', 3, [[22,-29],[18,-34]]);
      oval(ctx,-25,-20,10,7,coral);
      oval(ctx,25,-20,10,7,coral);
      line(ctx,ink,4,[[-16,17],[-23,29]]);
      line(ctx,ink,4,[[16,17],[23,29]]);
      oval(ctx,0,2,26,25,'#ed636e');
      oval(ctx,0,2,19,18,cream,2.5);
      line(ctx,ink,3,[[0,-9],[0,2],[8,6]]);
      oval(ctx,0,2,2.4,2.4,ink,0);
    },
    mug(ctx) {
      line(ctx,pink,2.4,[[-12,-24],[-16,-30],[-10,-35]]);
      line(ctx,pink,2.4,[[3,-24],[1,-29],[8,-35]]);
      oval(ctx,25,2,13,15,'#ba4769');
      oval(ctx,26,1,6.5,8,'#794e8e',2.4);
      path(ctx,coral,[[-33,-15],[23,-15],[17,23],[10,28],[-20,27],[-27,19]]);
      oval(ctx,-5,-14,28,7,'#934967');
      words(ctx,'加班',-5,7,16,ink);
    },
    deck(ctx) {
      rect(ctx,-31,-18,65,41,5,'#bf4f75');
      path(ctx,pink,[[-37,-25],[25,-26],[28,15],[-35,16]]);
      rect(ctx,-30,-19,49,28,2,cream,0);
      path(ctx,'#eb778a',[[-24,4],[-14,-9],[-6,-1],[-1,-6],[13,4]],0);
      oval(ctx,10,-11,3.5,3.5,'#eb778a',0);
      rect(ctx,15,8,23,16,5,coral,2.5);
      words(ctx,'PPT',26.5,16.5,10,ink);
    },
    stamp(ctx) {
      oval(ctx,0,-17,19,12,'#f78887');
      path(ctx,coral,[[-11,-14],[11,-14],[16,7],[-16,7]]);
      rect(ctx,-31,1,62,16,5,pink);
      rect(ctx,-33,12,66,12,4,'#b53e64');
      line(ctx,cream,2.5,[[-16,5],[16,5]]);
    },
    lastminute(ctx) {
      path(ctx,'#9d3f65',[[-36,-16],[29,-22],[37,17],[-30,28]]);
      path(ctx,pink,[[-33,-22],[29,-29],[33,14],[-29,20]]);
      path(ctx,cream,[[-30,-26],[31,-19],[27,24],[-36,16]]);
      rect(ctx,-23,-10,47,15,3,coral,2);
      words(ctx,'马上改',0,-2,12,ink);
      line(ctx,'#e47683',2.5,[[-24,10],[15,14]]);
      line(ctx,'#e47683',2.5,[[-25,16],[4,19]]);
      oval(ctx,28,-19,8,8,gold,2.5);
    },
    gantt(ctx) {
      rect(ctx,-37,-25,74,51,6,cream);
      rect(ctx,-35,-24,70,10,4,coral,0);
      for (const x of [-13,0,13,26]) line(ctx,'#d7a8ad',1.6,[[x,-11],[x,21]]);
      rect(ctx,-28,-8,30,7,2,'#eb7b87',0);
      rect(ctx,-11,3,35,7,2,'#a370bd',0);
      rect(ctx,8,14,22,7,2,'#e78a75',0);
    },
    inbox(ctx) {
      path(ctx,'#a94e75',[[-25,-19],[25,-19],[38,5],[38,23],[-38,23],[-38,5]]);
      path(ctx,cream,[[-19,-26],[24,-22],[22,13],[-22,13]]);
      line(ctx,'#e9818c',2.5,[[-13,-15],[15,-13]]);
      path(ctx,coral,[[-38,5],[-13,5],[-9,14],[9,14],[13,5],[38,5],[38,26],[-38,26]]);
    },
    spreadsheet(ctx) {
      path(ctx,cream,[[-31,-26],[21,-26],[34,-14],[34,26],[-31,26]]);
      path(ctx,pink,[[20,-26],[20,-13],[34,-13]],2);
      for (const y of [-6,3,12,21]) line(ctx,'#d58b9b',1.7,[[-22,y],[24,y]]);
      for (const x of [-23,-8,8,24]) line(ctx,'#d58b9b',1.7,[[x,-6],[x,21]]);
      rect(ctx,-22,-6,14,9,0,'#ee7c88',0);
      rect(ctx,9,12,14,9,0,'#ee7c88',0);
    },
    calculator(ctx) {
      rect(ctx,-25,-31,50,63,7,'#8e4c76');
      rect(ctx,-18,-24,36,16,4,cream,2);
      words(ctx,'0.00',0,-15,10,ink);
      for (const x of [-16,-4,8]) {
        for (const y of [-1,10,21]) rect(ctx,x,y,8,7,2,x === 8 ? coral : pink,0);
      }
    },
    binders(ctx) {
      rect(ctx,-34,7,66,20,4,'#b25375');
      rect(ctx,-36,-13,67,20,4,'#e88288');
      path(ctx,pink,[[-28,-28],[31,-27],[36,-15],[-32,-14]]);
      for (const y of [-5,16]) {
        oval(ctx,-23,y,4,4,ink,0);
        rect(ctx,-10,y - 3,22,6,2,cream,0);
      }
    },
    headset(ctx) {
      ctx.beginPath(); ctx.ellipse(0,-2,29,25,0,Math.PI,Math.PI*2); outline(ctx,ink,10);
      ctx.beginPath(); ctx.ellipse(0,-2,29,25,0,Math.PI,Math.PI*2); outline(ctx,coral,5);
      rect(ctx,-36,-6,15,28,7,'#a84c77');
      rect(ctx,21,-6,15,28,7,'#a84c77');
      line(ctx,ink,4,[[29,19],[22,27],[9,27]]);
      oval(ctx,5,27,7,4,pink,2);
    },
    cable(ctx) {
      ctx.beginPath(); ctx.moveTo(-30,-12); ctx.bezierCurveTo(-35,28,22,35,26,13);
      ctx.bezierCurveTo(31,-3,-22,-6,-8,18); ctx.bezierCurveTo(0,31,23,11,25,-16);
      outline(ctx,ink,10); outline(ctx,coral,5);
      rect(ctx,-38,-28,17,20,3,pink);
      rect(ctx,18,-29,16,17,3,gold);
      line(ctx,ink,2,[[-30,-28],[-30,-33]]);
      line(ctx,ink,2,[[26,-29],[26,-34]]);
    },
    router(ctx) {
      line(ctx,ink,6,[[-28,4],[-32,-25]]);
      line(ctx,ink,6,[[28,4],[32,-25]]);
      rect(ctx,-37,-3,74,26,7,'#b75b83');
      rect(ctx,-34,-2,68,12,5,pink,0);
      oval(ctx,-23,12,3,3,gold,0);
      oval(ctx,-12,12,3,3,'#f5928a',0);
      line(ctx,coral,2.5,[[-12,-19],[-5,-24],[5,-24],[12,-19]]);
      line(ctx,coral,2.5,[[-6,-15],[0,-18],[6,-15]]);
    },
    bug(ctx) {
      for (const side of [-1,1]) {
        for (const y of [-8,5,18]) line(ctx,ink,4,[[side*12,y],[side*28,y-3],[side*34,y+2]]);
        line(ctx,ink,3,[[side*8,-15],[side*15,-26],[side*22,-30]]);
      }
      oval(ctx,0,6,24,24,'#aa4977');
      oval(ctx,0,4,19,20,coral,2);
      line(ctx,ink,2,[[0,-15],[0,23]]);
      oval(ctx,-8,-2,3,3,gold,0);
      oval(ctx,8,7,3,3,gold,0);
    },
    toolbox(ctx) {
      rect(ctx,-11,-28,22,13,4,'#aa5877');
      path(ctx,coral,[[-30,-19],[30,-19],[37,-5],[32,25],[-31,25],[-37,-5]]);
      path(ctx,pink,[[-36,-5],[36,-5],[33,7],[-34,7]],2);
      rect(ctx,-8,0,16,13,3,gold,2);
      line(ctx,'#a95772',2,[[16,15],[26,15]]);
    },
    flashdrive(ctx) {
      rect(ctx,13,-12,25,24,3,'#ded4df');
      rect(ctx,24,-7,8,4,1,'#765671',0);
      rect(ctx,24,3,8,4,1,'#765671',0);
      rect(ctx,-37,-18,58,36,10,'#e67587');
      rect(ctx,-30,-11,39,22,6,'#ac5379',0);
      oval(ctx,-22,0,4,4,cream,0);
      words(ctx,'U',-1,1,13,cream);
    },
    fan(ctx) {
      oval(ctx,0,-6,29,27,'#c47199');
      oval(ctx,0,-6,23,21,pink,2);
      path(ctx,'#8e4b79',[[0,-6],[-2,-25],[9,-22],[9,-13]],0);
      path(ctx,'#8e4b79',[[0,-6],[20,1],[14,9],[3,5]],0);
      path(ctx,'#8e4b79',[[0,-6],[-13,11],[-20,5],[-16,-3]],0);
      oval(ctx,0,-6,5,5,cream,2);
      rect(ctx,-16,22,32,8,4,coral,2);
    },
    magnifier(ctx) {
      line(ctx,ink,13,[[11,11],[32,30]]);
      line(ctx,coral,7,[[11,11],[32,30]]);
      oval(ctx,-10,-9,24,23,'#bb6a9a');
      oval(ctx,-10,-9,18,17,'#f6c5c4',2);
      line(ctx,cream,2.8,[[-22,-8],[-19,-16],[-12,-20]]);
    },
    mic(ctx) {
      rect(ctx,-14,-29,28,37,13,coral);
      for (const x of [-6,0,6]) line(ctx,'#a55076',2,[[x,-22],[x,-9]]);
      ctx.beginPath(); ctx.ellipse(0,2,23,16,0,0,Math.PI); outline(ctx,ink,4);
      line(ctx,ink,4,[[0,18],[0,27]]);
      rect(ctx,-16,25,32,6,3,pink,2);
    },
    poster(ctx) {
      path(ctx,cream,[[-29,-23],[29,-23],[24,19],[-25,19]]);
      rect(ctx,-34,-27,68,7,3,'#b75c83');
      rect(ctx,-29,17,58,7,3,'#b75c83');
      path(ctx,coral,[[-20,9],[-12,-7],[-4,3],[8,-14],[18,9]],0);
      line(ctx,ink,3,[[0,23],[0,31]]);
    },
    parcel(ctx) {
      path(ctx,'#d9827d',[[-33,-11],[0,-29],[34,-11],[34,13],[0,31],[-33,13]]);
      path(ctx,'#f5aa8a',[[-33,-11],[0,-29],[34,-11],[0,7]]);
      path(ctx,'#ffc9a4',[[-14,-21],[-5,-26],[27,-7],[27,8],[18,13],[18,-2]],1.6);
      line(ctx,ink,3,[[0,7],[0,29]]);
      line(ctx,ink,3,[[-33,-11],[0,7],[34,-11]]);
    },
    phone(ctx) {
      rect(ctx,-22,-31,44,62,8,'#a2527c');
      rect(ctx,-16,-23,32,41,4,'#ffb4a3',2);
      words(ctx,'99+',0,-1,12,ink);
      oval(ctx,0,24,3.5,3.5,cream,0);
      line(ctx,coral,2.8,[[-30,-15],[-34,-6],[-30,4]]);
      line(ctx,coral,2.8,[[30,-15],[34,-6],[30,4]]);
    },
    funnel(ctx) {
      path(ctx,'#d76a87',[[-33,-16],[33,-16],[8,9],[8,29],[-8,23],[-8,9]]);
      oval(ctx,0,-17,33,10,pink);
      oval(ctx,0,-16,22,5,'#8e4a72',0);
      line(ctx,cream,2.5,[[-20,-4],[-8,8]]);
    },
    form(ctx) {
      rect(ctx,-29,-23,58,50,4,'#cf6486');
      rect(ctx,-23,-21,46,41,3,cream,2);
      rect(ctx,-12,-27,24,9,4,'#b3537b');
      for (const y of [-8,3,14]) {
        rect(ctx,-16,y,5,5,1,coral,1);
        line(ctx,'#b77491',2,[[-7,y+2],[14,y+2]]);
      }
    },
    raise(ctx) {
      path(ctx,'#79cfa4',[[-35,-10],[29,-26],[37,10],[-27,25]]);
      rect(ctx,-36,-13,72,36,6,'#a9eea2');
      rect(ctx,-30,-7,60,24,3,'#7ccb97',2);
      oval(ctx,0,5,13,10,cream,2);
      words(ctx,'¥',0,5,15,'#244736');
      for (const x of [-22,22]) oval(ctx,x,5,3,3,lime,0);
    },
    promotion(ctx) {
      path(ctx,'#b099f7',[[-18,-3],[0,4],[-9,28],[-17,21],[-30,21]]);
      path(ctx,'#9277e2',[[19,-3],[0,4],[10,28],[18,21],[30,21]]);
      oval(ctx,0,-7,23,23,gold);
      oval(ctx,0,-7,17,17,'#ffe29b',2);
      sparkle(ctx,0,-7,12,'#efa95f');
    },
    bonus(ctx) {
      rect(ctx,-25,-30,50,59,7,'#e75864');
      path(ctx,'#ff9177',[[-24,-24],[24,-24],[24,-12],[0,1],[-24,-12]],2);
      oval(ctx,0,-4,11,11,gold,2);
      words(ctx,'¥',0,-4,13,'#89374e');
      line(ctx,'#fca783',2.3,[[-14,17],[14,17]]);
    },
    vacation(ctx) {
      rect(ctx,-12,-29,24,14,4,mint);
      rect(ctx,-36,-20,72,45,9,'#55cbb0');
      line(ctx,'#278776',3,[[-22,-16],[-22,22]]);
      line(ctx,'#278776',3,[[22,-16],[22,22]]);
      rect(ctx,-10,-7,20,15,3,gold,2);
      path(ctx,cream,[[-7,13],[1,9],[13,13],[8,20],[-5,20]],1.5);
    },
    meal(ctx) {
      rect(ctx,-37,-12,74,36,12,'#83cfab');
      oval(ctx,0,-7,36,17,cream);
      oval(ctx,-14,-8,14,9,'#f4c976',0);
      oval(ctx,14,-7,12,8,'#7ebf79',0);
      oval(ctx,10,-8,3,3,'#b5e990',0);
      oval(ctx,18,-7,3,3,'#b5e990',0);
      line(ctx, '#a65e62', 3, [[-30,-19],[31,-28]]);
      line(ctx, '#a65e62', 3, [[-26,-15],[36,-22]]);
    },
    timeoff(ctx) {
      rect(ctx,-30,-22,60,49,7,cream);
      rect(ctx,-29,-21,58,13,5,'#a995ec',0);
      for (const x of [-15,15]) line(ctx,ink,4,[[x,-28],[x,-16]]);
      oval(ctx,0,8,13,12,mint,2);
      line(ctx,'#27564a',3,[[-6,8],[-2,12],[6,3]]);
    },
    taxi(ctx) {
      path(ctx,gold,[[-31,-4],[-19,-21],[15,-21],[28,-4],[40,0],[41,15],[-40,15],[-39,1]]);
      path(ctx,'#a7e5d4',[[-23,-6],[-16,-16],[-3,-16],[-3,-6]],2);
      path(ctx,'#a7e5d4',[[3,-16],[13,-16],[22,-6],[3,-6]],2);
      rect(ctx,-8,-27,16,7,2,cream,2);
      oval(ctx,-23,15,9,9,ink,1);
      oval(ctx,23,15,9,9,ink,1);
      for (const x of [-23,23]) oval(ctx,x,15,3,3,cream,0);
      for (const x of [-9,0,9]) rect(ctx,x,0,4,4,1,'#67435a',0);
    },
    snack(ctx) {
      for (const [x,y] of [[-20,-14],[-10,-23],[1,-23],[12,-20],[22,-13]]) oval(ctx,x,y,9,8,'#ffe299',2.3);
      path(ctx,'#ba9aea',[[-28,-12],[28,-12],[19,27],[-19,27]]);
      path(ctx,cream,[[-20,-10],[-12,-10],[-8,25],[-15,25]],0);
      path(ctx,cream,[[13,-10],[21,-10],[16,25],[9,25]],0);
      sparkle(ctx,0,8,9,gold);
    },
    health(ctx) {
      rect(ctx,-12,-27,24,13,4,'#81cbb4');
      rect(ctx,-34,-17,68,43,9,'#aee2ba');
      rect(ctx,-29,-13,58,12,5,'#d6f0cf',0);
      path(ctx,'#377361',[[-5,-9],[5,-9],[5,-2],[13,-2],[13,8],[5,8],[5,16],[-5,16],[-5,8],[-13,8],[-13,-2],[-5,-2]],0);
    },
    remote(ctx) {
      rect(ctx,-30,-24,60,40,6,'#b096e9');
      rect(ctx,-24,-18,48,29,3,'#41616f',2);
      path(ctx,'#a9e6b6',[[-12,-5],[0,-14],[12,-5],[8,-5],[8,5],[-8,5],[-8,-5]],0);
      path(ctx,purple,[[-30,15],[30,15],[40,22],[33,27],[-33,27],[-40,22]]);
      line(ctx,cream,2,[[-8,21],[8,21]]);
    },
    gym(ctx) {
      rect(ctx,-23,-5,46,11,4,'#afb6d2');
      for (const x of [-34,21]) {
        rect(ctx,x,-15,13,30,4,'#81b894');
        rect(ctx,x + 2,-12,4,19,2,'#b9ec9a',0);
      }
      rect(ctx,-25,-21,11,42,4,'#6ada9c');
      rect(ctx,14,-21,11,42,4,'#6ada9c');
    },
    learning(ctx) {
      path(ctx,'#80c79a',[[-35,-20],[-7,-21],[0,-16],[7,-21],[35,-20],[35,21],[8,23],[0,28],[-8,23],[-35,21]]);
      path(ctx,cream,[[-30,-23],[-8,-23],[0,-17],[8,-23],[30,-23],[30,17],[9,18],[0,23],[-8,18],[-30,17]],2);
      line(ctx,'#579781',2.5,[[0,-16],[0,17]]);
      line(ctx,'#81bb9d',2.3,[[-22,-12],[-9,-10]]);
      line(ctx,'#81bb9d',2.3,[[-21,-4],[-10,-2]]);
      sparkle(ctx,16,-3,9,gold);
    },
  };

  const work = {
    meeting: { label: '临时会议', hit: [35, 27] },
    paper: { label: '再改一版', hit: [32, 26] },
    folder: { label: '最终版', hit: [35, 25], split: true },
    revision: { label: '最终版_v2', hit: [31, 26] },
    message: { label: '未读消息', hit: [32, 25] },
    printer: { label: '连夜打印', hit: [39, 26] },
    briefcase: { label: '加急公文包', hit: [38, 26], armor: 2 },
    alarm: { label: '催办闹钟', hit: [30, 28], urgent: true },
    mug: { label: '加班咖啡', hit: [34, 26] },
    deck: { label: '改 PPT', hit: [37, 26] },
    stamp: { label: '领导签批', hit: [32, 26] },
    lastminute: { label: '下班前改完', hit: [36, 28] },
    gantt: { label: '重排排期', hit: [37, 26] },
    inbox: { label: '清空收件箱', hit: [37, 26] },
    spreadsheet: { label: '重做报表', hit: [34, 27] },
    calculator: { label: '重新对账', hit: [25, 31] },
    binders: { label: '补写周报', hit: [35, 26] },
    headset: { label: '客服支援', hit: [35, 26] },
    cable: { label: '重接投影', hit: [34, 30] },
    router: { label: '修会议网络', hit: [37, 27] },
    bug: { label: '线上报错', hit: [33, 27] },
    toolbox: { label: '紧急修复', hit: [36, 27] },
    flashdrive: { label: '找旧版本', hit: [37, 20] },
    fan: { label: '机房巡检', hit: [29, 29] },
    magnifier: { label: '全量复核', hit: [31, 28] },
    mic: { label: '临时演讲', hit: [23, 30] },
    poster: { label: '海报改字', hit: [34, 29] },
    parcel: { label: '临时寄样', hit: [34, 30] },
    phone: { label: '电话催进度', hit: [23, 31] },
    funnel: { label: '清洗数据', hit: [33, 27] },
    form: { label: '补填审批表', hit: [29, 27] },
  };
  const perks = {
    raise: { label: '加薪 10%', hit: [36, 24] },
    promotion: { label: '升职', hit: [25, 28] },
    bonus: { label: '年终奖', hit: [26, 30] },
    vacation: { label: '带薪假', hit: [36, 26] },
    meal: { label: '餐补', hit: [37, 26] },
    timeoff: { label: '调休券', hit: [31, 28] },
    taxi: { label: '打车补贴', hit: [39, 24] },
    snack: { label: '零食礼包', hit: [29, 28] },
    health: { label: '体检套餐', hit: [34, 26] },
    remote: { label: '居家办公', hit: [37, 26] },
    gym: { label: '健身卡', hit: [36, 22] },
    learning: { label: '学习基金', hit: [35, 27] },
  };
  const catalog = {};
  for (const [kind, group] of [['work', work], ['perk', perks]]) {
    for (const [id, detail] of Object.entries(group)) catalog[id] = { id, kind, ...detail };
  }

  function draw(ctx, item, size, { caption = true } = {}) {
    const scale = size / 86;
    const isPerk = item.kind === 'perk';
    ctx.save();
    ctx.scale(scale, scale);
    ctx.shadowColor = '#241632ae';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 4 * scale;
    illustrations[item.id](ctx, item);
    ctx.shadowColor = 'transparent';
    const [edge] = item.hit;
    if (isPerk) {
      sparkle(ctx, -edge - 1, -20, 7, lime);
      sparkle(ctx, edge + 1, -9, 5, lime);
    } else {
      line(ctx, coral, 2.4, [[-edge - 3,-16],[-edge - 9,-22]]);
      line(ctx, coral, 2.4, [[edge + 3,-14],[edge + 8,-18]]);
    }
    if (caption) words(ctx, (isPerk ? '✦ ' : '') + item.label, 0, 44, 14, isPerk ? lime : '#ffe1d7', 4);
    ctx.restore();
  }

  const items = { catalog, perkIds: Object.keys(perks), workIds: Object.keys(work).filter(id => id !== 'revision'), draw };
  if (typeof module !== 'undefined' && module.exports) module.exports = items;
  else root.OfficeItems = items;
})(typeof globalThis !== 'undefined' ? globalThis : this);
