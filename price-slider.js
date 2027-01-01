// 三個版本共用這個檔案，版本由各 HTML 的 <body data-version="1"> 決定
// 1 = 左側直向、2 = 橫向（價格在上方）、3 = 現況對照組（橫向、平均分配）
const VERSION = Number(document.body.dataset.version);
const CURRENT = VERSION === 3;
const VERTICAL = VERSION === 1;

// 想調整設計，先改這一段設定就好
const SLIDER = {
  max: 4150,                 // 最高價，拖到頂會顯示 HK$4,150+
  start: [0, 1000],          // 一開始的最低價、最高價
  minGap: 50,                // 兩個圓鈕至少相差多少錢
  // 刻度：[價格, 在拉桿上的位置 0～1]。HK$350–1,150 佔 60%，所以常用價位比較好選
  // 版本 3 照現況平均分配
  scale: CURRENT ? [[0, 0], [4150, 1]] : [[0, 0], [350, 0.2], [1150, 0.8], [4150, 1]],
  step: price => (price < 1150 ? 10 : 50),   // 每次跳多少錢
  totalRooms: 7100,          // 篩選頁顯示的總房數
  // 每個價位的房間數量比例（由東京搜尋結果截圖的長條圖估算，不是真實數字）
  bars: [20,75,144,241,264,233,125,115,73,50,67,44,22,28,30,28,42,18,10,18,14,8,14,12,12,6,16,10,8,6]
};

function createPriceSlider(box, onChange) {
  const W = 357, LENGTH = 313;                        // 三個版本的拉桿長度相同
  const H = VERTICAL ? 395 : CURRENT ? 212 : 318;
  const X = 62, BOTTOM = 353;                         // 直向：拉桿的水平位置、最底端
  const LEFT = 22, Y = CURRENT ? 112 : 246;           // 橫向：拉桿最左端、垂直位置
  const BLUE = '#2f6bff', DARK = '#16181d', GREY = '#b8c0cc', TEXT = '#5b616e';
  const barWidth = SLIDER.max / SLIDER.bars.length;
  const allBars = SLIDER.bars.reduce((a, b) => a + b);
  let value = [...SLIDER.start];

  box.className = `price-slider version${VERSION}`;
  const direction = VERTICAL ? 'vertical' : 'horizontal';
  box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true"></svg>
    <div class="knob low" tabindex="0" role="slider" aria-label="最低價" aria-orientation="${direction}" aria-valuemin="0" aria-valuemax="${SLIDER.max}"></div>
    <div class="knob high" tabindex="0" role="slider" aria-label="最高價" aria-orientation="${direction}" aria-valuemin="0" aria-valuemax="${SLIDER.max}"></div>`;
  const svg = box.querySelector('svg'), knobs = [...box.querySelectorAll('.knob')];

  // 價格和位置互相換算
  const convert = (v, from, to) => {
    const s = SLIDER.scale;
    let i = 1;
    while (i < s.length - 1 && v > s[i][from]) i++;
    const a = s[i - 1], b = s[i];
    return a[to] + (v - a[from]) / (b[from] - a[from]) * (b[to] - a[to]);
  };
  const toY = price => BOTTOM - convert(price, 0, 1) * LENGTH;
  const toX = price => LEFT + convert(price, 0, 1) * LENGTH;
  const along = price => (VERTICAL ? toY(price) : toX(price));
  const toPrice = p => convert(Math.max(0, Math.min(1, VERTICAL ? (BOTTOM - p) / LENGTH : (p - LEFT) / LENGTH)), 1, 0);
  const money = p => 'HK$' + p.toLocaleString('en-US') + (p >= SLIDER.max ? '+' : '');

  const rooms = () => Math.round(SLIDER.totalRooms * SLIDER.bars.reduce((sum, n, i) => {
    const inside = Math.min(value[1], (i + 1) * barWidth) - Math.max(value[0], i * barWidth);
    return sum + n * Math.max(0, inside) / barWidth;
  }, 0) / allBars);
  const priceText = () => value[0] > 0 ? `${money(value[0])} – ${money(value[1])}`
    : value[1] >= SLIDER.max ? '不限價格' : `${money(value[1])} 以下`;

  const rect = (x, y, w, h, r, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
  const text = (s, x, y, size, fill, anchor, weight = 400) => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`;

  const inRange = i => (i + 0.5) * barWidth >= value[0] && (i + 0.5) * barWidth <= value[1];
  const tick = p => p.toLocaleString('en-US') + (p === SLIDER.max ? '+' : '');

  // 版本 1：左側直向
  function drawVertical() {
    const [low, high] = value.map(toY);
    let out = SLIDER.bars.map((n, i) => {
      const y1 = toY((i + 1) * barWidth), y0 = toY(i * barWidth);
      const h = Math.max(1, y0 - y1 - 2);
      return rect(X + 22, y1 + 1, Math.max(2, n / 264 * 100), h, Math.min(2, h / 2), inRange(i) ? BLUE : GREY);
    }).join('');
    out += rect(X - 2, BOTTOM - LENGTH, 4, LENGTH, 2, GREY) + rect(X - 2.5, high, 5, low - high, 2, BLUE);
    [0, 350, 1150, SLIDER.max].forEach(p => {
      out += text(tick(p), X - 24, toY(p) + 4, 11.5, TEXT, 'end');
    });
    // 價格標籤跟著最高價圓鈕移動；太靠近時會自動避開最低價文字
    let labelY = Math.max(30, high), lowY = low;
    if (lowY - labelY < 48) { lowY = Math.min(386, labelY + 48); labelY = lowY - 48; }
    out += `<path d="M192 ${labelY}H227" stroke="${BLUE}"/>` + rect(227, labelY - 29, 130, 58, 8, BLUE);
    out += text('最高', 292, labelY - 10, 12, '#fff', 'middle') + text(money(value[1]), 292, labelY + 16, 21, '#fff', 'middle', 500);
    out += text('最低 ' + money(value[0]), 292, lowY + 5, 13, TEXT, 'middle');
    return out;
  }

  // 版本 2：橫向，價格標籤在長條圖上方，手指不會蓋住
  function drawHorizontal() {
    const [low, high] = value.map(toX);
    const labelX = Math.max(66, Math.min(W - 66, high));
    let out = SLIDER.bars.map((n, i) => {
      const x0 = toX(i * barWidth), w = Math.max(1, toX((i + 1) * barWidth) - x0 - 2), h = Math.max(2, n / 264 * 150);
      return rect(x0 + 1, Y - 22 - h, w, h, Math.min(2, w / 2), inRange(i) ? BLUE : GREY);
    }).join('');
    out += rect(LEFT, Y - 2, LENGTH, 4, 2, GREY) + rect(low, Y - 2.5, high - low, 5, 2, BLUE);
    [0, 350, 1150, SLIDER.max].forEach(p => { out += text(tick(p), toX(p), Y + 34, 11.5, TEXT, 'middle'); });
    out += `<path d="M${high} ${Y - 18}V70L${labelX} 58" fill="none" stroke="${BLUE}"/>` + rect(labelX - 65, 2, 130, 58, 8, BLUE);
    out += text('最高', labelX, 21, 12, '#fff', 'middle') + text(money(value[1]), labelX, 47, 21, '#fff', 'middle', 500);
    return out + text('最低 ' + money(value[0]), 8, Y + 62, 13, TEXT, 'start');
  }

  // 版本 3：現況，兩個圓鈕一樣大，價格在下方固定的欄位
  function drawCurrent() {
    const [low, high] = value.map(toX);
    let out = SLIDER.bars.map((n, i) => {
      const x0 = toX(i * barWidth), w = toX((i + 1) * barWidth) - x0 - 5, h = Math.max(2, n / 264 * 88);
      return rect(x0 + 2.5, Y - 6 - h, w, h, 2, inRange(i) ? DARK : GREY);
    }).join('');
    out += rect(LEFT, Y - 2, LENGTH, 4, 2, GREY) + rect(low, Y - 2.5, high - low, 5, 2, DARK) + rect(166, 182, 25, 1.5, 0, GREY);
    [[0, '最低', value[0]], [203, '最高', value[1]]].forEach(([x, name, p]) => {
      out += `<rect x="${x + 0.5}" y="160" width="153" height="45" rx="4" fill="#fff" stroke="${GREY}"/>` + rect(x + 8, 156, 32, 8, 0, '#fff');
      out += text(name, x + 12, 164, 11.5, TEXT, 'start') + text(money(p), x + 13, 189, 16, DARK, 'start');
    });
    return out;
  }

  function draw() {
    svg.innerHTML = VERTICAL ? drawVertical() : CURRENT ? drawCurrent() : drawHorizontal();
    knobs.forEach((k, i) => {
      k.style.left = (VERTICAL ? X : toX(value[i])) / W * 100 + '%';
      k.style.top = (VERTICAL ? toY(value[i]) : Y) / H * 100 + '%';
      k.setAttribute('aria-valuenow', value[i]);
      k.setAttribute('aria-valuetext', money(value[i]));
    });
    onChange({ low: value[0], high: value[1], text: priceText(), rooms: rooms() });
  }

  function set(i, price) {
    const s = SLIDER.step(price);
    price = Math.max(0, Math.min(SLIDER.max, Math.round(price / s) * s));
    value[i] = i ? Math.max(price, value[0] + SLIDER.minGap) : Math.min(price, value[1] - SLIDER.minGap);
    draw();
  }

  knobs.forEach((knob, i) => {
    let grab = null;   // 手指按下時和圓鈕中心的距離，避免一按就跳動
    const pointer = e => {
      const r = box.getBoundingClientRect();
      return VERTICAL ? (e.clientY - r.top) / r.height * H : (e.clientX - r.left) / r.width * W;
    };
    knob.addEventListener('pointerdown', e => {
      e.preventDefault();
      grab = along(value[i]) - pointer(e);
      knob.setPointerCapture(e.pointerId);
      knob.focus({ preventScroll: true });
      knobs.forEach(k => { k.style.zIndex = k === knob ? 2 : 1; });
    });
    knob.addEventListener('pointermove', e => { if (grab !== null) set(i, toPrice(pointer(e) + grab)); });
    ['pointerup', 'pointercancel'].forEach(t => knob.addEventListener(t, () => { grab = null; }));
    knob.addEventListener('keydown', e => {
      const d = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[e.key];
      if (d) { e.preventDefault(); set(i, value[i] + d * SLIDER.step(value[i] + d)); }
    });
  });

  draw();
  return {
    reset() { value = [...SLIDER.start]; draw(); },
    clear() { value = [0, SLIDER.max]; draw(); }
  };
}
