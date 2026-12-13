/* 通用配置：游戏名、观察员、人格、结局、乐队名单 */
window.RR_CONFIG = {
  title: 'RIFT & ROLL',
  subtitle: 'Not in This Lifetime?',
  tagline: '假如摇滚冤家，上了一档友情综艺',
  disclaimer: '同人二创 · 根据公开报道改编，非真实对话 · 与任何节目及艺人无关',
  url: 'elenaliu-snow.github.io/rift-and-roll/',
  publicUrl: 'https://elenaliu-snow.github.io/rift-and-roll/',

  stats: [
    { key: 's', name: '爽度', icon: '🔥' },
    { key: 'b', name: '情分', icon: '🤝' },
    { key: 'r', name: '清醒', icon: '🧠' }
  ],

  /* 高/低阈值：最终数值 >= 阈值 记为“高” */
  thresholds: { s: 62, b: 55, r: 64 },

  /* key 顺序：爽 情 清（1=高 0=低） */
  archetypes: {
    '111': { name: '巡演之王', en: 'THE HEADLINER', line: '账算清了，话说开了，自己还挺开心。', match: 'Paul McCartney', matchWhy: '吵过、告过、写过歌互呛，七十年代末恢复了友谊，八十多岁还在全球巡演' },
    '011': { name: '贝斯手人格', en: 'THE BASSIST', line: '永远在托底，没人记得你的功劳。', match: 'John Paul Jones', matchWhy: '等了好多年，才等到别人“终于想起他的电话号码”' },
    '110': { name: '抱着吉他哭', en: 'THE POWER BALLAD', line: '吵最凶的架，和最快的好。', match: 'Pete Doherty', matchWhy: '和 Carl Barât 闹到对簿公堂，回头又抱在一起唱歌' },
    '010': { name: '先低头的人', en: 'THE PEACEMAKER', line: '委屈了自己，保住了乐队。', match: 'Ringo Starr', matchWhy: '披头士里永远的和事佬' },
    '101': { name: '律师函人格', en: 'THE LITIGATOR', line: '官司打赢了，朋友没了。', match: 'Roger Waters', matchWhy: '曾为“平克·弗洛伊德”这个名字和老队友打官司' },
    '100': { name: '砸吉他人格', en: 'THE SMASHER', line: '当场是真爽，事后是真散。', match: 'Liam Gallagher', matchWhy: '2009 年巴黎后台，那把吉他' },
    '001': { name: '冷静的经纪人', en: 'THE MANAGER', line: '句句在理，但没人开心。', match: 'Robert Plant', matchWhy: '多年来对重组说“不”，礼貌且坚定' },
    '000': { name: '双输主唱', en: 'THE DOUBLE LOSS', line: '没爽到，没和好，也没讲清。', match: 'John Lennon（1971）', matchWhy: '隔着唱片和老搭档互写 diss 曲的那一年' }
  },

  finalCards: [
    { key: 'reunite', name: '再组一次', en: 'ONE MORE TOUR' },
    { key: 'apart', name: '各自安好', en: 'SOLO CAREER' },
    { key: 'never', name: '后会无期', en: 'NOT IN THIS LIFETIME' }
  ],

  /* 对方心防 → 对方的牌 */
  oppDecision: { reuniteMax: 42, apartMax: 66 },

  endings: {
    reunion: { name: '后会有期', en: 'REUNION TOUR', color: '#e8b44a' },
    farewell: { name: '体面告别', en: 'GRACEFUL GOODBYE', color: '#7fb3a6' },
    oneway: { name: '单向奔赴', en: 'ONE-WAY TICKET', color: '#d98c6a' },
    onewayThem: { name: '错位', en: 'OUT OF SYNC', color: '#d98c6a' },
    nitl: { name: 'Not in This Lifetime', en: 'NOT IN THIS LIFETIME', color: '#b8473a' },
    split: { name: '解散公告', en: 'BREAKUP NOTICE', color: '#6b6b6b' }
  },

  /* v1.0 乐队名单（status: live / soon） */
  roster: [
    { id: 'gnr', name: "Guns N' Roses", pair: 'Axl × Slash', status: 'live', color: '#8c1c13' },
    { id: 'oasis', name: 'Oasis', pair: 'Liam × Noel', status: 'live', color: '#3a5f8a' },
    { id: 'beatles', name: 'The Beatles', pair: 'Paul × John', status: 'live', color: '#2f4f6f' },
    { id: 'blur', name: 'Blur', pair: 'Damon × Graham', status: 'live', color: '#2d7a6e' },
    { id: 'smiths', name: 'The Smiths', pair: 'Morrissey × Marr', status: 'live', color: '#7a6a9a' },
    { id: 'stones', name: 'The Rolling Stones', pair: 'Mick × Keith', status: 'live', color: '#a02a2a' },
    { id: 'zeppelin', name: 'Led Zeppelin', pair: 'Plant × Page', status: 'live', color: '#5b4a3a' },
    { id: 'roses', name: 'The Stone Roses', pair: 'Ian × Squire', status: 'live', color: '#c96f2d' },
    { id: 'floyd', name: 'Pink Floyd', pair: 'Waters × Gilmour', status: 'live', color: '#222b3a' },
    { id: 'doors', name: 'The Doors', pair: 'Densmore × Manzarek', status: 'live', color: '#6a3a2a' },
    { id: 'libertines', name: 'The Libertines', pair: 'Pete × Carl', status: 'live', color: '#8a2a4a' },
    { id: 'police', name: 'The Police', pair: 'Sting × Copeland', status: 'soon', color: '#b8962e' },
    { id: 'sg', name: 'Simon & Garfunkel', pair: 'Paul × Art', status: 'soon', color: '#4a6a4a' },
    { id: 'fleetwood', name: 'Fleetwood Mac', pair: 'Lindsey × Stevie', status: 'soon', color: '#7a4a6a' },
    { id: 'metallica', name: 'Metallica', pair: 'Lars × Mustaine', status: 'soon', color: '#333333' }
  ]
};
