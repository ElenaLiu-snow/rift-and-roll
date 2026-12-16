/* 中 / EN 双语层：自动识别 ?lang= 参数、localStorage 或浏览器语言 */
window.RR_I18N = (function () {
  const LANG_KEY = 'rr_lang_v1';

  function detectLang() {
    const q = new URLSearchParams(location.search).get('lang');
    if (q === 'en' || q === 'zh') return q;
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === 'en' || saved === 'zh') return saved;
    } catch {}
    const nav = (navigator.language || 'zh').toLowerCase();
    return nav.startsWith('zh') ? 'zh' : 'en';
  }

  let current = detectLang();

  const UI = {
    zh: {
      subtitle: 'Not in This Lifetime?',
      tagline: '假如摇滚冤家，上了一档友情综艺',
      disclaimer: '同人二创 · 根据公开报道改编，非真实对话 · 与任何节目及艺人无关',
      how1: '① 挑一张唱片，选定你想扮演的那一方',
      how2: '② 经历 <b>4 站对话</b>，从破冰互损到直面当年旧账',
      how3: '③ 终章<b>双盲亮牌</b>：你说了算，但和好不全由你决定',
      how4: '④ 领一张可保存的<b>吵架人格 × 史实对照卡</b>，还能甩给搭子接力',
      startBtn: '▶ 放上唱片 / START',
      timerToggle: '开启限时模式（超时将自动选择沉默）',
      crateTitle: '选一张你想调解的唱片',
      crateSub: (live, soon) => soon > 0
        ? `已上架 ${live} 支乐队完整双视角，点击灰色唱片可投票催更其余 ${soon} 支。`
        : `全部 ${live} 支经典乐队完整双视角已上架，挑一张开玩吧。`,
      back: '← 返回',
      unlocked: (n) => `已解锁结局：${n}`,
      voteBadge: (n) => (n > 0 ? `催更 ${n}` : '催更'),
      voteToast: (name, n) => `📮 已催更 ${name}（你已投 ${n} 票）`,
      changeRecord: '← 换一张唱片',
      chooseSide: 'CHOOSE YOUR SIDE · 你想扮演谁？',
      difficulty: '劝和难度',
      oppStatus: '对手状态：',
      factBtn: '📼 查看史实背景',
      thinkTime: '⏳ 思考时间',
      nextStation: '下一站 →',
      toFinal: '进入终章 · 双盲抉择 →',
      finalTitle: '后会有期抉择',
      finalSubSolo: '录制结束。你们各自走进不同的房间，写下最终决定。',
      finalSubCoop: '你的搭子已经封好了底牌。现在，写下你的最终决定。',
      writingSolo: (name) => `${name} 正在写下他的决定`,
      writingCoop: (name) => `正在拆开你搭子（${name}）的信封`,
      youLabel: (name) => `你（${name}）`,
      friendLabel: (name) => `你的搭子（${name}）`,
      coopSummary: (me, myCard, opp, theirCard) => `【双人对账】你演 ${me} 选了「${myCard}」，你的搭子演 ${opp} 选了「${theirCard}」。`,
      toCard: '生成我的吵架人格卡 →',
      coopKicker: '2P CO-OP · 双人双盲对账',
      coopBannerTitle: '来自吵架搭子的战书',
      coopBannerP1: (band, friend, arche) => `你的搭子刚刚演完了 <b>${band}</b> 的 <b>${friend}</b>${arche ? `（测出「${arche}」）` : ''}，并且已经封好了终章底牌。`,
      coopBannerP2: (me) => `现在轮到你扮演 <b>${me}</b>，终章亮牌时，系统将直接揭晓<b>你们俩的真实抉择</b>！`,
      acceptCoop: (me) => `▶ 接招！扮演 ${me}`,
      skipCoop: '先自己随便逛逛',
      coopTag: '2P 对账中',
      resultKickerSolo: 'SIDE B · YOUR RECORD',
      resultKickerCoop: '2P CO-OP · 双人对账结果卡',
      saveTip: '长按上方图片保存，或点击下方按钮下载',
      shareCoopBtn: (opp) => `🔗 甩给搭子，让 TA 演 ${opp} 决定散不散伙`,
      copiedToast: (opp) => `✅ 已复制链接！发给搭子，TA 演完 ${opp} 就能双盲对账`,
      copyPrompt: '复制下面链接发给你的搭子：',
      saveBtn: '⬇ 保存卡片',
      replaySide: '↻ 重玩另一视角',
      backCrate: '← 回唱片箱',
      collection: (u, live) => `已收集结局：${u} · 已开放 ${live} 支乐队 × 双视角`,
      askFriend: '现实里，有没有一个很久没联系、但你其实还记得名字的朋友？',
      cardYouPlayed: 'YOU PLAYED',
      cardOpp: (name) => `对手 · ${name}`,
      cardStampSub: '· 终章结局 ·',
      cardRarityTop: '理论稀有度',
      cardRarityBot: '的路径',
      cardFeudType: 'YOUR FEUD TYPE · 你的吵架人格',
      cardTracklist: 'TRACKLIST · 你的回答',
      cardMatch: (m) => `灵魂吵架搭子：${m}`,
      cardQrLabel: '扫码测你的吵架人格',
      cardOppCoop: (name) => `${name}（搭子）`,
      stats: [
        { key: 's', name: '爽度', icon: '🔥' },
        { key: 'b', name: '情分', icon: '🤝' },
        { key: 'r', name: '清醒', icon: '🧠' }
      ],
      finalCards: [
        { key: 'reunite', name: '再组一次', en: 'ONE MORE TOUR' },
        { key: 'apart', name: '各自安好', en: 'SOLO CAREER' },
        { key: 'never', name: '后会无期', en: 'NOT IN THIS LIFETIME' }
      ],
      endings: {
        reunion: { name: '后会有期', en: 'REUNION TOUR', color: '#e8b44a' },
        farewell: { name: '体面告别', en: 'GRACEFUL GOODBYE', color: '#7fb3a6' },
        oneway: { name: '单向奔赴', en: 'ONE-WAY TICKET', color: '#d98c6a' },
        onewayThem: { name: '错位', en: 'OUT OF SYNC', color: '#d98c6a' },
        nitl: { name: 'Not in This Lifetime', en: 'NOT IN THIS LIFETIME', color: '#b8473a' },
        split: { name: '解散公告', en: 'BREAKUP NOTICE', color: '#6b6b6b' }
      },
      archetypes: null // uses RR_CONFIG.archetypes
    },

    en: {
      subtitle: 'Not in This Lifetime?',
      tagline: 'What if rock’s most famous feuds went on a reunion therapy show?',
      disclaimer: 'Fan fiction inspired by public interviews & history · Not real quotes · Unaffiliated with any artist',
      how1: '① Pick a classic record and choose which side of the feud to play',
      how2: '② Survive <b>4 rounds</b> of banter, old grudges, and a late-night talk',
      how3: '③ <b>Blind final reveal</b>: you pick your card, but they decide for themselves',
      how4: '④ Get a shareable <b>Feud Persona Vinyl Card</b> — or send your link to a friend to play the other side',
      startBtn: '▶ DROP THE NEEDLE / START',
      timerToggle: 'Timed mode (stay silent if time runs out)',
      crateTitle: 'Pick a feud to mediate',
      crateSub: (live, soon) => soon > 0
        ? `${live} classic bands playable from both sides. Tap any grey sleeve to vote for the next ${soon}.`
        : `All ${live} classic bands are live from both sides. Pick a record to begin.`,
      back: '← Back',
      unlocked: (n) => `Endings unlocked: ${n}`,
      voteBadge: (n) => (n > 0 ? `VOTE ${n}` : 'VOTE'),
      voteToast: (name, n) => `📮 Voted for ${name} (${n} vote${n > 1 ? 's' : ''})`,
      changeRecord: '← Back to Crate',
      chooseSide: 'CHOOSE YOUR SIDE · WHO ARE YOU PLAYING?',
      difficulty: 'Difficulty',
      oppStatus: 'Vibe: ',
      factBtn: '📼 Behind the Music (Real History)',
      thinkTime: '⏳ Think fast',
      nextStation: 'Next Track →',
      toFinal: 'Final Track · Blind Decision →',
      finalTitle: 'The Blind Decision',
      finalSubSolo: 'Cameras off. You both step into separate booths to lock in your final card.',
      finalSubCoop: 'Your friend already sealed their envelope. Now lock in your final card.',
      writingSolo: (name) => `${name} is sealing his envelope`,
      writingCoop: (name) => `Unsealing your friend’s (${name}) envelope`,
      youLabel: (name) => `You (${name})`,
      friendLabel: (name) => `Your Friend (${name})`,
      coopSummary: (me, myCard, opp, theirCard) => `[2P Reveal] You (${me}) picked "${myCard}", your friend (${opp}) picked "${theirCard}". `,
      toCard: 'Press My Vinyl Result Card →',
      coopKicker: '2P CO-OP · BLIND REUNION CHALLENGE',
      coopBannerTitle: 'Your Friend Sealed Their Card',
      coopBannerP1: (band, friend, arche) => `Your friend just played <b>${friend}</b> in <b>${band}</b>${arche ? ` (got "${arche}")` : ''} and locked in their final decision.`,
      coopBannerP2: (me) => `Now it’s your turn to play <b>${me}</b>. At the end, both envelopes flip open together!`,
      acceptCoop: (me) => `▶ Accept · Play as ${me}`,
      skipCoop: 'Browse all bands first',
      coopTag: '2P CO-OP',
      resultKickerSolo: 'SIDE B · YOUR RECORD',
      resultKickerCoop: '2P CO-OP · DUAL REVEAL CARD',
      saveTip: 'Long-press the card above to save, or tap Download below',
      shareCoopBtn: (opp) => `🔗 Send to a Friend to Play ${opp} (2P Reveal)`,
      copiedToast: (opp) => `✅ Link copied! Send it to a friend to play ${opp} and unlock your 2P ending`,
      copyPrompt: 'Copy this 2P challenge link for your friend:',
      saveBtn: '⬇ Save Card',
      replaySide: '↻ Play Other Side',
      backCrate: '← Back to Crate',
      collection: (u, live) => `Endings collected: ${u} · ${live} bands × 2 sides live`,
      askFriend: 'Is there an old friend you haven’t texted in years, whose name you still remember?',
      cardYouPlayed: 'YOU PLAYED',
      cardOpp: (name) => `vs. ${name}`,
      cardStampSub: '· FINAL VERDICT ·',
      cardRarityTop: 'RARITY',
      cardRarityBot: 'OF PATHS',
      cardFeudType: 'YOUR FEUD PERSONA',
      cardTracklist: 'TRACKLIST · YOUR MOVES',
      cardMatch: (m) => `Feud Soulmate: ${m}`,
      cardQrLabel: 'Scan to Play',
      cardOppCoop: (name) => `${name} (2P)`,
      stats: [
        { key: 's', name: 'Ego', icon: '🔥' },
        { key: 'b', name: 'Bond', icon: '🤝' },
        { key: 'r', name: 'Clarity', icon: '🧠' }
      ],
      finalCards: [
        { key: 'reunite', name: 'One More Tour', en: 'REUNITE' },
        { key: 'apart', name: 'Solo Career', en: 'STAY FRIENDS' },
        { key: 'never', name: 'Not in This Lifetime', en: 'WALK AWAY' }
      ],
      endings: {
        reunion: { name: 'Reunion Tour', en: 'BACK ON STAGE', color: '#e8b44a' },
        farewell: { name: 'Graceful Goodbye', en: 'PEACEFUL PARTING', color: '#7fb3a6' },
        oneway: { name: 'One-Way Ticket', en: 'UNREQUITED', color: '#d98c6a' },
        onewayThem: { name: 'Out of Sync', en: 'MISSED TIMING', color: '#d98c6a' },
        nitl: { name: 'Not in This Lifetime', en: 'DOOR CLOSED', color: '#b8473a' },
        split: { name: 'Breakup Notice', en: 'PERMANENT SPLIT', color: '#6b6b6b' }
      },
      archetypes: {
        '111': { name: 'The Headliner', en: 'THE HEADLINER', line: 'Cleared the air, settled the score, still had a blast.', match: 'Paul McCartney', matchWhy: 'Sued, traded diss tracks, made peace by the late 70s, still touring at 84.' },
        '011': { name: 'The Bassist', en: 'THE BASSIST', line: 'Held the whole band together while nobody thanked you.', match: 'John Paul Jones', matchWhy: 'Waited years for his bandmates to “finally remember his phone number.”' },
        '110': { name: 'Power Ballad', en: 'THE POWER BALLAD', line: 'Loudest blowups, fastest makeups.', match: 'Pete Doherty', matchWhy: 'Broke into Carl’s flat, went to prison, still hugged it out onstage.' },
        '010': { name: 'The Peacemaker', en: 'THE PEACEMAKER', line: 'Swallowed your pride just to keep the band alive.', match: 'Ringo Starr', matchWhy: 'Forever the mediator in the Beatles’ studio storms.' },
        '101': { name: 'The Litigator', en: 'THE LITIGATOR', line: 'Won the lawsuit, lost the friend.', match: 'Roger Waters', matchWhy: 'Took his former bandmates to High Court over the Pink Floyd name.' },
        '100': { name: 'Guitar Smasher', en: 'THE SMASHER', line: 'Felt amazing in the moment. Broke up the band by midnight.', match: 'Liam Gallagher', matchWhy: 'One plum, one acoustic guitar, Paris backstage, 2009.' },
        '001': { name: 'The Manager', en: 'THE MANAGER', line: 'Logically spotless. Emotionally freezing.', match: 'Robert Plant', matchWhy: 'Politely and firmly turned down reunion tours for decades.' },
        '000': { name: 'Double Loss', en: 'THE DOUBLE LOSS', line: 'No catharsis, no closure, no reunion.', match: 'John Lennon (1971)', matchWhy: 'The year of trading venomous vinyl diss tracks across the Atlantic.' }
      }
    }
  };

  function getLang() { return current; }
  function setLang(l) {
    if (l !== 'en' && l !== 'zh') return;
    current = l;
    try { localStorage.setItem(LANG_KEY, l); } catch {}
    document.documentElement.lang = l === 'en' ? 'en' : 'zh-CN';
  }
  function ui() { return UI[current]; }
  function getBand(id) {
    if (current === 'en' && window.RR_BANDS_EN && window.RR_BANDS_EN[id]) {
      return window.RR_BANDS_EN[id];
    }
    return window.RR_BANDS[id];
  }
  function getArchetypes() {
    return current === 'en' ? UI.en.archetypes : window.RR_CONFIG.archetypes;
  }

  document.documentElement.lang = current === 'en' ? 'en' : 'zh-CN';

  return { getLang, setLang, ui, getBand, getArchetypes };
})();
