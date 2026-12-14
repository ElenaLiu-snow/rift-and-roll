/* 主流程控制器：支持 中/EN 双语切换 + 标题 -> 唱片箱 -> 选边 -> 4 站对话 -> 终章双盲 -> 结果卡 + 异步双人搭子模式 */
(function () {
  const cfg = window.RR_CONFIG;
  const E = window.RREngine;
  const I = window.RR_I18N;
  const app = document.getElementById('app');

  const STORAGE_KEY = 'rr_collection_v1';
  const VOTES_KEY = 'rr_votes_v1';
  let state = null;
  let coop = null;       // { b: bandId, s: friendSideKey, c: friendCardKey, a: friendArcheName }
  let timerOn = false;
  let timerId = null;
  let rarityCache = {};
  let currentView = { fn: null, args: [] };

  function U() { return I.ui(); }
  function isEn() { return I.getLang() === 'en'; }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  /* 轻量产品埋点（修复 defer 脚本尚未加载完导致的 coop_landing 漏报） */
  function track(event, data) {
    const payload = Object.assign({ lang: I.getLang() }, data || {});
    const send = () => {
      try {
        if (window.umami && typeof window.umami.track === 'function') {
          window.umami.track(event, payload);
          return true;
        }
      } catch {}
      return false;
    };
    if (!send()) {
      window.addEventListener('load', () => { setTimeout(send, 200); }, { once: true });
    }
  }

  /* 顶部悬浮语言切换按钮 */
  function ensureLangButton() {
    let btn = document.getElementById('lang-switch');
    if (!btn) {
      btn = document.createElement('button');
      btn.id = 'lang-switch';
      btn.className = 'lang-switch';
      document.body.appendChild(btn);
      btn.onclick = () => {
        const next = isEn() ? 'zh' : 'en';
        I.setLang(next);
        track('switch_lang', { to: next });
        updateLangButton();
        if (currentView.fn) currentView.fn.apply(null, currentView.args);
      };
    }
    updateLangButton();
  }

  function updateLangButton() {
    const btn = document.getElementById('lang-switch');
    if (btn) btn.textContent = isEn() ? '中文' : 'EN';
  }

  function clearTimer() {
    if (timerId) { clearInterval(timerId); timerId = null; }
  }

  function showToast(msg) {
    let el = document.getElementById('rr-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'rr-toast';
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), 2600);
  }

  function loadJson(key) {
    try { return JSON.parse(localStorage.getItem(key) || '{}'); }
    catch { return {}; }
  }

  function saveEnding(bandId, sideKey, endingKey) {
    const col = loadJson(STORAGE_KEY);
    col[`${bandId}:${sideKey}:${endingKey}`] = true;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(col)); } catch {}
    return Object.keys(col).length;
  }

  function voteSoonBand(bandId, bandName) {
    const votes = loadJson(VOTES_KEY);
    votes[bandId] = (votes[bandId] || 0) + 1;
    try { localStorage.setItem(VOTES_KEY, JSON.stringify(votes)); } catch {}
    showToast(U().voteToast(bandName, votes[bandId]));
    return votes[bandId];
  }

  function getRarity(band, sideKey, archeKey) {
    const ck = `${band.id}:${sideKey}`;
    if (!rarityCache[ck]) rarityCache[ck] = E.enumerate(band, sideKey, cfg);
    const res = rarityCache[ck];
    const cnt = res.arche[archeKey] || 0;
    return ((cnt / res.total) * 100).toFixed(1) + '%';
  }

  function finalCardsFor(band) {
    return band.finalCards || U().finalCards;
  }

  function typeText(el, text, speed, done) {
    el.classList.add('caret');
    const step = isEn() ? 3 : 2;
    let i = 0;
    const id = setInterval(() => {
      i += step;
      el.textContent = text.slice(0, i);
      if (i >= text.length) {
        clearInterval(id);
        el.classList.remove('caret');
        if (done) done();
      }
    }, speed || 18);
  }

  function render(html) {
    clearTimer();
    ensureLangButton();
    app.innerHTML = `<div class="screen">${html}</div>`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ==================== 0. 解析双人邀请链接 ==================== */
  function parseCoopFromUrl() {
    const q = new URLSearchParams(location.search).get('coop');
    if (!q) return null;
    const data = E.decodeCoop(q);
    if (!data || !data.b || !data.s || !data.c) return null;
    const band = I.getBand(data.b);
    if (!band || !band.sides[data.s]) return null;
    return data;
  }

  /* ==================== 1. 标题页 ==================== */
  function showTitle() {
    currentView = { fn: showTitle, args: [] };
    coop = null;
    const u = U();
    render(`
      <div class="title-wrap">
        <div class="vinyl">
          <div class="label"><span>RIFT<br>&amp; ROLL</span></div>
        </div>
        <h1 class="logo">RIFT <span class="amp">&amp;</span> ROLL</h1>
        <div class="sub">${esc(u.subtitle)}</div>
        <p class="tagline">${esc(u.tagline)}</p>

        <div class="how">
          <div>${u.how1}</div>
          <div>${u.how2}</div>
          <div>${u.how3}</div>
          <div>${u.how4}</div>
        </div>

        <button class="btn" id="start-btn">${esc(u.startBtn)}</button>
        <br />
        <label class="toggle">
          <input type="checkbox" id="timer-toggle" ${timerOn ? 'checked' : ''} />
          ${esc(u.timerToggle)}
        </label>

        <p class="disclaimer">${esc(u.disclaimer)}</p>
      </div>
    `);
    document.getElementById('timer-toggle').onchange = (e) => { timerOn = e.target.checked; };
    document.getElementById('start-btn').onclick = () => {
      track('start_game');
      showCrate();
    };
  }

  /* ==================== 1b. 双人搭子接力邀请页 ==================== */
  function showCoopInvite(data) {
    currentView = { fn: showCoopInvite, args: [data] };
    coop = data;
    const u = U();
    const band = I.getBand(data.b);
    const friendSide = band.sides[data.s];
    const mySideKey = friendSide.opp;
    const friendChar = band.characters[friendSide.me];
    const myChar = band.characters[mySideKey];

    render(`
      <div class="title-wrap">
        <div class="kicker">${esc(u.coopKicker)}</div>
        <h1 class="logo" style="font-size:42px;margin-top:14px;">RIFT <span class="amp">&amp;</span> ROLL</h1>
        <div class="paper coop-banner">
          <div class="kicker" style="color:var(--red);">${esc(u.coopBannerTitle)}</div>
          <p class="premise" style="margin-top:8px;">${u.coopBannerP1(esc(band.name), esc(friendChar.name), data.a ? esc(data.a) : '')}</p>
          <p class="premise">${u.coopBannerP2(esc(myChar.name))}</p>
        </div>
        <div class="coop-avatar" style="margin:18px 0;">
          ${window.RRAvatars[myChar.avatar]()}
          <div style="font-family:var(--serif-en);font-size:22px;font-weight:700;margin-top:6px;">${esc(myChar.name)}</div>
          <div class="small">${esc(band.sides[mySideKey].blurb)}</div>
        </div>
        <button class="btn block" id="accept-coop">${esc(u.acceptCoop(myChar.name))}</button>
        <button class="btn ghost block" id="skip-coop" style="margin-top:10px;">${esc(u.skipCoop)}</button>
      </div>
    `);

    document.getElementById('accept-coop').onclick = () => {
      track('start_side', { band: band.id, side: mySideKey, coop: true });
      state = E.initState(band, mySideKey);
      showStation();
    };
    document.getElementById('skip-coop').onclick = () => {
      history.replaceState(null, '', location.pathname);
      showTitle();
    };
  }

  /* ==================== 2. 唱片箱 ==================== */
  function showCrate() {
    currentView = { fn: showCrate, args: [] };
    coop = null;
    const u = U();
    const votes = loadJson(VOTES_KEY);
    const liveCount = cfg.roster.filter((b) => b.status === 'live').length;
    const soonCount = cfg.roster.length - liveCount;
    const sleeves = cfg.roster.map((b) => {
      const live = b.status === 'live';
      const v = votes[b.id] || 0;
      const badge = live ? 'PLAY' : u.voteBadge(v);
      return `
        <button class="sleeve ${live ? 'live' : 'soon'}" data-id="${b.id}" data-name="${esc(b.name)}" style="background:${b.color}">
          <span class="sticker">${badge}</span>
          <span class="bn">${esc(b.name)}</span>
          <span class="bp">${esc(b.pair)}</span>
        </button>
      `;
    }).join('');

    render(`
      <div class="kicker">RECORD CRATE · ${liveCount} / ${cfg.roster.length} LIVE</div>
      <h2 class="crate-head">${esc(u.crateTitle)}</h2>
      <p class="small">${esc(u.crateSub(liveCount, soonCount))}</p>
      <div class="crate">${sleeves}</div>
      <div style="margin-top:22px;display:flex;justify-content:space-between;align-items:center;">
        <button class="btn ghost" id="back-title" style="padding:10px 14px;font-size:13px;">${esc(u.back)}</button>
        <span class="small">${esc(u.unlocked(Object.keys(loadJson(STORAGE_KEY)).length))}</span>
      </div>
    `);

    document.getElementById('back-title').onclick = showTitle;
    app.querySelectorAll('.sleeve.live').forEach((btn) => {
      btn.onclick = () => {
        track('select_band', { band: btn.dataset.id });
        showSideSelect(btn.dataset.id);
      };
    });
    app.querySelectorAll('.sleeve.soon').forEach((btn) => {
      btn.onclick = () => {
        track('vote_soon', { band: btn.dataset.id });
        const n = voteSoonBand(btn.dataset.id, btn.dataset.name);
        btn.querySelector('.sticker').textContent = u.voteBadge(n);
      };
    });
  }

  /* ==================== 3. 选边 ==================== */
  function showSideSelect(bandId) {
    currentView = { fn: showSideSelect, args: [bandId] };
    coop = null;
    const u = U();
    const band = I.getBand(bandId);
    const tl = band.timeline.map(([yr, txt]) => `<li><b>${esc(yr)}</b><span>${esc(txt)}</span></li>`).join('');
    const sideCards = Object.keys(band.sides).map((sk) => {
      const s = band.sides[sk];
      const ch = band.characters[s.me];
      const stars = '★'.repeat(s.difficulty) + '☆'.repeat(5 - s.difficulty);
      return `
        <button class="side-card" data-side="${sk}">
          <div class="sk">SIDE ${sk.toUpperCase()}</div>
          ${window.RRAvatars[ch.avatar](true)}
          <div class="nm">${esc(ch.name)}</div>
          <div class="small">${esc(ch.role)}</div>
          <div class="bl">${esc(s.blurb)}</div>
          <div class="df">${esc(u.difficulty)} ${stars}</div>
        </button>
      `;
    }).join('');

    render(`
      <button class="btn ghost" id="back-crate" style="padding:8px 12px;font-size:12px;">${esc(u.changeRecord)}</button>
      <div class="paper band-hero">
        <div class="kicker">${esc(band.setting)} · ${esc(band.hook)}</div>
        <h2>${esc(band.name)}</h2>
        ${band.cn ? `<div class="cn">${esc(band.cn)}</div>` : ''}
        <ul class="timeline">${tl}</ul>
        <p class="premise">${esc(band.premise)}</p>
      </div>
      <div class="kicker" style="margin-top:20px;">${esc(u.chooseSide)}</div>
      <div class="sides">${sideCards}</div>
    `);

    document.getElementById('back-crate').onclick = showCrate;
    app.querySelectorAll('.side-card').forEach((card) => {
      card.onclick = () => {
        track('start_side', { band: band.id, side: card.dataset.side, coop: false });
        state = E.initState(band, card.dataset.side);
        showStation();
      };
    });
  }

  /* ==================== 4. 站内对话 ==================== */
  function getMoodText(side, g) {
    for (const m of side.moods) if (g <= m.max) return m.text;
    return side.moods[side.moods.length - 1].text;
  }

  function showStation() {
    currentView = { fn: showStation, args: [] };
    const u = U();
    const band = I.getBand(state.bandId);
    const side = band.sides[state.sideKey];
    const st = side.stations[state.step];
    const opp = band.characters[side.opp];
    const soft = state.g <= side.softAt;
    const isCore = /核心|真心|私聊|CORE|DEEP|LATE|TALK/i.test(st.depth);

    const tracksHtml = side.stations.map((s, idx) => {
      const cls = idx < state.step ? 'done' : idx === state.step ? 'now' : '';
      return `<span class="t ${cls}">${s.id}</span>`;
    }).join('') + '<span class="t">B2</span>';

    const metersHtml = u.stats.map((m) => `
      <div class="meter" data-k="${m.key}">
        <div class="ml"><span>${m.icon} ${m.name}</span><span class="mv">${state[m.key]}</span></div>
        <div class="bar"><div class="fill" style="width:${state[m.key]}%"></div></div>
      </div>
    `).join('');

    const optsHtml = st.options.map((o, idx) => `
      <button class="opt" data-idx="${idx}">
        <span class="ot">${esc(o.tag)}</span>
        <div>${esc(o.text)}</div>
      </button>
    `).join('');

    const sceneText = E.sceneFor(st, state, side);

    render(`
      <div class="hud">
        <div class="tracks">
          <span class="side-l">TRACK</span>
          ${tracksHtml}
          ${coop ? `<span class="t now" style="margin-left:auto;">${esc(u.coopTag)}</span>` : ''}
        </div>
        <div class="meters">${metersHtml}</div>
        <div class="mood">${esc(u.oppStatus)}${esc(getMoodText(side, state.g))}</div>
      </div>

      <div class="paper scene">
        <div class="tl">
          <h3>${esc(st.title)}</h3>
          <span class="depth ${isCore ? 'core' : ''}">${esc(st.depth)}</span>
        </div>
        <p class="sc">${esc(sceneText)}</p>
        <button class="fact-btn" id="fact-toggle">${esc(u.factBtn)}</button>
        <div class="fact" id="fact-box">${esc(st.fact)}</div>
      </div>

      <div class="dialog" id="dialog">
        <div class="line">
          <div class="av">${window.RRAvatars[opp.avatar](soft)}</div>
          <div class="bubble">
            <span class="who">${esc(opp.name)}</span>
            <span id="opp-prompt"></span>
          </div>
        </div>
      </div>

      <div id="choices-area" style="display:none;">
        <div class="options" id="options">${optsHtml}</div>
        ${timerOn ? `
          <div class="timer"><div class="tf" id="tf"></div></div>
          <div class="timer-l"><span>${esc(u.thinkTime)}</span><span id="t-sec">${st.timer}s</span></div>
        ` : ''}
      </div>
      <div id="after-area"></div>
    `);

    document.getElementById('fact-toggle').onclick = () => {
      document.getElementById('fact-box').classList.toggle('open');
    };

    const promptText = E.promptFor(st, state, side);
    typeText(document.getElementById('opp-prompt'), promptText, 18, () => {
      const ca = document.getElementById('choices-area');
      if (!ca) return;
      ca.style.display = 'block';
      if (timerOn) startTimer(st.timer, () => pickOption(st.silence, -1));
    });

    app.querySelectorAll('.opt').forEach((btn) => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.idx);
        pickOption(st.options[idx], idx);
      };
    });
  }

  function startTimer(sec, onTimeout) {
    const tf = document.getElementById('tf');
    const ts = document.getElementById('t-sec');
    const total = sec * 1000;
    const start = Date.now();
    timerId = setInterval(() => {
      const left = Math.max(0, total - (Date.now() - start));
      const ratio = left / total;
      if (tf) tf.style.transform = `scaleX(${ratio})`;
      if (ts) ts.textContent = Math.ceil(left / 1000) + 's';
      if (left <= 0) {
        clearTimer();
        onTimeout();
      }
    }, 100);
  }

  function showDeltaChips(d) {
    U().stats.forEach((m) => {
      const val = d[m.key] || 0;
      const meter = app.querySelector(`.meter[data-k="${m.key}"]`);
      if (!meter) return;
      meter.querySelector('.mv').textContent = state[m.key];
      meter.querySelector('.fill').style.width = state[m.key] + '%';
      if (val !== 0) {
        const chip = document.createElement('span');
        chip.className = `chip ${val > 0 ? 'up' : 'down'}`;
        chip.textContent = (val > 0 ? '+' : '') + val;
        meter.appendChild(chip);
      }
    });
  }

  function pickOption(opt, idx) {
    clearTimer();
    const optsBox = document.getElementById('options');
    if (!optsBox || optsBox.classList.contains('locked')) return;
    optsBox.classList.add('locked');

    optsBox.querySelectorAll('.opt').forEach((b, i) => {
      b.classList.add(i === idx ? 'chosen' : 'faded');
    });
    const tBox = document.querySelector('.timer');
    const tLbl = document.querySelector('.timer-l');
    if (tBox) tBox.style.display = 'none';
    if (tLbl) tLbl.style.display = 'none';

    const u = U();
    const band = I.getBand(state.bandId);
    const side = band.sides[state.sideKey];
    const me = band.characters[side.me];
    const opp = band.characters[side.opp];

    E.apply(state, opt);
    showDeltaChips(opt.d);

    const dialog = document.getElementById('dialog');
    dialog.insertAdjacentHTML('beforeend', `
      <div class="line me">
        <div class="av">${window.RRAvatars[me.avatar](true)}</div>
        <div class="bubble">
          <span class="who">${esc(me.name)}</span>
          <span>${esc(opt.text)}</span>
        </div>
      </div>
    `);

    setTimeout(() => {
      const soft = state.g <= side.softAt;
      const oppLine = document.createElement('div');
      oppLine.className = 'line';
      oppLine.innerHTML = `
        <div class="av">${window.RRAvatars[opp.avatar](soft)}</div>
        <div class="bubble"><span class="who">${esc(opp.name)}</span><span class="rep"></span></div>
      `;
      dialog.appendChild(oppLine);

      typeText(oppLine.querySelector('.rep'), opt.reply, 20, () => {
        const isLast = state.step >= side.stations.length;
        const after = document.getElementById('after-area');
        after.innerHTML = `
          <button class="btn block next" id="next-btn">${esc(isLast ? u.toFinal : u.nextStation)}</button>
        `;
        document.getElementById('next-btn').onclick = () => {
          if (isLast) showFinalChoice();
          else showStation();
        };
      });
    }, 300);
  }

  /* ==================== 5. 终章双盲 ==================== */
  function showFinalChoice() {
    currentView = { fn: showFinalChoice, args: [] };
    const u = U();
    const band = I.getBand(state.bandId);
    const fcards = finalCardsFor(band);

    const cardsHtml = fcards.map((c, i) => `
      <button class="fcard" data-key="${c.key}">
        <div class="fi">${['🎸', '🕊️', '🚪'][i]}</div>
        <div class="fn">${esc(c.name)}</div>
        <div class="fe">${esc(c.en)}</div>
      </button>
    `).join('');

    render(`
      <div class="final-head">
        <div class="kicker">TRACK B2 · FINAL DECISION</div>
        <h2>${esc(u.finalTitle)}</h2>
        <p class="small">${esc(coop ? u.finalSubCoop : u.finalSubSolo)}</p>
      </div>
      <div class="cards" id="fcards">${cardsHtml}</div>
      <div id="reveal-area"></div>
    `);

    app.querySelectorAll('.fcard').forEach((btn) => {
      btn.onclick = () => revealFinal(btn.dataset.key);
    });
  }

  function revealFinal(myKey) {
    const box = document.getElementById('fcards');
    if (box.dataset.locked) return;
    box.dataset.locked = '1';
    box.querySelectorAll('.fcard').forEach((c) => {
      c.classList.add(c.dataset.key === myKey ? 'pick' : 'dim');
    });

    const u = U();
    const band = I.getBand(state.bandId);
    const side = band.sides[state.sideKey];
    const me = band.characters[side.me];
    const opp = band.characters[side.opp];
    const fcards = finalCardsFor(band);

    const theirKey = coop ? coop.c : E.oppCard(state, cfg);
    const myCard = fcards.find((c) => c.key === myKey);
    const theirCard = fcards.find((c) => c.key === theirKey);
    const endKey = E.ending(myKey, theirKey);
    const endObj = u.endings[endKey];

    const rev = document.getElementById('reveal-area');
    rev.innerHTML = `<p class="writing">${esc(coop ? u.writingCoop(opp.name) : u.writingSolo(opp.name))}</p>`;

    setTimeout(() => {
      rev.innerHTML = `
        <div class="reveal">
          <div class="slot">
            <div class="who">${esc(u.youLabel(me.name))}</div>
            <div class="flip on">
              <div class="face back">RIFT &amp; ROLL</div>
              <div class="face front"><div class="fn">${esc(myCard.name)}</div><div class="small">${esc(myCard.en)}</div></div>
            </div>
          </div>
          <div class="vs">×</div>
          <div class="slot">
            <div class="who">${esc(coop ? u.friendLabel(opp.name) : opp.name)}</div>
            <div class="flip" id="opp-flip">
              <div class="face back">SEALED</div>
              <div class="face front"><div class="fn">${esc(theirCard.name)}</div><div class="small">${esc(theirCard.en)}</div></div>
            </div>
          </div>
        </div>
        <div id="ending-area"></div>
      `;

      setTimeout(() => {
        document.getElementById('opp-flip').classList.add('on');
        setTimeout(() => {
          let histText = band.history[endKey] || '';
          if (endKey === 'oneway') histText = side.oneWay;
          if (endKey === 'onewayThem') histText = side.oneWayThem;
          if (coop) {
            histText = u.coopSummary(me.name, myCard.name, opp.name, theirCard.name) + histText;
          }

          document.getElementById('ending-area').innerHTML = `
            <div class="paper ending-box">
              <div class="en">${esc(endObj.en)}</div>
              <h3 style="color:${endObj.color}">${esc(endObj.name)}</h3>
              <p>${esc(histText)}</p>
            </div>
            <button class="btn block next" id="to-card">${esc(u.toCard)}</button>
          `;
          document.getElementById('to-card').onclick = () => showResult(myKey, theirKey, endKey, histText);
        }, 650);
      }, 420);
    }, 950);
  }

  /* ==================== 6. 结果卡 ==================== */
  function showResult(myKey, theirKey, endKey, histText) {
    currentView = { fn: showResult, args: [myKey, theirKey, endKey, histText] };
    const u = U();
    const band = I.getBand(state.bandId);
    const side = band.sides[state.sideKey];
    const me = band.characters[side.me];
    const opp = band.characters[side.opp];
    const ak = E.archetypeKey(state, cfg);
    const arche = I.getArchetypes()[ak];
    const endObj = u.endings[endKey];
    const totalUnlocked = saveEnding(band.id, state.sideKey, endKey);
    track('complete_game', { band: band.id, side: state.sideKey, ending: endKey, archetype: arche.name, coop: !!coop });

    const isLocal = ['localhost', '127.0.0.1', ''].includes(location.hostname);
    const baseUrl = isLocal && cfg.publicUrl ? cfg.publicUrl : `${location.origin}${location.pathname}`;
    const qrUrl = isEn() ? `${baseUrl}?lang=en` : baseUrl;

    const cardData = {
      isEn: isEn(),
      title: cfg.title,
      subtitle: u.subtitle,
      tagline: u.tagline,
      disclaimer: u.disclaimer,
      url: cfg.url,
      qrUrl,
      qrDisplay: baseUrl.replace(/^https?:\/\//, ''),
      bandId: band.id,
      bandName: band.name,
      bandCn: band.cn || '',
      setting: band.setting,
      sleeveColor: band.sleeveColor,
      labelColor: band.labelColor,
      meName: me.name,
      oppName: coop ? u.cardOppCoop(opp.name) : opp.name,
      lblYouPlayed: u.cardYouPlayed,
      lblOpp: u.cardOpp(coop ? u.cardOppCoop(opp.name) : opp.name),
      lblStampSub: u.cardStampSub,
      lblRarityTop: u.cardRarityTop,
      lblRarityBot: u.cardRarityBot,
      lblFeudType: u.cardFeudType,
      lblTracklist: u.cardTracklist,
      lblMatch: u.cardMatch(arche.match),
      lblQr: u.cardQrLabel,
      statLabels: u.stats.map((m) => `${m.icon} ${m.name}`),
      endingName: endObj.name,
      endingEn: endObj.en,
      endingColor: endObj.color,
      rarity: getRarity(band, state.sideKey, ak),
      archeName: arche.name,
      archeEn: arche.en,
      archeLine: arche.line,
      s: state.s,
      b: state.b,
      r: state.r,
      picks: state.picks,
      match: arche.match,
      matchWhy: arche.matchWhy,
      history: histText
    };

    const canvas = window.RRCard.draw(cardData);
    const dataUrl = canvas.toDataURL('image/png');

    const coopToken = E.encodeCoop({ b: band.id, s: state.sideKey, c: myKey, a: arche.name });
    const coopUrl = `${location.origin}${location.pathname}?${isEn() ? 'lang=en&' : ''}coop=${coopToken}`;

    render(`
      <div class="kicker center">${esc(coop ? u.resultKickerCoop : u.resultKickerSolo)}</div>
      <img class="result-img" src="${dataUrl}" alt="${esc(arche.name)}" />
      <div class="save-tip">${esc(u.saveTip)}</div>
      <button class="btn block coop-btn" id="share-coop">${esc(u.shareCoopBtn(opp.name))}</button>
      <div class="actions">
        <a class="btn" id="save-card" download="rift-and-roll-${band.id}-${state.sideKey}.png" href="${dataUrl}">${esc(u.saveBtn)}</a>
        <button class="btn ghost" id="replay-side">${esc(u.replaySide)}</button>
      </div>
      <button class="btn ghost block" id="back-to-crate" style="margin-top:10px;">${esc(u.backCrate)}</button>
      <div class="collection">${esc(u.collection(totalUnlocked, cfg.roster.filter((b) => b.status === 'live').length))}</div>
      <div class="paper ask-friend">${esc(u.askFriend)}</div>
    `);

    document.getElementById('save-card').onclick = () => {
      track('save_card', { band: band.id, side: state.sideKey });
    };
    document.getElementById('share-coop').onclick = async () => {
      track('share_coop', { band: band.id, side: state.sideKey });
      try {
        await navigator.clipboard.writeText(coopUrl);
        showToast(u.copiedToast(opp.name));
      } catch {
        prompt(u.copyPrompt, coopUrl);
      }
    };
    document.getElementById('replay-side').onclick = () => showSideSelect(band.id);
    document.getElementById('back-to-crate').onclick = showCrate;
  }

  const incoming = parseCoopFromUrl();
  if (incoming) {
    track('coop_landing', { band: incoming.b, from_side: incoming.s });
    showCoopInvite(incoming);
  } else {
    showTitle();
  }
})();
