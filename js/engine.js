/* 纯逻辑引擎：浏览器与 Node（模拟测试）共用 */
(function (root) {
  const clamp = (v) => Math.max(0, Math.min(100, v));

  function initState(band, sideKey) {
    const side = band.sides[sideKey];
    return { bandId: band.id, sideKey, s: 50, b: 50, r: 50, g: side.guardStart, step: 0, picks: [] };
  }

  function promptFor(station, state, side) {
    if (typeof station.prompt === 'string') return station.prompt;
    return state.g <= side.softAt ? station.prompt.soft : station.prompt.hard;
  }

  function sceneFor(station, state, side) {
    if (typeof station.scene === 'string') return station.scene;
    return state.b >= 55 ? station.scene.soft : station.scene.hard;
  }

  function apply(state, opt) {
    state.s = clamp(state.s + (opt.d.s || 0));
    state.b = clamp(state.b + (opt.d.b || 0));
    state.r = clamp(state.r + (opt.d.r || 0));
    state.g = clamp(state.g + (opt.d.g || 0));
    state.picks.push(opt.tag);
    state.step += 1;
    return state;
  }

  function archetypeKey(state, cfg) {
    const t = cfg.thresholds;
    return [state.s >= t.s ? 1 : 0, state.b >= t.b ? 1 : 0, state.r >= t.r ? 1 : 0].join('');
  }

  function oppCard(state, cfg) {
    if (state.g <= cfg.oppDecision.reuniteMax) return 'reunite';
    if (state.g <= cfg.oppDecision.apartMax) return 'apart';
    return 'never';
  }

  function ending(mine, theirs) {
    if (mine === 'never' && theirs === 'never') return 'split';
    if (mine === 'never' || theirs === 'never') return 'nitl';
    if (mine === 'reunite' && theirs === 'reunite') return 'reunion';
    if (mine === 'apart' && theirs === 'apart') return 'farewell';
    if (mine === 'reunite') return 'oneway';
    return 'onewayThem';
  }

  /* 异步双人模式：URL 安全编解码 */
  function encodeCoop(obj) {
    const json = JSON.stringify(obj);
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    bytes.forEach((b) => { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function decodeCoop(str) {
    try {
      const pad = str.replace(/-/g, '+').replace(/_/g, '/');
      const bin = atob(pad);
      const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
      return JSON.parse(new TextDecoder().decode(bytes));
    } catch {
      return null;
    }
  }

  /* 枚举所有路径（含沉默），用于理论稀有度与平衡测试 */
  function enumerate(band, sideKey, cfg) {
    const side = band.sides[sideKey];
    const arche = {}, opp = {}, total = { n: 0 };
    function walk(state, i) {
      if (i === side.stations.length) {
        total.n++;
        const k = archetypeKey(state, cfg);
        arche[k] = (arche[k] || 0) + 1;
        const o = oppCard(state, cfg);
        opp[o] = (opp[o] || 0) + 1;
        return;
      }
      const st = side.stations[i];
      const opts = st.options.concat([st.silence]);
      for (const o of opts) {
        const next = Object.assign({}, state, { picks: state.picks.slice() });
        apply(next, o);
        walk(next, i + 1);
      }
    }
    walk(initState(band, sideKey), 0);
    return { total: total.n, arche, opp };
  }

  const api = { clamp, initState, promptFor, sceneFor, apply, archetypeKey, oppCard, ending, encodeCoop, decodeCoop, enumerate };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.RREngine = api;
})(typeof window !== 'undefined' ? window : globalThis);
