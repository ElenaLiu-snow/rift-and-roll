/* 结果卡：Canvas 绘制 1080×1440（3:4，适配小红书/朋友圈），导出 PNG */
window.RRCard = (function () {
  const W = 1080, H = 1440;
  const F = {
    en: '"Didot", "Bodoni 72", "Playfair Display", Georgia, serif',
    cn: '"Songti SC", "STSong", "Noto Serif SC", "Source Han Serif SC", serif',
    type: '"American Typewriter", "Courier New", monospace',
    sans: '"PingFang SC", "Hiragino Sans GB", "Noto Sans SC", sans-serif'
  };
  const C = { paper: '#efe4cc', ink: '#2a1f17', soft: '#5a4a3c', mustard: '#e8b44a', red: '#b8473a', teal: '#7fb3a6', orange: '#d98c6a', dark: '#1b1410' };

  function tokens(text) { return text.match(/[A-Za-z0-9'’.,!?&\-:()]+|\s+|./g) || []; }
  function wrap(ctx, text, maxW) {
    const lines = []; let cur = '';
    for (const t of tokens(text)) {
      const test = cur + t;
      if (ctx.measureText(test).width > maxW && cur.trim()) { lines.push(cur.trimEnd()); cur = t.trimStart(); }
      else cur = test;
    }
    if (cur.trim()) lines.push(cur.trim());
    return lines;
  }
  function drawLines(ctx, text, x, y, maxW, lh, maxLines) {
    let lines = wrap(ctx, text, maxW);
    if (maxLines && lines.length > maxLines) { lines = lines.slice(0, maxLines); lines[maxLines - 1] = lines[maxLines - 1].replace(/.$/, '…'); }
    lines.forEach((l, i) => ctx.fillText(l, x, y + i * lh));
    return lines.length * lh;
  }
  function noise(ctx, alpha) {
    const n = document.createElement('canvas'); n.width = n.height = 200;
    const nx = n.getContext('2d'); const img = nx.createImageData(200, 200);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = Math.random() * 255; img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = Math.random() * alpha;
    }
    nx.putImageData(img, 0, 0);
    ctx.save(); ctx.fillStyle = ctx.createPattern(n, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
  }
  function vinyl(ctx, cx, cy, r, labelColor, labelText) {
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fillStyle = '#141110'; ctx.fill();
    for (let rr = r - 8; rr > r * 0.36; rr -= 5) {
      ctx.beginPath(); ctx.arc(cx, cy, rr, 0, Math.PI * 2);
      ctx.strokeStyle = rr % 10 < 5 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.35)'; ctx.lineWidth = 2; ctx.stroke();
    }
    // 高光
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r - 6, -0.9, -0.55); ctx.closePath();
    ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r - 6, 2.25, 2.6); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.arc(cx, cy, r * 0.34, 0, Math.PI * 2); ctx.fillStyle = labelColor; ctx.fill();
    ctx.fillStyle = C.ink; ctx.textAlign = 'center';
    ctx.font = `700 15px ${F.en}`; ctx.fillText(labelText, cx, cy - 22, r * 0.58);
    ctx.font = `14px ${F.type}`; ctx.fillText('SIDE A · 33⅓', cx, cy + 40, r * 0.58);
    ctx.beginPath(); ctx.arc(cx, cy, 8, 0, Math.PI * 2); ctx.fillStyle = '#0c0a09'; ctx.fill();
    ctx.restore();
  }
  function stamp(ctx, x, y, title, en, color, subLabel) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.16);
    let sz = 44;
    ctx.font = `900 ${sz}px ${F.cn}`;
    while (ctx.measureText(title).width > 240 && sz > 22) {
      sz -= 2;
      ctx.font = `900 ${sz}px ${F.cn}`;
    }
    const w = Math.max(ctx.measureText(title).width + 52, 240);
    ctx.strokeStyle = color; ctx.lineWidth = 6; ctx.strokeRect(-w / 2, -62, w, 124);
    ctx.lineWidth = 2; ctx.strokeRect(-w / 2 + 10, -52, w - 20, 104);
    ctx.fillStyle = color; ctx.textAlign = 'center';
    ctx.fillText(title, 0, 8);
    ctx.font = `700 16px ${F.type}`; ctx.fillText(en, 0, 38, w - 30);
    ctx.font = `700 14px ${F.type}`; ctx.fillText(subLabel || '· 终章结局 ·', 0, -32, w - 30);
    ctx.restore();
  }
  function sticker(ctx, x, y, r, top, mid, bottom) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(0.18);
    ctx.beginPath();
    for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2; const rr = i % 2 ? r : r * 0.9; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
    ctx.closePath(); ctx.fillStyle = C.mustard; ctx.fill(); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = C.ink; ctx.textAlign = 'center';
    ctx.font = `700 18px ${F.type}`; ctx.fillText(top, 0, -26);
    ctx.font = `900 46px ${F.en}`; ctx.fillText(mid, 0, 18);
    ctx.font = `700 16px ${F.sans}`; ctx.fillText(bottom, 0, 46);
    ctx.restore();
  }

  function draw(d) {
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const ctx = cv.getContext('2d');
    ctx.textBaseline = 'alphabetic';

    // 纸张底
    ctx.fillStyle = C.paper; ctx.fillRect(0, 0, W, H);
    const g = ctx.createRadialGradient(W / 2, H / 2, 300, W / 2, H / 2, 900);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(110,80,40,.25)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

    // 顶栏
    ctx.fillStyle = C.dark; ctx.fillRect(0, 0, W, 150);
    ctx.textAlign = 'left'; ctx.fillStyle = '#f6eedc';
    ctx.font = `700 70px ${F.en}`; ctx.fillText(d.title, 56, 92);
    ctx.fillStyle = C.mustard; ctx.font = `italic 30px ${F.en}`; ctx.fillText(d.subtitle, 58, 130);
    ctx.textAlign = 'right'; ctx.fillStyle = '#f6eedc'; ctx.globalAlpha = .75;
    ctx.font = `19px ${F.sans}`; ctx.fillText(d.isEn ? 'Rock’s Infamous Feuds · Reunion Therapy' : d.tagline, W - 56, 90, 460);
    ctx.font = `18px ${F.type}`; ctx.fillText(`${d.bandName} · ${d.setting}`, W - 56, 126, 460);
    ctx.globalAlpha = 1;

    // 唱片 + 封套
    vinyl(ctx, 600, 420, 210, d.labelColor, d.archeEn);
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 24; ctx.shadowOffsetX = 10; ctx.shadowOffsetY = 12;
    ctx.fillStyle = d.sleeveColor; ctx.fillRect(56, 200, 420, 420);
    ctx.restore();
    ctx.fillStyle = 'rgba(255,255,255,.06)';
    for (let i = 0; i < 420; i += 14) ctx.fillRect(56, 200 + i, 420, 6);
    ctx.fillStyle = '#f6eedc'; ctx.textAlign = 'left';
    ctx.font = `700 22px ${F.type}`; ctx.fillText(d.lblYouPlayed || 'YOU PLAYED', 86, 250);
    // 角色名自适应：过长时缩小字号，保证不超出封套（封套内宽约 330px）
    let nameSize = 64;
    ctx.font = `700 ${nameSize}px ${F.en}`;
    while (ctx.measureText(d.meName).width > 330 && nameSize > 30) {
      nameSize -= 2;
      ctx.font = `700 ${nameSize}px ${F.en}`;
    }
    ctx.fillText(d.meName, 86, 320);
    ctx.font = `24px ${F.sans}`; ctx.globalAlpha = .85; ctx.fillText(d.lblOpp || `对手 · ${d.oppName}`, 88, 362, 340); ctx.globalAlpha = 1;
    ctx.font = `700 34px ${F.en}`; drawLines(ctx, d.bandName, 86, 540, 360, 40, 2);
    ctx.font = `22px ${F.sans}`; ctx.globalAlpha = .8; ctx.fillText(d.bandCn, 88, 590); ctx.globalAlpha = 1;

    // 结局印章 + 稀有度贴纸
    stamp(ctx, 900, 300, d.endingName, d.endingEn, d.endingColor, d.lblStampSub);
    sticker(ctx, 915, 545, 88, d.lblRarityTop || '理论稀有度', d.rarity, d.lblRarityBot || '的路径');

    // 人格（自适应字号，兼容中英文）
    ctx.textAlign = 'left'; ctx.fillStyle = C.soft;
    ctx.font = `22px ${F.type}`; ctx.fillText(d.lblFeudType || 'YOUR FEUD TYPE · 你的吵架人格', 56, 700);
    ctx.fillStyle = C.ink;
    let archSize = d.isEn ? 92 : 118;
    ctx.font = `900 ${archSize}px ${d.isEn ? F.en : F.cn}`;
    while (ctx.measureText(d.archeName).width > W - 112 && archSize > 52) {
      archSize -= 4;
      ctx.font = `900 ${archSize}px ${d.isEn ? F.en : F.cn}`;
    }
    ctx.fillText(d.archeName, 52, 824);
    ctx.fillStyle = C.red; ctx.font = `700 26px ${F.type}`; ctx.fillText(d.archeEn.split('').join(' '), 58, 874);
    ctx.fillStyle = C.ink; ctx.font = `${d.isEn ? 30 : 36}px ${d.isEn ? F.en : F.cn}`; drawLines(ctx, d.archeLine, 56, 932, W - 112, 38, 1);

    // 三项指标
    const stNames = d.statLabels || ['🔥 爽度', '🤝 情分', '🧠 清醒'];
    const bars = [[stNames[0], d.s, C.mustard], [stNames[1], d.b, C.teal], [stNames[2], d.r, C.orange]];
    bars.forEach(([label, v, col], i) => {
      const y = 990 + i * 52;
      ctx.fillStyle = C.ink; ctx.font = `24px ${F.sans}`; ctx.textAlign = 'left'; ctx.fillText(label, 56, y + 22);
      ctx.fillStyle = 'rgba(42,31,23,.12)'; ctx.fillRect(210, y, 700, 26);
      for (let x = 0; x < 700 * v / 100; x += 16) { ctx.fillStyle = col; ctx.fillRect(210 + x, y, 12, 26); }
      ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.strokeRect(210, y, 700, 26);
      ctx.fillStyle = C.ink; ctx.font = `700 26px ${F.type}`; ctx.textAlign = 'right'; ctx.fillText(String(v), W - 56, y + 23);
    });

    // 曲目单 = 你的选择
    ctx.textAlign = 'left'; ctx.fillStyle = C.soft; ctx.font = `20px ${F.type}`;
    ctx.fillText(d.lblTracklist || 'TRACKLIST · 你的回答', 56, 1170);
    ctx.fillStyle = C.ink; ctx.font = `22px ${F.sans}`;
    const tl = d.picks.map((p, i) => `${['A1', 'A2', 'A3', 'B1', 'B2'][i]} ${p}`).join('  ');
    drawLines(ctx, tl, 56, 1204, W - 280, 30, 2);

    // 灵魂吵架搭子 + 真实可扫二维码（黑胶贴纸风）
    ctx.fillStyle = C.ink; ctx.font = `700 27px ${d.isEn ? F.en : F.cn}`;
    ctx.fillText(d.lblMatch || `灵魂吵架搭子：${d.match}`, 56, 1264);
    ctx.fillStyle = C.soft; ctx.font = `20px ${F.sans}`;
    drawLines(ctx, d.matchWhy, 56, 1300, W - 260, 27, 2);

    // 右下角真实可扫二维码（含留白 quiet zone）
    if (typeof window.qrcode === 'function' && d.qrUrl) {
      try {
        const qr = window.qrcode(0, 'M');
        qr.addData(d.qrUrl);
        qr.make();
        const n = qr.getModuleCount();
        const boxSize = 152;
        const bx = W - 56 - boxSize;
        const by = 1172;
        const pad = 12;
        const cell = (boxSize - pad * 2) / n;

        ctx.save();
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(bx, by, boxSize, boxSize + 24);
        ctx.strokeStyle = C.ink;
        ctx.lineWidth = 2;
        ctx.strokeRect(bx, by, boxSize, boxSize + 24);

        ctx.fillStyle = '#1b1410';
        for (let r = 0; r < n; r++) {
          for (let c = 0; c < n; c++) {
            if (qr.isDark(r, c)) {
              ctx.fillRect(bx + pad + c * cell, by + pad + r * cell, Math.ceil(cell), Math.ceil(cell));
            }
          }
        }
        ctx.fillStyle = C.ink;
        ctx.textAlign = 'center';
        ctx.font = `700 15px ${F.sans}`;
        ctx.fillText(d.lblQr || '扫码测你的吵架人格', bx + boxSize / 2, by + boxSize + 15);
        ctx.restore();
      } catch {}
    }

    // 底栏：史实对照 + 导流入口
    ctx.fillStyle = C.dark; ctx.fillRect(0, 1332, W, 108);
    ctx.textAlign = 'left';
    ctx.fillStyle = C.mustard; ctx.font = `700 17px ${F.type}`; ctx.fillText('📼 REALITY CHECK', 56, 1358);
    ctx.fillStyle = '#f6eedc'; ctx.font = `${d.isEn ? 18 : 20}px ${F.sans}`;
    drawLines(ctx, d.history, 56, 1384, W - 112, 22, 2);
    ctx.fillStyle = C.mustard; ctx.globalAlpha = .85; ctx.font = `700 14px ${F.type}`; ctx.textAlign = 'left';
    ctx.fillText(d.qrDisplay || d.url || 'RIFT & ROLL', 56, 1430);
    ctx.fillStyle = '#f6eedc'; ctx.globalAlpha = .45; ctx.font = `13px ${F.sans}`; ctx.textAlign = 'right';
    ctx.fillText(d.disclaimer, W - 56, 1430); ctx.globalAlpha = 1;

    noise(ctx, 26);
    return cv;
  }
  return { draw, W, H };
})();
