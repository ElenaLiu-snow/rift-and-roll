/* 主流程控制器：标题 -> 唱片箱 -> 选边 -> 4 站对话 -> 终章双盲 -> 结果卡 + 异步双人搭子模式 */
(function () {
  const cfg = window.RR_CONFIG;
  const E = window.RREngine;
  const app = document.getElementById('app');

  const STORAGE_KEY = 'rr_collection_v1';
  const VOTES_KEY = 'rr_votes_v1';
  let state = null;
  let coop = null;       // { b: bandId, s: friendSideKey, c: friendCardKey, a: friendArcheName }
  let timerOn = false;   // 默认关闭限时，方便安心看梗和史实
  let timerId = null;
  let rarityCache = {};

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  /* 轻量产品埋点（接入 Umami 后自动上报，未配置时静默跳过） */
  function track(event, data) {
    try {
      if (window.umami && typeof window.umami.track === 'function') {
        if (data) window.umami.track(event, data);
        else window.umami.track(event);
      }
    } catch {}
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
    showToast(`📮 已催更 ${bandName}（你已投 ${votes[bandId]} 票）`);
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
    return band.finalCards || cfg.finalCards;
  }

  function typeText(el, text, speed, done) {
    el.classList.add('caret');
    let i = 0;
    const id = setInterval(() => {
      i += 2;
      el.textContent = text.slice(0, i);
      if (i >= text.length) {
        clearInterval(id);
        el.classList.remove('caret');
        if (done) done();
      }
    }, speed || 22);
  }

  function render(html) {
    clearTimer();
    app.innerHTML = `<div class="screen">${html}</div>`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ==================== 0. 解析双人邀请链接 ==================== */
  function parseCoopFromUrl() {
    const q = new URLSearchParams(location.search).get('coop');
    if (!q) return null;
    const data = E.decodeCoop(q);
    if (!data || !data.b || !data.s || !data.c) return null;
    const band = window.RR_BANDS[data.b];
    if (!band || !band.sides[data.s]) return null;
    return data;
  }

  /* ==================== 1. 标题页 ==================== */
  function showTitle() {
    coop = null;
    render(`
      <div class="title-wrap">
        <div class="vinyl">
          <div class="label"><span>RIFT<br>&amp; ROLL</span></div>
        </div>
        <h1 class="logo">RIFT <span class="amp">&amp;</span> ROLL</h1>
        <div class="sub">${esc(cfg.subtitle)}</div>
        <p class="tagline">${esc(cfg.tagline)}</p>

        <div class="how">
          <div>① 挑一张唱片，选定你想扮演的那一方</div>
          <div>② 经历 <b>4 站对话</b>，从破冰互损到直面当年旧账</div>
          <div>③ 终章<b>双盲亮牌</b>：你说了算，但和好不全由你决定</div>
          <div>④ 领一张可保存的<b>吵架人格 × 史实对照卡</b>，还能甩给搭子接力</div>
        </div>

        <button class="btn" id="start-btn">▶ 放上唱片 / START</button>
        <br />
        <label class="toggle">
          <input type="checkbox" id="timer-toggle" ${timerOn ? 'checked' : ''} />
          开启限时模式（超时将自动选择沉默）
        </label>

        <p class="disclaimer">${esc(cfg.disclaimer)}</p>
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
    coop = data;
    const band = window.RR_BANDS[data.b];
    const friendSide = band.sides[data.s];
    const mySideKey = friendSide.opp;
    const friendChar = band.characters[friendSide.me];
    const myChar = band.characters[mySideKey];

    render(`
      <div class="title-wrap">
        <div class="kicker">2P CO-OP · 双人双盲对账</div>
        <h1 class="logo" style="font-size:42px;margin-top:14px;">RIFT <span class="amp">&amp;</span> ROLL</h1>
        <div class="paper coop-banner">
          <div class="kicker" style="color:var(--red);">来自吵架搭子的战书</div>
          <p class="premise" style="margin-top:8px;">
            你的搭子刚刚演完了 <b>${esc(band.name)}</b> 的 <b>${esc(friendChar.name)}</b>${data.a ? `（测出「${esc(data.a)}」）` : ''}，并且已经封好了终章底牌。
          </p>
          <p class="premise">
            现在轮到你扮演 <b>${esc(myChar.name)}</b>——终章亮牌时，系统将直接揭晓<b>你们俩的真实抉择</b>！
          </p>
        </div>
        <div class="coop-avatar" style="margin:18px 0;">
          ${window.RRAvatars[myChar.avatar]()}
          <div style="font-family:var(--serif-en);font-size:22px;font-weight:700;margin-top:6px;">${esc(myChar.name)}</div>
          <div class="small">${esc(band.sides[mySideKey].blurb)}</div>
        </div>
        <button class="btn block" id="accept-coop">▶ 接招！扮演 ${esc(myChar.name)}</button>
        <button class="btn ghost block" id="skip-coop" style="margin-top:10px;">先自己随便逛逛</button>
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
    coop = null;
    const votes = loadJson(VOTES_KEY);
    const liveCount = cfg.roster.filter((b) => b.status === 'live').length;
    const soonCount = cfg.roster.length - liveCount;
    const sleeves = cfg.roster.map((b) => {
      const live = b.status === 'live';
      const v = votes[b.id] || 0;
      const badge = live ? 'PLAY' : (v > 0 ? `催更 ${v}` : '催更');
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
      <h2 class="crate-head">选一张你想调解的唱片</h2>
      <p class="small">已上架 ${liveCount} 支乐队完整双视角，点击灰色唱片可投票催更其余 ${soonCount} 支。</p>
      <div class="crate">${sleeves}</div>
      <div style="margin-top:22px;display:flex;justify-content:space-between;align-items:center;">
        <button class="btn ghost" id="back-title" style="padding:10px 14px;font-size:13px;">← 返回</button>
        <span class="small">已解锁结局：${Object.keys(loadJson(STORAGE_KEY)).length}</span>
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
        btn.querySelector('.sticker').textContent = `催更 ${n}`;
      };
    });
  }

  /* ==================== 3. 选边 ==================== */
  function showSideSelect(bandId) {
    coop = null;
    const band = window.RR_BANDS[bandId];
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
          <div class="df">劝和难度 ${stars}</div>
        </button>
      `;
    }).join('');

    render(`
      <button class="btn ghost" id="back-crate" style="padding:8px 12px;font-size:12px;">← 换一张唱片</button>
      <div class="paper band-hero">
        <div class="kicker">${esc(band.setting)} · ${esc(band.hook)}</div>
        <h2>${esc(band.name)}</h2>
        <div class="cn">${esc(band.cn)}</div>
        <ul class="timeline">${tl}</ul>
        <p class="premise">${esc(band.premise)}</p>
      </div>
      <div class="kicker" style="margin-top:20px;">CHOOSE YOUR SIDE · 你想扮演谁？</div>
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
    const band = window.RR_BANDS[state.bandId];
    const side = band.sides[state.sideKey];
    const st = side.stations[state.step];
    const opp = band.characters[side.opp];
    const soft = state.g <= side.softAt;
    const isCore = st.depth.includes('核心') || st.depth.includes('真心') || st.depth.includes('私聊');

    const tracksHtml = side.stations.map((s, idx) => {
      const cls = idx < state.step ? 'done' : idx === state.step ? 'now' : '';
      return `<span class="t ${cls}">${s.id}</span>`;
    }).join('') + '<span class="t">B2</span>';

    const metersHtml = cfg.stats.map((m) => `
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
          ${coop ? '<span class="t now" style="margin-left:auto;">2P 对账中</span>' : ''}
        </div>
        <div class="meters">${metersHtml}</div>
        <div class="mood">对手状态：${esc(getMoodText(side, state.g))}</div>
      </div>

      <div class="paper scene">
        <div class="tl">
          <h3>${esc(st.title)}</h3>
          <span class="depth ${isCore ? 'core' : ''}">${esc(st.depth)}</span>
        </div>
        <p class="sc">${esc(sceneText)}</p>
        <button class="fact-btn" id="fact-toggle">📼 查看史实背景</button>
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
          <div class="timer-l"><span>⏳ 思考时间</span><span id="t-sec">${st.timer}s</span></div>
        ` : ''}
      </div>
      <div id="after-area"></div>
    `);

    document.getElementById('fact-toggle').onclick = () => {
      document.getElementById('fact-box').classList.toggle('open');
    };

    const promptText = E.promptFor(st, state, side);
    typeText(document.getElementById('opp-prompt'), promptText, 20, () => {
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
    cfg.stats.forEach((m) => {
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

    const band = window.RR_BANDS[state.bandId];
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

      typeText(oppLine.querySelector('.rep'), opt.reply, 22, () => {
        const isLast = state.step >= side.stations.length;
        const after = document.getElementById('after-area');
        after.innerHTML = `
          <button class="btn block next" id="next-btn">${isLast ? '进入终章 · 双盲抉择 →' : '下一站 →'}</button>
        `;
        document.getElementById('next-btn').onclick = () => {
          if (isLast) showFinalChoice();
          else showStation();
        };
      });
    }, 320);
  }

  /* ==================== 5. 终章双盲 ==================== */
  function showFinalChoice() {
    const band = window.RR_BANDS[state.bandId];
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
        <h2>后会有期抉择</h2>
        <p class="small">${coop ? '你的搭子已经封好了底牌。现在，写下你的最终决定。' : '录制结束。你们各自走进不同的房间，写下最终决定。'}</p>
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

    const band = window.RR_BANDS[state.bandId];
    const side = band.sides[state.sideKey];
    const me = band.characters[side.me];
    const opp = band.characters[side.opp];
    const fcards = finalCardsFor(band);

    const theirKey = coop ? coop.c : E.oppCard(state, cfg);
    const myCard = fcards.find((c) => c.key === myKey);
    const theirCard = fcards.find((c) => c.key === theirKey);
    const endKey = E.ending(myKey, theirKey);
    const endObj = cfg.endings[endKey];

    const rev = document.getElementById('reveal-area');
    rev.innerHTML = `<p class="writing">${coop ? `正在拆开你搭子（${esc(opp.name)}）的信封` : `${esc(opp.name)} 正在写下他的决定`}</p>`;

    setTimeout(() => {
      rev.innerHTML = `
        <div class="reveal">
          <div class="slot">
            <div class="who">你（${esc(me.name)}）</div>
            <div class="flip on">
              <div class="face back">RIFT &amp; ROLL</div>
              <div class="face front"><div class="fn">${esc(myCard.name)}</div><div class="small">${esc(myCard.en)}</div></div>
            </div>
          </div>
          <div class="vs">×</div>
          <div class="slot">
            <div class="who">${coop ? `你的搭子（${esc(opp.name)}）` : esc(opp.name)}</div>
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
            histText = `【双人对账】你演 ${me.name} 选了「${myCard.name}」，你的搭子演 ${opp.name} 选了「${theirCard.name}」。${histText}`;
          }

          document.getElementById('ending-area').innerHTML = `
            <div class="paper ending-box">
              <div class="en">${esc(endObj.en)}</div>
              <h3 style="color:${endObj.color}">${esc(endObj.name)}</h3>
              <p>${esc(histText)}</p>
            </div>
            <button class="btn block next" id="to-card">生成我的吵架人格卡 →</button>
          `;
          document.getElementById('to-card').onclick = () => showResult(myKey, theirKey, endKey, histText);
        }, 650);
      }, 420);
    }, 950);
  }

  /* ==================== 6. 结果卡 ==================== */
  function showResult(myKey, theirKey, endKey, histText) {
    const band = window.RR_BANDS[state.bandId];
    const side = band.sides[state.sideKey];
    const me = band.characters[side.me];
    const opp = band.characters[side.opp];
    const ak = E.archetypeKey(state, cfg);
    const arche = cfg.archetypes[ak];
    const endObj = cfg.endings[endKey];
    const totalUnlocked = saveEnding(band.id, state.sideKey, endKey);
    track('complete_game', { band: band.id, side: state.sideKey, ending: endKey, archetype: arche.name, coop: !!coop });

    const isLocal = ['localhost', '127.0.0.1', ''].includes(location.hostname);
    const liveBaseUrl = isLocal && cfg.publicUrl ? cfg.publicUrl : `${location.origin}${location.pathname}`;

    const cardData = {
      title: cfg.title,
      subtitle: cfg.subtitle,
      tagline: cfg.tagline,
      disclaimer: cfg.disclaimer,
      url: cfg.url,
      qrUrl: liveBaseUrl,
      qrDisplay: liveBaseUrl.replace(/^https?:\/\//, ''),
      bandId: band.id,
      bandName: band.name,
      bandCn: band.cn,
      setting: band.setting,
      sleeveColor: band.sleeveColor,
      labelColor: band.labelColor,
      meName: me.name,
      oppName: coop ? `${opp.name}（搭子）` : opp.name,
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
    const coopUrl = `${location.origin}${location.pathname}?coop=${coopToken}`;

    render(`
      <div class="kicker center">${coop ? '2P CO-OP · 双人对账结果卡' : 'SIDE B · YOUR RECORD'}</div>
      <img class="result-img" src="${dataUrl}" alt="${esc(arche.name)} 结果卡" />
      <div class="save-tip">长按上方图片保存，或点击下方按钮下载</div>
      <button class="btn block coop-btn" id="share-coop">🔗 甩给搭子，让 TA 演 ${esc(opp.name)} 决定散不散伙</button>
      <div class="actions">
        <a class="btn" id="save-card" download="rift-and-roll-${band.id}-${state.sideKey}.png" href="${dataUrl}">⬇ 保存卡片</a>
        <button class="btn ghost" id="replay-side">↻ 重玩另一视角</button>
      </div>
      <button class="btn ghost block" id="back-to-crate" style="margin-top:10px;">← 回唱片箱</button>
      <div class="collection">已收集结局：${totalUnlocked} · 已开放 ${cfg.roster.filter((b) => b.status === 'live').length} 支乐队 × 双视角</div>
      <div class="paper ask-friend">
        现实里，有没有一个很久没联系、但你其实还记得名字的朋友？
      </div>
    `);

    document.getElementById('save-card').onclick = () => {
      track('save_card', { band: band.id, side: state.sideKey });
    };
    document.getElementById('share-coop').onclick = async () => {
      track('share_coop', { band: band.id, side: state.sideKey });
      try {
        await navigator.clipboard.writeText(coopUrl);
        showToast(`✅ 已复制链接！发给搭子，TA 演完 ${opp.name} 就能双盲对账`);
      } catch {
        prompt('复制下面链接发给你的搭子：', coopUrl);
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
