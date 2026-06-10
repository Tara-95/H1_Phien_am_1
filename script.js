'use strict';
/* =============================================
   QTEDU Pinyin — script.js
   第一课 · Buổi 1
   Audio: timestamp từ file MP3 gốc (phân tích thực tế)
   ============================================= */

// ── CẤU HÌNH ĐƯỜNG DẪN MP3 ──────────────────────────────────────────────────
// Đặt các file MP3 cùng thư mục với index.html, hoặc chỉnh path bên dưới
const MP3 = {
  '1-1':   '1-1.mp3',
  '1-1-3': '1-1-3.mp3',
  '1-1-5': '1-1-5.mp3',
  '1-1-6': '1-1-6.mp3',
  '1-1-7': '1-1-7.mp3',
  '1-1-8': '1-1-8.mp3',
};

// ── AUDIO ENGINE ─────────────────────────────────────────────────────────────
// Cache Audio objects để không load lại nhiều lần
const audioCache = {};
function getAudio(file) {
  if (!audioCache[file]) {
    audioCache[file] = new Audio(MP3[file]);
    audioCache[file].preload = 'auto';
  }
  return audioCache[file];
}

// Phát đúng đoạn [start, end] từ file MP3 gốc
function playSegment(file, start, end, btnEl) {
  const audio = getAudio(file);
  if (btnEl) btnEl.classList.add('on');

  audio.pause();
  audio.currentTime = start;

  const onTimeUpdate = () => {
    if (audio.currentTime >= end) {
      audio.pause();
      audio.removeEventListener('timeupdate', onTimeUpdate);
      if (btnEl) btnEl.classList.remove('on');
    }
  };
  audio.addEventListener('timeupdate', onTimeUpdate);

  audio.play().catch(() => {
    // autoplay blocked — thử lại khi user tương tác
    if (btnEl) btnEl.classList.remove('on');
  });
}

// ── TIMESTAMP MAP (từ phân tích MP3 thực tế) ─────────────────────────────────
const TS = {
  // 1-1.mp3 — BT1: luyện đọc cặp thanh mẫu
  '1-1': {
    'bo':   [25.88,26.67], 'po':   [27.44,28.39],
    'bu':   [30.44,31.46], 'pu':   [32.55,34.29],
    'bei':  [36.63,38.23], 'pei':  [40.16,40.46],
    'bao':  [41.26,42.63], 'pao':  [44.80,45.18],
    'ban':  [46.66,47.17], 'pan':  [50.43,51.01],
    'da':   [52.66,53.41], 'ta':   [55.77,56.28],
    'dan':  [58.09,58.77], 'tan':  [60.81,61.35],
    'dou':  [62.89,63.56], 'tou':  [65.47,66.04],
    'ding': [67.65,68.33], 'ting': [70.35,70.94],
    'dong': [72.35,73.07], 'tong': [75.14,75.44],
    'ge':   [76.73,77.14], 'ke':   [79.51,80.01],
    'gu':   [81.86,82.43], 'ku':   [84.23,84.76],
    'gai':  [86.28,86.95], 'kai':  [89.06,89.61],
    'geng': [91.30,91.99], 'keng': [94.00,94.64],
    'gang': [96.28,97.02], 'kang': [99.29,100.00],
    'fa':   [101.67,102.46],'ha':  [104.70,105.07],
    'fu':   [106.21,106.67],'hu':  [109.06,109.72],
    'fei':  [111.46,112.17],'hei': [114.69,115.27],
    'fan':  [117.10,117.75],'han': [119.80,120.40],
    'fou':  [121.83,122.54],'hou': [124.75,125.44],
    'ni':   [126.82,127.61],'li':  [129.50,130.19],
    'nu':   [131.66,132.43],'lu':  [135.15,135.68],
    'nei':  [136.71,137.17],'lei': [139.45,140.00],
    'nin':  [141.39,141.97],'lin': [143.72,144.40],
    'nang': [145.93,146.55],'lang':[148.71,149.29],
    'mo':   [150.75,151.48],'me':  [153.55,154.11],
    'fo':   [160.36,161.08],'he':  [163.14,163.63],
    'pan2': [169.00,169.67],'pang':[171.44,172.10],
    'tan2': [173.53,174.20],'tang':[176.16,176.82],
    'gan':  [178.49,179.11],'gang2':[182.04,182.68],
    'kan':  [183.77,184.45],'kang2':[186.25,186.96],
    'ben':  [188.10,188.83],'beng':[191.03,191.41],
    'men':  [192.72,193.12],'meng':[195.00,195.59],
    'nen':  [196.70,197.28],'neng':[199.15,199.63],
    'ken':  [200.89,201.33],'keng2':[203.39,203.86],
  },

  // 1-1-3.mp3 — BT2: nghe điền thanh điệu (mỗi từ nghe 2 lần, dùng lần 1)
  '1-1-3': {
    'ba_1': [5.01,5.43],  'ba_2': [6.68,7.07],
    'bi_1': [8.56,9.09],  'bi_2': [10.33,10.74],
    'da_1': [12.43,12.93],'da_2': [14.09,14.74],
    'ge_1': [16.14,16.64],'ge_2': [17.75,18.50],
    'gu_1': [19.40,19.98],'gu_2': [21.17,21.83],
    'pa_1': [23.28,23.69],'pa_2': [24.80,25.59],
    'pi_1': [27.12,27.58],'pi_2': [28.67,29.28],
    'ta_1': [30.56,31.14],'ta_2': [32.22,33.01],
    'ke_1': [34.10,34.81],'ke_2': [35.64,36.12],
    'ku_1': [37.39,37.99],'ku_2': [39.03,39.47],
    // cặp so sánh
    'ba_cmp': [40.66,41.34],'pa_cmp': [42.37,43.25],
    'bi_cmp': [44.33,44.91],'pi_cmp': [45.91,46.52],
    'da_cmp': [47.97,48.67],'ta_cmp': [49.69,50.15],
    'ge_cmp': [51.40,52.21],'ke_cmp': [53.26,53.79],
    'gu_cmp': [55.16,55.74],'ku_cmp': [56.87,57.53],
  },

  // 1-1-5.mp3 — BT3: nghe & đọc lại
  '1-1-5': {
    'bàn':  [5.66,6.02],  'bàng': [7.29,7.62],
    'bèn':  [9.73,10.09], 'bèng': [11.31,11.65],
    'nín':  [13.87,14.40],'níng': [15.52,16.13],
    'bái':  [18.35,18.88],'báo':  [20.14,20.66],
    'fǎn':  [23.08,23.68],'hǎn':  [24.68,25.44],
    'páng': [27.42,28.02],'fáng': [29.12,29.63],
    'mǎi':  [31.96,32.70],'měi':  [33.73,34.50],
    'mǎn':  [36.40,37.18],'mǒu':  [38.24,39.00],
    'máng': [40.78,41.39],'míng': [42.34,42.98],
    'fèi':  [45.30,45.69],'fàn':  [46.65,47.01],
    'fēn':  [48.73,49.25],'fāng': [50.14,50.63],
    'fēng': [52.35,52.81],'hēng': [53.63,54.12],
    'dào':  [56.01,56.43],'dòu':  [57.31,57.69],
    'dòng': [59.44,59.83],'dìng': [60.78,61.17],
    'mèng': [62.86,63.33],'gèng': [64.24,64.60],
  },

  // 1-1-6.mp3 — BT4: nghe & đọc lại
  '1-1-6': {
    'fǒu':  [6.13,6.70],  'gòu':  [7.85,8.19],
    'bào':  [10.78,11.18],'pǎo':  [12.40,13.09],
    'náng': [15.04,15.61],'làng': [16.91,17.42],
    'tàn':  [19.40,19.93],'gān':  [21.18,21.64],
    'yīn':  [23.25,23.79],'lín':  [25.03,25.62],
    'nán':  [27.26,27.87],'háng': [29.16,29.69],
    'běn':  [31.18,31.81],'fēng': [33.19,33.61],
    'fǎng': [35.66,36.26],'pàng': [37.65,38.10],
    'tīng': [39.79,40.38],'dǐng': [41.85,42.56],
    'nóng': [44.26,44.88],'hōng': [46.34,46.83],
    'láo':  [48.48,49.03],'làn':  [50.37,50.82],
    'kǒu':  [52.51,53.31],'kòng': [54.63,55.15],
  },

  // 1-1-7.mp3 — BT5: từ ghép 2 âm tiết
  '1-1-7': {
    'fēnkāi':  [6.27,7.05],  'ānpái':   [8.67,9.53],
    'bīnglěng':[11.11,12.02],'bēifèn':  [13.69,14.46],
    'pīnyīn':  [15.99,16.87],'kāimén':  [18.23,19.15],
    'kēpǔ':    [20.57,21.57],'gōnghài': [22.95,23.71],
    'étóu':    [25.32,26.19],'èmèng':   [27.57,28.33],
    'értóng':  [30.06,30.97],'nǚér':    [32.21,33.12],
    'pútao':   [34.76,35.55],'yīfu':    [36.87,37.64],
    'wǒmen':   [39.21,40.00],'nǐmen':   [41.23,41.97],
  },

  // 1-1-8.mp3 — BT6: nghe điền thanh điệu
  '1-1-8': {
    'a':   [9.64,10.19], 'yi':  [11.77,12.58],
    'e':   [14.36,14.79],'nü':  [16.40,17.19],
    'hou': [18.82,19.38],'di':  [21.03,21.47],
    'hao': [23.12,23.89],'nin': [25.24,25.79],
  },
};

// Helper: phát từ theo key trong TS
function playWord(file, key, btnEl) {
  const seg = TS[file]?.[key];
  if (!seg) { console.warn('No timestamp for', file, key); return; }
  playSegment(file, seg[0], seg[1], btnEl);
}

// ── DATA ─────────────────────────────────────────────────────────────────────
const D = {

  p1: [ // Nghe & chọn từ đúng — 1-1-3.mp3 (BT2) + 1-1-8.mp3 (BT6)
    {id:'N1-01',file:'1-1-3',key:'ba_1', opts:['ba','bā','bá','bà'],  ans:'bā'},
    {id:'N1-02',file:'1-1-3',key:'ba_2', opts:['ba','bā','bá','bà'],  ans:'bá'},
    {id:'N1-03',file:'1-1-3',key:'bi_1', opts:['bi','bī','bǐ','bì'],  ans:'bī'},
    {id:'N1-04',file:'1-1-3',key:'bi_2', opts:['bi','bī','bí','bì'],  ans:'bì'},
    {id:'N1-05',file:'1-1-3',key:'da_1', opts:['da','dā','dá','dà'],  ans:'dā'},
    {id:'N1-06',file:'1-1-3',key:'da_2', opts:['da','dā','dá','dà'],  ans:'dà'},
    {id:'N1-07',file:'1-1-3',key:'ge_1', opts:['ge','gē','gé','gè'],  ans:'gē'},
    {id:'N1-08',file:'1-1-3',key:'ge_2', opts:['ge','gē','gé','gè'],  ans:'gé'},
    {id:'N1-09',file:'1-1-3',key:'gu_1', opts:['gu','gū','gǔ','gù'],  ans:'gū'},
    {id:'N1-10',file:'1-1-3',key:'gu_2', opts:['gu','gū','gú','gù'],  ans:'gù'},
    {id:'N1-11',file:'1-1-3',key:'pa_1', opts:['pa','pā','pá','pà'],  ans:'pā'},
    {id:'N1-12',file:'1-1-3',key:'pa_2', opts:['pa','pā','pá','pà'],  ans:'pá'},
    {id:'N1-13',file:'1-1-3',key:'pi_1', opts:['pi','pī','pǐ','pì'],  ans:'pī'},
    {id:'N1-14',file:'1-1-3',key:'pi_2', opts:['pi','pī','pí','pì'],  ans:'pǐ'},
    {id:'N1-15',file:'1-1-3',key:'ta_1', opts:['ta','tā','tá','tà'],  ans:'tā'},
    {id:'N1-16',file:'1-1-3',key:'ta_2', opts:['ta','tā','tá','tà'],  ans:'tà'},
    {id:'N1-17',file:'1-1-3',key:'ke_1', opts:['ke','kē','ké','kè'],  ans:'kē'},
    {id:'N1-18',file:'1-1-3',key:'ke_2', opts:['ke','kē','ké','kè'],  ans:'kè'},
    {id:'N1-19',file:'1-1-3',key:'ku_1', opts:['ku','kū','kǔ','kù'],  ans:'kū'},
    {id:'N1-20',file:'1-1-3',key:'ku_2', opts:['ku','kū','kú','kù'],  ans:'kǔ'},
    {id:'N1-21',file:'1-1-8',key:'a',    opts:['a','ā','á','à'],       ans:'ā'},
    {id:'N1-22',file:'1-1-8',key:'yi',   opts:['yi','yī','yí','yì'],   ans:'yī'},
    {id:'N1-23',file:'1-1-8',key:'e',    opts:['e','ē','é','è'],       ans:'ē'},
    {id:'N1-24',file:'1-1-8',key:'hou',  opts:['hou','hōu','hóu','hòu'],ans:'hóu'},
    {id:'N1-25',file:'1-1-8',key:'di',   opts:['di','dī','dí','dǐ'],   ans:'dǐ'},
    {id:'N1-26',file:'1-1-8',key:'hao',  opts:['hao','hāo','háo','hǎo'],ans:'hǎo'},
    {id:'N1-27',file:'1-1-8',key:'nin',  opts:['nin','nīn','nín','nìn'],ans:'nín'},
    {id:'N1-28',file:'1-1-8',key:'nü',   opts:['nü','nǖ','nǘ','nǚ'],   ans:'nǘ'},
  ],

  p2: [ // Nghe & chọn thanh điệu — 1-1-3.mp3 + 1-1-8.mp3
    {id:'N2-01',file:'1-1-3',key:'ba_1', ans:1,base:'ba'},
    {id:'N2-02',file:'1-1-3',key:'ba_2', ans:2,base:'ba'},
    {id:'N2-03',file:'1-1-3',key:'bi_1', ans:1,base:'bi'},
    {id:'N2-04',file:'1-1-3',key:'bi_2', ans:4,base:'bi'},
    {id:'N2-05',file:'1-1-3',key:'da_1', ans:1,base:'da'},
    {id:'N2-06',file:'1-1-3',key:'da_2', ans:4,base:'da'},
    {id:'N2-07',file:'1-1-3',key:'ge_1', ans:1,base:'ge'},
    {id:'N2-08',file:'1-1-3',key:'ge_2', ans:2,base:'ge'},
    {id:'N2-09',file:'1-1-3',key:'gu_1', ans:1,base:'gu'},
    {id:'N2-10',file:'1-1-3',key:'gu_2', ans:4,base:'gu'},
    {id:'N2-11',file:'1-1-3',key:'pa_1', ans:1,base:'pa'},
    {id:'N2-12',file:'1-1-3',key:'pa_2', ans:2,base:'pa'},
    {id:'N2-13',file:'1-1-3',key:'pi_1', ans:1,base:'pi'},
    {id:'N2-14',file:'1-1-3',key:'pi_2', ans:3,base:'pi'},
    {id:'N2-15',file:'1-1-3',key:'ta_1', ans:1,base:'ta'},
    {id:'N2-16',file:'1-1-3',key:'ta_2', ans:2,base:'ta'},
    {id:'N2-17',file:'1-1-3',key:'ke_1', ans:1,base:'ke'},
    {id:'N2-18',file:'1-1-3',key:'ke_2', ans:4,base:'ke'},
    {id:'N2-19',file:'1-1-3',key:'ku_1', ans:1,base:'ku'},
    {id:'N2-20',file:'1-1-3',key:'ku_2', ans:3,base:'ku'},
    {id:'N2-21',file:'1-1-8',key:'a',    ans:1,base:'a'},
    {id:'N2-22',file:'1-1-8',key:'yi',   ans:1,base:'yi'},
    {id:'N2-23',file:'1-1-8',key:'e',    ans:1,base:'e'},
    {id:'N2-24',file:'1-1-8',key:'nü',   ans:2,base:'nü'},
    {id:'N2-25',file:'1-1-8',key:'hou',  ans:2,base:'hou'},
    {id:'N2-26',file:'1-1-8',key:'di',   ans:3,base:'di'},
    {id:'N2-27',file:'1-1-8',key:'hao',  ans:3,base:'hao'},
    {id:'N2-28',file:'1-1-8',key:'nin',  ans:2,base:'nin'},
  ],

  p3: [ // Chọn thanh mẫu — 1-1.mp3 (BT1)
    {id:'N3-01',pat:'__o',  ans:'b',opts:['b','p','m','f'],   full:'bo',  file:'1-1',key:'bo',  exp:'b + o = bo (không bật hơi)'},
    {id:'N3-02',pat:'__o',  ans:'p',opts:['b','p','d','t'],   full:'po',  file:'1-1',key:'po',  exp:'p + o = po (bật hơi)'},
    {id:'N3-03',pat:'__u',  ans:'b',opts:['b','p','d','g'],   full:'bu',  file:'1-1',key:'bu',  exp:'b + u = bu'},
    {id:'N3-04',pat:'__u',  ans:'p',opts:['b','p','t','k'],   full:'pu',  file:'1-1',key:'pu',  exp:'p + u = pu (bật hơi)'},
    {id:'N3-05',pat:'__ei', ans:'b',opts:['b','d','g','h'],   full:'bei', file:'1-1',key:'bei', exp:'b + ei = bei'},
    {id:'N3-06',pat:'__ei', ans:'p',opts:['p','t','k','f'],   full:'pei', file:'1-1',key:'pei', exp:'p + ei = pei'},
    {id:'N3-07',pat:'__ao', ans:'b',opts:['b','p','d','t'],   full:'bao', file:'1-1',key:'bao', exp:'b + ao = bao'},
    {id:'N3-08',pat:'__ao', ans:'p',opts:['p','g','k','h'],   full:'pao', file:'1-1',key:'pao', exp:'p + ao = pao'},
    {id:'N3-09',pat:'__an', ans:'b',opts:['b','p','n','l'],   full:'ban', file:'1-1',key:'ban', exp:'b + an = ban'},
    {id:'N3-10',pat:'__an', ans:'p',opts:['b','p','d','t'],   full:'pan', file:'1-1',key:'pan', exp:'p + an = pan'},
    {id:'N3-11',pat:'__a',  ans:'d',opts:['d','t','g','k'],   full:'da',  file:'1-1',key:'da',  exp:'d + a = da (không bật hơi)'},
    {id:'N3-12',pat:'__a',  ans:'t',opts:['b','p','t','h'],   full:'ta',  file:'1-1',key:'ta',  exp:'t + a = ta (bật hơi)'},
    {id:'N3-13',pat:'__ou', ans:'d',opts:['d','t','b','g'],   full:'dou', file:'1-1',key:'dou', exp:'d + ou = dou'},
    {id:'N3-14',pat:'__ou', ans:'t',opts:['t','k','p','h'],   full:'tou', file:'1-1',key:'tou', exp:'t + ou = tou (bật hơi)'},
    {id:'N3-15',pat:'__ing',ans:'d',opts:['d','t','g','k'],   full:'ding',file:'1-1',key:'ding',exp:'d + ing = ding'},
    {id:'N3-16',pat:'__ing',ans:'t',opts:['t','k','p','h'],   full:'ting',file:'1-1',key:'ting',exp:'t + ing = ting (bật hơi)'},
    {id:'N3-17',pat:'__ong',ans:'d',opts:['d','t','g','n'],   full:'dong',file:'1-1',key:'dong',exp:'d + ong = dong'},
    {id:'N3-18',pat:'__ong',ans:'t',opts:['t','k','p','h'],   full:'tong',file:'1-1',key:'tong',exp:'t + ong = tong'},
    {id:'N3-19',pat:'__e',  ans:'g',opts:['g','k','h','d'],   full:'ge',  file:'1-1',key:'ge',  exp:'g + e = ge (gốc lưỡi, không bật hơi)'},
    {id:'N3-20',pat:'__e',  ans:'k',opts:['b','p','k','n'],   full:'ke',  file:'1-1',key:'ke',  exp:'k + e = ke (bật hơi)'},
    {id:'N3-21',pat:'__a',  ans:'f',opts:['f','h','b','d'],   full:'fa',  file:'1-1',key:'fa',  exp:'f + a = fa (âm môi-răng)'},
    {id:'N3-22',pat:'__a',  ans:'h',opts:['g','k','h','n'],   full:'ha',  file:'1-1',key:'ha',  exp:'h + a = ha (âm họng)'},
    {id:'N3-23',pat:'__i',  ans:'n',opts:['n','l','b','d'],   full:'ni',  file:'1-1',key:'ni',  exp:'n + i = ni (âm mũi)'},
    {id:'N3-24',pat:'__i',  ans:'l',opts:['n','l','g','k'],   full:'li',  file:'1-1',key:'li',  exp:'l + i = li (âm bên)'},
    {id:'N3-25',pat:'__ang',ans:'b',opts:['b','p','d','t'],   full:'bang',file:null, key:null,  exp:'b + ang = bang'},
    {id:'N3-26',pat:'__ang',ans:'p',opts:['p','g','k','h'],   full:'pang',file:null, key:null,  exp:'p + ang = pang'},
    {id:'N3-27',pat:'__ang',ans:'g',opts:['g','k','h','d'],   full:'gang',file:'1-1',key:'gang',exp:'g + ang = gang'},
    {id:'N3-28',pat:'__ang',ans:'k',opts:['b','p','k','f'],   full:'kang',file:'1-1',key:'kang',exp:'k + ang = kang (bật hơi)'},
    {id:'N3-29',pat:'__eng',ans:'b',opts:['b','p','m','f'],   full:'beng',file:'1-1',key:'beng',exp:'b + eng = beng'},
    {id:'N3-30',pat:'__eng',ans:'g',opts:['g','k','h','d'],   full:'geng',file:'1-1',key:'geng',exp:'g + eng = geng'},
  ],

  p4: [ // Chọn vận mẫu — 1-1.mp3 (BT1)
    {id:'N4-01',pat:'b__',ans:'o',  opts:['o','e','a','i'],       full:'bo',  file:'1-1',key:'bo',  exp:'bo: b + o'},
    {id:'N4-02',pat:'b__',ans:'u',  opts:['u','ü','o','a'],       full:'bu',  file:'1-1',key:'bu',  exp:'bu: b + u'},
    {id:'N4-03',pat:'b__',ans:'ei', opts:['ei','ai','ao','ou'],    full:'bei', file:'1-1',key:'bei', exp:'bei: b + ei'},
    {id:'N4-04',pat:'b__',ans:'ao', opts:['ao','ou','ai','ei'],    full:'bao', file:'1-1',key:'bao', exp:'bao: b + ao'},
    {id:'N4-05',pat:'b__',ans:'an', opts:['an','ang','en','eng'],  full:'ban', file:'1-1',key:'ban', exp:'ban: b + an'},
    {id:'N4-06',pat:'p__',ans:'o',  opts:['o','e','a','u'],        full:'po',  file:'1-1',key:'po',  exp:'po: p + o'},
    {id:'N4-07',pat:'p__',ans:'ei', opts:['ei','ai','ao','an'],    full:'pei', file:'1-1',key:'pei', exp:'pei: p + ei'},
    {id:'N4-08',pat:'p__',ans:'ao', opts:['ao','an','ang','ou'],   full:'pao', file:'1-1',key:'pao', exp:'pao: p + ao'},
    {id:'N4-09',pat:'p__',ans:'an', opts:['an','ang','en','in'],   full:'pan', file:'1-1',key:'pan', exp:'pan: p + an'},
    {id:'N4-10',pat:'d__',ans:'a',  opts:['a','o','e','i'],        full:'da',  file:'1-1',key:'da',  exp:'da: d + a'},
    {id:'N4-11',pat:'d__',ans:'an', opts:['an','ang','en','ou'],   full:'dan', file:null,  key:null,  exp:'dan: d + an'},
    {id:'N4-12',pat:'d__',ans:'ou', opts:['ou','ao','ei','an'],    full:'dou', file:'1-1',key:'dou', exp:'dou: d + ou'},
    {id:'N4-13',pat:'d__',ans:'ing',opts:['ing','in','eng','ang'], full:'ding',file:'1-1',key:'ding',exp:'ding: d + ing'},
    {id:'N4-14',pat:'d__',ans:'ong',opts:['ong','ang','eng','ing'],full:'dong',file:'1-1',key:'dong',exp:'dong: d + ong'},
    {id:'N4-15',pat:'g__',ans:'e',  opts:['e','a','o','i'],        full:'ge',  file:'1-1',key:'ge',  exp:'ge: g + e'},
    {id:'N4-16',pat:'g__',ans:'u',  opts:['u','o','e','a'],        full:'gu',  file:'1-1',key:'gu',  exp:'gu: g + u'},
    {id:'N4-17',pat:'g__',ans:'ai', opts:['ai','ao','ei','ou'],    full:'gai', file:'1-1',key:'gai', exp:'gai: g + ai'},
    {id:'N4-18',pat:'g__',ans:'eng',opts:['eng','ang','en','an'],  full:'geng',file:'1-1',key:'geng',exp:'geng: g + eng'},
    {id:'N4-19',pat:'g__',ans:'ang',opts:['ang','eng','ong','an'], full:'gang',file:'1-1',key:'gang',exp:'gang: g + ang'},
    {id:'N4-20',pat:'f__',ans:'a',  opts:['a','e','o','u'],        full:'fa',  file:'1-1',key:'fa',  exp:'fa: f + a'},
    {id:'N4-21',pat:'f__',ans:'u',  opts:['u','o','a','i'],        full:'fu',  file:'1-1',key:'fu',  exp:'fu: f + u'},
    {id:'N4-22',pat:'f__',ans:'ei', opts:['ei','ai','ao','an'],    full:'fei', file:'1-1',key:'fei', exp:'fei: f + ei'},
    {id:'N4-23',pat:'f__',ans:'an', opts:['an','ang','en','in'],   full:'fan', file:'1-1',key:'fan', exp:'fan: f + an'},
    {id:'N4-24',pat:'h__',ans:'a',  opts:['a','e','o','u'],        full:'ha',  file:'1-1',key:'ha',  exp:'ha: h + a'},
    {id:'N4-25',pat:'h__',ans:'ei', opts:['ei','ai','an','ang'],   full:'hei', file:'1-1',key:'hei', exp:'hei: h + ei'},
    {id:'N4-26',pat:'n__',ans:'i',  opts:['i','u','e','a'],        full:'ni',  file:'1-1',key:'ni',  exp:'ni: n + i'},
    {id:'N4-27',pat:'n__',ans:'u',  opts:['u','i','e','a'],        full:'nu',  file:'1-1',key:'nu',  exp:'nu: n + u'},
    {id:'N4-28',pat:'n__',ans:'ei', opts:['ei','ai','ao','ou'],    full:'nei', file:'1-1',key:'nei', exp:'nei: n + ei'},
    {id:'N4-29',pat:'n__',ans:'in', opts:['in','ing','an','ang'],  full:'nin', file:'1-1',key:'nin', exp:'nin: n + in'},
    {id:'N4-30',pat:'l__',ans:'ang',opts:['ang','an','eng','ing'], full:'lang',file:'1-1',key:'lang',exp:'lang: l + ang'},
  ],

  p5: [ // Phân biệt âm dễ nhầm — 1-1.mp3 (BT1)
    {id:'N5-01',w:'bo',  ans:'b',opts:['b','p'],file:'1-1',key:'bo',  exp:'b không bật hơi — không cảm thấy luồng hơi'},
    {id:'N5-02',w:'po',  ans:'p',opts:['b','p'],file:'1-1',key:'po',  exp:'p bật hơi — cảm thấy luồng hơi mạnh'},
    {id:'N5-03',w:'bu',  ans:'b',opts:['b','p'],file:'1-1',key:'bu',  exp:'b + u, không bật hơi'},
    {id:'N5-04',w:'pu',  ans:'p',opts:['b','p'],file:'1-1',key:'pu',  exp:'p + u, bật hơi'},
    {id:'N5-05',w:'bei', ans:'b',opts:['b','p'],file:'1-1',key:'bei', exp:'b + ei'},
    {id:'N5-06',w:'pei', ans:'p',opts:['b','p'],file:'1-1',key:'pei', exp:'p + ei, bật hơi'},
    {id:'N5-07',w:'bao', ans:'b',opts:['b','p'],file:'1-1',key:'bao', exp:'b + ao'},
    {id:'N5-08',w:'pao', ans:'p',opts:['b','p'],file:'1-1',key:'pao', exp:'p + ao, bật hơi'},
    {id:'N5-09',w:'da',  ans:'d',opts:['d','t'],file:'1-1',key:'da',  exp:'d không bật hơi — đầu lưỡi chạm nướu'},
    {id:'N5-10',w:'ta',  ans:'t',opts:['d','t'],file:'1-1',key:'ta',  exp:'t bật hơi — đầu lưỡi + luồng hơi'},
    {id:'N5-11',w:'dou', ans:'d',opts:['d','t'],file:'1-1',key:'dou', exp:'d + ou'},
    {id:'N5-12',w:'tou', ans:'t',opts:['d','t'],file:'1-1',key:'tou', exp:'t + ou, bật hơi'},
    {id:'N5-13',w:'ding',ans:'d',opts:['d','t'],file:'1-1',key:'ding',exp:'d + ing'},
    {id:'N5-14',w:'ting',ans:'t',opts:['d','t'],file:'1-1',key:'ting',exp:'t + ing, bật hơi'},
    {id:'N5-15',w:'dong',ans:'d',opts:['d','t'],file:'1-1',key:'dong',exp:'d + ong'},
    {id:'N5-16',w:'tong',ans:'t',opts:['d','t'],file:'1-1',key:'tong',exp:'t + ong, bật hơi'},
    {id:'N5-17',w:'ge',  ans:'g',opts:['g','k'],file:'1-1',key:'ge',  exp:'g không bật hơi — gốc lưỡi chạm vòm mềm'},
    {id:'N5-18',w:'ke',  ans:'k',opts:['g','k'],file:'1-1',key:'ke',  exp:'k bật hơi — gốc lưỡi + luồng hơi'},
    {id:'N5-19',w:'gu',  ans:'g',opts:['g','k'],file:'1-1',key:'gu',  exp:'g + u'},
    {id:'N5-20',w:'ku',  ans:'k',opts:['g','k'],file:'1-1',key:'ku',  exp:'k + u, bật hơi'},
    {id:'N5-21',w:'fa',  ans:'f',opts:['f','h'],file:'1-1',key:'fa',  exp:'f môi-răng — môi dưới chạm răng trên'},
    {id:'N5-22',w:'ha',  ans:'h',opts:['f','h'],file:'1-1',key:'ha',  exp:'h âm họng — phát từ họng'},
    {id:'N5-23',w:'fu',  ans:'f',opts:['f','h'],file:'1-1',key:'fu',  exp:'f + u'},
    {id:'N5-24',w:'hu',  ans:'h',opts:['f','h'],file:'1-1',key:'hu',  exp:'h + u'},
    {id:'N5-25',w:'ni',  ans:'n',opts:['n','l'],file:'1-1',key:'ni',  exp:'n âm mũi — luồng khí qua mũi'},
    {id:'N5-26',w:'li',  ans:'l',opts:['n','l'],file:'1-1',key:'li',  exp:'l âm bên — luồng khí qua hai bên lưỡi'},
    {id:'N5-27',w:'nu',  ans:'n',opts:['n','l'],file:'1-1',key:'nu',  exp:'n + u'},
    {id:'N5-28',w:'lu',  ans:'l',opts:['n','l'],file:'1-1',key:'lu',  exp:'l + u'},
    {id:'N5-29',w:'nei', ans:'n',opts:['n','l'],file:'1-1',key:'nei', exp:'n + ei'},
    {id:'N5-30',w:'lei', ans:'l',opts:['n','l'],file:'1-1',key:'lei', exp:'l + ei'},
  ],

  p6: [ // Nghe & nhập phiên âm — 1-1-5.mp3 + 1-1-6.mp3 + 1-1-7.mp3
    {id:'N6-01',w:'bàn',   file:'1-1-5',key:'bàn',   accept:['bàn','ban4']},
    {id:'N6-02',w:'bèng',  file:'1-1-5',key:'bèng',  accept:['bèng','beng4']},
    {id:'N6-03',w:'nín',   file:'1-1-5',key:'nín',   accept:['nín','nin2']},
    {id:'N6-04',w:'bái',   file:'1-1-5',key:'bái',   accept:['bái','bai2']},
    {id:'N6-05',w:'fǎn',   file:'1-1-5',key:'fǎn',   accept:['fǎn','fan3']},
    {id:'N6-06',w:'páng',  file:'1-1-5',key:'páng',  accept:['páng','pang2']},
    {id:'N6-07',w:'mǎi',   file:'1-1-5',key:'mǎi',   accept:['mǎi','mai3']},
    {id:'N6-08',w:'měi',   file:'1-1-5',key:'měi',   accept:['měi','mei3']},
    {id:'N6-09',w:'máng',  file:'1-1-5',key:'máng',  accept:['máng','mang2']},
    {id:'N6-10',w:'míng',  file:'1-1-5',key:'míng',  accept:['míng','ming2']},
    {id:'N6-11',w:'fèi',   file:'1-1-5',key:'fèi',   accept:['fèi','fei4']},
    {id:'N6-12',w:'fāng',  file:'1-1-5',key:'fāng',  accept:['fāng','fang1']},
    {id:'N6-13',w:'fēng',  file:'1-1-5',key:'fēng',  accept:['fēng','feng1']},
    {id:'N6-14',w:'dào',   file:'1-1-5',key:'dào',   accept:['dào','dao4']},
    {id:'N6-15',w:'dòng',  file:'1-1-5',key:'dòng',  accept:['dòng','dong4']},
    {id:'N6-16',w:'mèng',  file:'1-1-5',key:'mèng',  accept:['mèng','meng4']},
    {id:'N6-17',w:'fǒu',   file:'1-1-6',key:'fǒu',   accept:['fǒu','fou3']},
    {id:'N6-18',w:'bào',   file:'1-1-6',key:'bào',   accept:['bào','bao4']},
    {id:'N6-19',w:'tīng',  file:'1-1-6',key:'tīng',  accept:['tīng','ting1']},
    {id:'N6-20',w:'dǐng',  file:'1-1-6',key:'dǐng',  accept:['dǐng','ding3']},
    {id:'N6-21',w:'nóng',  file:'1-1-6',key:'nóng',  accept:['nóng','nong2']},
    {id:'N6-22',w:'kǒu',   file:'1-1-6',key:'kǒu',   accept:['kǒu','kou3']},
    {id:'N6-23',w:'pīnyīn',file:'1-1-7',key:'pīnyīn',accept:['pīnyīn','pin1yin1','pīn yīn']},
    {id:'N6-24',w:'wǒmen', file:'1-1-7',key:'wǒmen', accept:['wǒmen','wo3men','wǒ men']},
    {id:'N6-25',w:'nǐmen', file:'1-1-7',key:'nǐmen', accept:['nǐmen','ni3men','nǐ men']},
  ],

  p7: [ // Nghe & ghi âm — 1-1-5.mp3 + 1-1-6.mp3 + 1-1-7.mp3
    {id:'N7-01',w:'bàn',    file:'1-1-5',key:'bàn',    note:'b + an, thanh 4'},
    {id:'N7-02',w:'bàng',   file:'1-1-5',key:'bàng',   note:'Phân biệt an vs ang'},
    {id:'N7-03',w:'nín',    file:'1-1-5',key:'nín',    note:'n + in, thanh 2'},
    {id:'N7-04',w:'fǎn',    file:'1-1-5',key:'fǎn',    note:'f + an, thanh 3 (môi-răng)'},
    {id:'N7-05',w:'hǎn',    file:'1-1-5',key:'hǎn',    note:'Phân biệt f vs h'},
    {id:'N7-06',w:'páng',   file:'1-1-5',key:'páng',   note:'p + ang, thanh 2 (bật hơi)'},
    {id:'N7-07',w:'fáng',   file:'1-1-5',key:'fáng',   note:'Phân biệt p vs f'},
    {id:'N7-08',w:'mǎi',    file:'1-1-5',key:'mǎi',    note:'m + ai, thanh 3'},
    {id:'N7-09',w:'měi',    file:'1-1-5',key:'měi',    note:'Phân biệt ai vs ei'},
    {id:'N7-10',w:'fèi',    file:'1-1-5',key:'fèi',    note:'f + ei, thanh 4'},
    {id:'N7-11',w:'fǒu',    file:'1-1-6',key:'fǒu',    note:'f + ou, thanh 3'},
    {id:'N7-12',w:'bào',    file:'1-1-6',key:'bào',    note:'b + ao, thanh 4'},
    {id:'N7-13',w:'pǎo',    file:'1-1-6',key:'pǎo',    note:'Phân biệt b vs p'},
    {id:'N7-14',w:'tīng',   file:'1-1-6',key:'tīng',   note:'t + ing, thanh 1 (bật hơi)'},
    {id:'N7-15',w:'dǐng',   file:'1-1-6',key:'dǐng',   note:'Phân biệt t vs d'},
    {id:'N7-16',w:'pīnyīn', file:'1-1-7',key:'pīnyīn', note:'拼音 — thanh 1 + thanh 1'},
    {id:'N7-17',w:'kāimén', file:'1-1-7',key:'kāimén', note:'开门 — thanh 1 + thanh 2'},
    {id:'N7-18',w:'bēifèn', file:'1-1-7',key:'bēifèn', note:'悲愤 — thanh 1 + thanh 4'},
    {id:'N7-19',w:'wǒmen',  file:'1-1-7',key:'wǒmen',  note:'我们 — thanh 3 + âm nhẹ'},
    {id:'N7-20',w:'nǐmen',  file:'1-1-7',key:'nǐmen',  note:'你们 — thanh 3 + âm nhẹ'},
  ],
};

// ── STATE ──────────────────────────────────────────────────────────────────
let student={name:'',cls:''}, answers={}, recs={}, submitted=false, t0=null;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];

// ── LOGIN ──────────────────────────────────────────────────────────────────
$('#btn-start').onclick=()=>{
  const n=$('#inp-name').value.trim(), c=$('#inp-class').value.trim();
  if(!n||!c){$('#login-err').classList.remove('hidden');return;}
  student={name:n,cls:c}; t0=Date.now();
  build();
  $('#login-screen').classList.remove('active');
  $('#quiz-screen').classList.add('active');
  $('#top-student').textContent=n+' · '+c;
  updateProgress();
};
['#inp-name','#inp-class'].forEach(s=>$(s).addEventListener('input',()=>$('#login-err').classList.add('hidden')));

// ── TABS ───────────────────────────────────────────────────────────────────
$$('.ptab').forEach(b=>{
  b.onclick=()=>{
    $$('.ptab').forEach(x=>x.classList.remove('active')); b.classList.add('active');
    $$('.part').forEach(x=>x.classList.remove('active')); $(`#part-${b.dataset.p}`).classList.add('active');
  };
});

// ── PROGRESS ──────────────────────────────────────────────────────────────
function updateProgress(){
  const total=D.p1.length+D.p2.length+D.p3.length+D.p4.length+D.p5.length+D.p6.length+D.p7.length;
  const done=Object.keys(answers).length+Object.keys(recs).length;
  const pct=total?Math.round(done/total*100):0;
  $('#top-count').textContent=done+'/'+total;
  $('#ring-pct').textContent=pct+'%';
  $('#ring-fill').style.strokeDashoffset=75.4-75.4*pct/100;
  $('#footer-info').innerHTML=`<strong>${done}</strong> / ${total} câu đã trả lời`;
  const maps={1:D.p1,2:D.p2,3:D.p3,4:D.p4,5:D.p5,6:D.p6,7:D.p7};
  $$('.ptab').forEach(b=>{
    const qs=maps[b.dataset.p]||[];
    b.classList.toggle('done',qs.every(q=>b.dataset.p==='7'?!!recs[q.id]:answers[q.id]!==undefined));
  });
}

// ── ELEMENT HELPERS ────────────────────────────────────────────────────────
function el(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e;}
function div(cls,txt){return el('div',cls,txt);}

function makePlayBtn(file, key){
  const b=el('button','btn-play','▶');
  if(file&&key){
    b.onclick=()=>playWord(file,key,b);
  } else {
    b.disabled=true; b.title='Không có file audio cho từ này';
    b.style.opacity='0.4';
  }
  return b;
}

function makeOpts(opts,qid,cb,extraCls=''){
  const w=div('opts '+extraCls);
  opts.forEach(o=>{
    const b=el('button','opt');b.textContent=o;b.dataset.qid=qid;b.dataset.val=o;
    b.onclick=()=>{if(submitted)return;$$(`[data-qid="${qid}"]`).forEach(x=>x.classList.remove('sel'));b.classList.add('sel');cb(o);};
    w.appendChild(b);
  });
  return w;
}

// ── BUILD ──────────────────────────────────────────────────────────────────
function build(){
  buildP1(); buildP2(); buildP3(); buildP4(); buildP5(); buildP6(); buildP7();
}

function buildP1(){
  const g=$('#qg-1');
  D.p1.forEach((q,i)=>{
    const c=div('qcard'); c.id='card-'+q.id;
    c.appendChild(div('qnum','Câu '+(i+1)));
    const ar=div('audio-row');
    ar.appendChild(makePlayBtn(q.file,q.key));
    ar.appendChild(div('audio-hint','Bấm để nghe → chọn phiên âm đúng'));
    c.appendChild(ar);
    c.appendChild(makeOpts(q.opts,q.id,v=>{answers[q.id]=v;c.classList.add('answered');updateProgress();}));
    c.appendChild(div('fb')); c.lastChild.id='fb-'+q.id;
    g.appendChild(c);
  });
}

function buildP2(){
  const g=$('#qg-2');
  const labels=['Thanh 1 — ngang (ā)','Thanh 2 — sắc (á)','Thanh 3 — hỏi (ǎ)','Thanh 4 — nặng (à)'];
  D.p2.forEach((q,i)=>{
    const c=div('qcard'); c.id='card-'+q.id;
    c.appendChild(div('qnum',`Câu ${i+1} · âm gốc: ${q.base}`));
    const ar=div('audio-row');
    ar.appendChild(makePlayBtn(q.file,q.key));
    ar.appendChild(div('audio-hint','Nghe và xác định thanh điệu'));
    c.appendChild(ar);
    const opts=div('opts');
    [1,2,3,4].forEach(t=>{
      const b=el('button','opt tone-opt');b.textContent=labels[t-1];b.dataset.qid=q.id;b.dataset.val=t;
      b.onclick=()=>{if(submitted)return;$$(`[data-qid="${q.id}"]`).forEach(x=>x.classList.remove('sel'));b.classList.add('sel');answers[q.id]=t;c.classList.add('answered');updateProgress();};
      opts.appendChild(b);
    });
    c.appendChild(opts);
    c.appendChild(div('fb')); c.lastChild.id='fb-'+q.id;
    g.appendChild(c);
  });
}

function buildP3(){
  const g=$('#qg-3');
  D.p3.forEach((q,i)=>{
    const c=div('qcard'); c.id='card-'+q.id;
    c.appendChild(div('qnum','Câu '+(i+1)));
    // optional audio
    if(q.file&&q.key){
      const ar=div('audio-row');
      ar.appendChild(makePlayBtn(q.file,q.key));
      ar.appendChild(div('audio-hint','Nghe từ hoàn chỉnh'));
      c.appendChild(ar);
    }
    const pat=div('pattern');
    pat.innerHTML='<span class="pattern-blank">__</span>'+q.pat.replace('__','');
    c.appendChild(pat);
    c.appendChild(makeOpts(q.opts,q.id,v=>{answers[q.id]=v;c.classList.add('answered');updateProgress();}));
    c.appendChild(div('fb')); c.lastChild.id='fb-'+q.id;
    g.appendChild(c);
  });
}

function buildP4(){
  const g=$('#qg-4');
  D.p4.forEach((q,i)=>{
    const c=div('qcard'); c.id='card-'+q.id;
    c.appendChild(div('qnum','Câu '+(i+1)));
    if(q.file&&q.key){
      const ar=div('audio-row');
      ar.appendChild(makePlayBtn(q.file,q.key));
      ar.appendChild(div('audio-hint','Nghe từ hoàn chỉnh'));
      c.appendChild(ar);
    }
    const pat=div('pattern');
    pat.innerHTML=q.pat.replace('__','<span class="pattern-blank">__</span>');
    c.appendChild(pat);
    c.appendChild(makeOpts(q.opts,q.id,v=>{answers[q.id]=v;c.classList.add('answered');updateProgress();}));
    c.appendChild(div('fb')); c.lastChild.id='fb-'+q.id;
    g.appendChild(c);
  });
}

function buildP5(){
  const g=$('#qg-5');
  D.p5.forEach((q,i)=>{
    const c=div('qcard'); c.id='card-'+q.id;
    c.appendChild(div('qnum','Câu '+(i+1)));
    const ar=div('audio-row');
    ar.appendChild(makePlayBtn(q.file,q.key));
    const wl=div('audio-word'); wl.textContent=q.w; ar.appendChild(wl);
    c.appendChild(ar);
    c.appendChild(makeOpts(q.opts,q.id,v=>{answers[q.id]=v;c.classList.add('answered');updateProgress();},'two-col'));
    c.appendChild(div('fb')); c.lastChild.id='fb-'+q.id;
    g.appendChild(c);
  });
}

function buildP6(){
  const g=$('#qg-6');
  D.p6.forEach((q,i)=>{
    const c=div('qcard'); c.id='card-'+q.id;
    c.appendChild(div('qnum','Câu '+(i+1)));
    const ar=div('audio-row');
    ar.appendChild(makePlayBtn(q.file,q.key));
    ar.appendChild(div('audio-hint','Nghe → gõ pinyin'));
    c.appendChild(ar);
    const inp=el('input','py-input');
    inp.type='text'; inp.placeholder='vd: bàn hoặc ban4';
    inp.autocomplete='off'; inp.spellcheck=false; inp.dataset.qid=q.id;
    inp.addEventListener('input',()=>{
      const v=inp.value.trim();
      if(v){answers[q.id]=v;c.classList.add('answered');}
      else{delete answers[q.id];c.classList.remove('answered');}
      updateProgress();
    });
    c.appendChild(inp);
    c.appendChild(div('input-hint','Chấp nhận dấu (bàn) hoặc số (ban4)'));
    c.appendChild(div('fb')); c.lastChild.id='fb-'+q.id;
    g.appendChild(c);
  });
}

function buildP7(){
  const g=$('#qg-7');
  D.p7.forEach((q,i)=>{
    const c=div('rec-card'); c.id='card-'+q.id;
    c.appendChild(div('qnum','Từ '+(i+1)));
    const w=div('rec-word'); w.textContent=q.w; c.appendChild(w);
    c.appendChild(div('input-hint',q.note));
    const btns=div('rec-btns');
    const bSample=el('button','btn-play-rec','▶ Nghe mẫu');
    bSample.onclick=()=>playWord(q.file,q.key,null);
    const bRec=el('button','btn-rec','🎙 Ghi âm');
    const bStop=el('button','btn-stop','■ Dừng'); bStop.disabled=true;
    const bPlay=el('button','btn-play-rec','▶ Nghe lại'); bPlay.disabled=true;
    btns.append(bSample,bRec,bStop,bPlay); c.appendChild(btns);
    const st=div('rec-status','Chưa ghi âm'); c.appendChild(st);
    let mr=null,chunks=[],blob=null,audio=null;
    bRec.onclick=async()=>{
      try{
        const stream=await navigator.mediaDevices.getUserMedia({audio:true});
        chunks=[];mr=new MediaRecorder(stream);
        mr.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
        mr.onstop=()=>{
          blob=new Blob(chunks,{type:'audio/webm'});recs[q.id]=blob;
          audio=new Audio(URL.createObjectURL(blob));bPlay.disabled=false;
          st.textContent='✓ Đã ghi âm';st.className='rec-status ok';
          stream.getTracks().forEach(t=>t.stop());updateProgress();
        };
        mr.start();bRec.classList.add('recording');bRec.disabled=true;bStop.disabled=false;
        st.textContent='🔴 Đang ghi âm...';st.className='rec-status';
      }catch(e){st.textContent='Không truy cập được microphone.';st.className='rec-status err';}
    };
    bStop.onclick=()=>{if(mr&&mr.state!=='inactive')mr.stop();bRec.classList.remove('recording');bRec.disabled=false;bStop.disabled=true;};
    bPlay.onclick=()=>{if(audio){audio.currentTime=0;audio.play();}};
    g.appendChild(c);
  });
}

// ── SUBMIT ─────────────────────────────────────────────────────────────────
$('#btn-submit').onclick=()=>{
  const total=D.p1.length+D.p2.length+D.p3.length+D.p4.length+D.p5.length+D.p6.length;
  const ua=total-Object.keys(answers).length;
  $('#modal-msg').textContent=ua>0?`Còn ${ua} câu chưa trả lời. Vẫn muốn nộp bài?`:'Xác nhận nộp bài?';
  $('#modal').classList.remove('hidden');
};
$('#modal-cancel').onclick=()=>$('#modal').classList.add('hidden');
$('#modal-ok').onclick=()=>{$('#modal').classList.add('hidden');grade();};

// ── GRADE ──────────────────────────────────────────────────────────────────
function grade(){
  submitted=true;
  const g=(data,fn,w)=>{let ok=0;data.forEach(q=>{if(fn(q))ok++;});const pct=data.length?Math.round(ok/data.length*100):0;return{ok,tot:data.length,pct,earned:Math.round(pct/100*w),w};};
  const chk=q=>{const v=(answers[q.id]||'').toLowerCase().trim();return q.accept.map(a=>a.toLowerCase()).includes(v);};
  const sc={
    p1:g(D.p1,q=>answers[q.id]===q.ans,20),
    p2:g(D.p2,q=>answers[q.id]===q.ans,15),
    p3:g(D.p3,q=>answers[q.id]===q.ans,15),
    p4:g(D.p4,q=>answers[q.id]===q.ans,15),
    p5:g(D.p5,q=>answers[q.id]===q.ans,15),
    p6:g(D.p6,chk,15),
    p7:{ok:Object.keys(recs).length,tot:D.p7.length,pct:Math.round(Object.keys(recs).length/D.p7.length*100),earned:Math.round(Object.keys(recs).length/D.p7.length*5),w:5},
  };
  const total=Object.values(sc).reduce((s,v)=>s+v.earned,0);
  const time=Math.round((Date.now()-t0)/1000);
  showFeedback(); showResult(sc,total,time); sendSheets(sc,total,time);
}

function showFeedback(){
  const sets=[
    {data:D.p1,ok:q=>answers[q.id]===q.ans,exp:q=>'Đáp án: '+q.ans},
    {data:D.p2,ok:q=>answers[q.id]===q.ans,exp:q=>'Đáp án: Thanh '+q.ans},
    {data:D.p3,ok:q=>answers[q.id]===q.ans,exp:q=>q.exp},
    {data:D.p4,ok:q=>answers[q.id]===q.ans,exp:q=>q.exp},
    {data:D.p5,ok:q=>answers[q.id]===q.ans,exp:q=>q.exp},
    {data:D.p6,ok:q=>{const v=(answers[q.id]||'').toLowerCase().trim();return q.accept.map(a=>a.toLowerCase()).includes(v);},exp:q=>'Đáp án: '+q.accept[0]},
  ];
  sets.forEach(({data,ok,exp})=>{
    data.forEach(q=>{
      const card=$('#card-'+q.id),fb=$('#fb-'+q.id);if(!card||!fb)return;
      const good=ok(q),ua=answers[q.id];
      card.classList.remove('answered');card.classList.add(good?'correct':'incorrect');
      fb.classList.add('show',good?'right':'wrong');
      fb.textContent=good?'✓ Đúng!':`✗ Sai. ${exp(q)}`;
      $$(`[data-qid="${q.id}"]`).forEach(b=>{
        b.disabled=true;
        const v=b.dataset.val;
        const isA=String(v)===String(q.ans)||(q.accept&&q.accept.map(a=>a.toLowerCase()).includes((v||'').toLowerCase()));
        if(isA)b.classList.add('show-right');
        if(v==ua&&!isA)b.classList.add('show-wrong');
      });
      const inp=$(`input[data-qid="${q.id}"]`);
      if(inp){inp.disabled=true;inp.classList.add(good?'right':'wrong');}
    });
  });
}

function showResult(sc,total,time){
  const em={90:'🏆',80:'⭐',70:'👍',60:'✅',0:'📚'};
  const co={90:'Xuất sắc! Bạn nắm vững phiên âm cơ bản rồi!',80:'Rất tốt! Luyện thêm một chút nữa.',70:'Khá! Ôn lại các cặp âm dễ nhầm nhé.',60:'Đạt! Nghe lại file MP3 và luyện tập thêm.',0:'Cố gắng hơn nhé! Nghe và đọc lại nhiều lần.'};
  let emoji='📚',comment='Cố gắng thêm!';
  for(const[k,v]of Object.entries(em).sort((a,b)=>b[0]-a[0])){if(total>=+k){emoji=v;break;}}
  for(const[k,v]of Object.entries(co).sort((a,b)=>b[0]-a[0])){if(total>=+k){comment=v;break;}}
  $('#res-emoji').textContent=emoji;
  $('#res-score').textContent=total;
  $('#res-meta').textContent=`${student.name} · Lớp: ${student.cls} · ${Math.floor(time/60)}p${time%60}s`;
  $('#res-comment').textContent=comment;
  setTimeout(()=>{$('#donut-arc').style.strokeDashoffset=301.6-301.6*total/100;},100);
  const labels=['P1 Nghe-chọn từ','P2 Thanh điệu','P3 Thanh mẫu','P4 Vận mẫu','P5 Phân biệt âm','P6 Nhập phiên âm','P7 Ghi âm'];
  const sv=[sc.p1,sc.p2,sc.p3,sc.p4,sc.p5,sc.p6,sc.p7];
  const bars=$('#part-bars');bars.innerHTML='';
  sv.forEach((s,i)=>{
    const r=div('pbar-row');
    r.innerHTML=`<span class="pbar-lbl">${labels[i]}</span><div class="pbar-track"><div class="pbar-fill" style="width:0%" data-p="${s.pct}"></div></div><span class="pbar-val">${s.ok}/${s.tot}</span>`;
    bars.appendChild(r);
  });
  setTimeout(()=>$$('.pbar-fill').forEach(b=>b.style.width=b.dataset.p+'%'),200);
  $('#quiz-screen').classList.remove('active');
  $('#result-screen').classList.add('active');
}

$('#btn-answers').onclick=()=>{buildAnswers();$('#result-screen').classList.remove('active');$('#answer-screen').classList.add('active');};
$('#btn-back-result').onclick=()=>{$('#answer-screen').classList.remove('active');$('#result-screen').classList.add('active');};

function buildAnswers(){
  const body=$('#ans-body');body.innerHTML='';
  const secs=[
    {title:'Phần 1 — Nghe và chọn từ đúng',data:D.p1,ql:(q,i)=>`Câu ${i+1}`,cs:q=>q.ans,us:q=>answers[q.id]||'—',ok:q=>answers[q.id]===q.ans,ex:()=>''},
    {title:'Phần 2 — Nghe và chọn thanh điệu',data:D.p2,ql:(q,i)=>`Câu ${i+1}: ${q.base}`,cs:q=>'Thanh '+q.ans,us:q=>answers[q.id]?'Thanh '+answers[q.id]:'—',ok:q=>answers[q.id]===q.ans,ex:()=>''},
    {title:'Phần 3 — Chọn thanh mẫu',data:D.p3,ql:(q,i)=>`Câu ${i+1}: ${q.pat}`,cs:q=>q.ans+' → '+q.full,us:q=>answers[q.id]||'—',ok:q=>answers[q.id]===q.ans,ex:q=>q.exp},
    {title:'Phần 4 — Chọn vận mẫu',data:D.p4,ql:(q,i)=>`Câu ${i+1}: ${q.pat}`,cs:q=>q.ans+' → '+q.full,us:q=>answers[q.id]||'—',ok:q=>answers[q.id]===q.ans,ex:q=>q.exp},
    {title:'Phần 5 — Phân biệt âm',data:D.p5,ql:(q,i)=>`Câu ${i+1}: ${q.w}`,cs:q=>q.ans,us:q=>answers[q.id]||'—',ok:q=>answers[q.id]===q.ans,ex:q=>q.exp},
    {title:'Phần 6 — Nhập phiên âm',data:D.p6,ql:(q,i)=>`Câu ${i+1}`,cs:q=>q.accept[0],us:q=>answers[q.id]||'—',ok:q=>{const v=(answers[q.id]||'').toLowerCase().trim();return q.accept.map(a=>a.toLowerCase()).includes(v);},ex:()=>''},
  ];
  secs.forEach(s=>{
    const sec=div('ans-section');
    const t=div('ans-sec-title');t.textContent=s.title;sec.appendChild(t);
    s.data.forEach((q,i)=>{
      const good=s.ok(q);
      const item=div('ans-item '+(good?'ok':'bad'));
      item.innerHTML=`<div class="ans-q">${s.ql(q,i)}</div>
        <div class="ans-your">Bạn chọn: <span class="py">${s.us(q)}</span></div>
        <div class="ans-correct">✓ Đáp án: <span class="py">${s.cs(q)}</span></div>
        ${s.ex(q)?`<div class="ans-exp">${s.ex(q)}</div>`:''}`;
      sec.appendChild(item);
    });
    body.appendChild(sec);
  });
  const s7=div('ans-section');
  s7.innerHTML=`<div class="ans-sec-title">Phần 7 — Ghi âm</div><div class="ans-item ok"><div class="ans-q">Đã ghi âm: ${Object.keys(recs).length}/${D.p7.length} từ. Giáo viên sẽ nghe và đánh giá.</div></div>`;
  body.appendChild(s7);
}

$('#btn-retry').onclick=()=>{
  answers={};recs={};submitted=false;t0=Date.now();
  $$('.qcard').forEach(c=>{c.className='qcard';$$('.fb',c).forEach(f=>{f.className='fb';f.textContent='';});$$('.opt',c).forEach(b=>{b.className='opt';b.disabled=false;});$$('input.py-input',c).forEach(i=>{i.value='';i.disabled=false;i.className='py-input';});});
  $$('.ptab').forEach(b=>b.classList.remove('done'));$$('.ptab')[0].click();
  $('#result-screen').classList.remove('active');$('#quiz-screen').classList.add('active');updateProgress();
};

function sendSheets(sc,total,time){
  const URL='YOUR_APPS_SCRIPT_URL_HERE';if(URL.includes('YOUR_'))return;
  fetch(URL,{method:'POST',mode:'no-cors',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:student.name,class:student.cls,submitted:new Date().toISOString(),totalPct:total,timeSeconds:time,p1:sc.p1.pct,p2:sc.p2.pct,p3:sc.p3.pct,p4:sc.p4.pct,p5:sc.p5.pct,p6:sc.p6.pct,p7:sc.p7.pct,p1d:`${sc.p1.ok}/${sc.p1.tot}`,p2d:`${sc.p2.ok}/${sc.p2.tot}`,p3d:`${sc.p3.ok}/${sc.p3.tot}`,p4d:`${sc.p4.ok}/${sc.p4.tot}`,p5d:`${sc.p5.ok}/${sc.p5.tot}`,p6d:`${sc.p6.ok}/${sc.p6.tot}`,p7d:`${sc.p7.ok}/${sc.p7.tot}`})}).catch(e=>console.warn(e));
}

updateProgress();
