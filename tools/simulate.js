// 平衡测试：node tools/simulate.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ctx = { window: {}, globalThis: {} };
vm.createContext(ctx);
for (const f of ['js/data/common.js', 'js/data/gnr.js', 'js/data/beatles.js', 'js/data/oasis.js', 'js/data/stones.js', 'js/data/zeppelin.js', 'js/data/roses.js', 'js/data/blur.js', 'js/data/smiths.js', 'js/data/floyd.js', 'js/data/doors.js', 'js/data/libertines.js', 'js/data/police.js', 'js/data/sg.js', 'js/data/fleetwood.js', 'js/data/metallica.js', 'js/engine.js']) {
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', f), 'utf8'), ctx);
}
const cfg = ctx.window.RR_CONFIG;
const E = ctx.window.RREngine;
const pct = (n, t) => ((n / t) * 100).toFixed(1) + '%';
for (const [id, band] of Object.entries(ctx.window.RR_BANDS)) {
  for (const sideKey of Object.keys(band.sides)) {
    const r = E.enumerate(band, sideKey, cfg);
    console.log(`\n== ${band.name} · 扮演 ${sideKey} · ${r.total} 条路径`);
    for (const k of Object.keys(cfg.archetypes)) {
      console.log(`  ${k} ${cfg.archetypes[k].name.padEnd(6, '　')} ${pct(r.arche[k] || 0, r.total)}`);
    }
    console.log('  对方的牌：', Object.entries(r.opp).map(([k, v]) => `${k} ${pct(v, r.total)}`).join(' | '));
  }
}
