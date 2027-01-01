// 篩選選項：[名稱, 數量, 說明, 圖示]。要增減選項改這裡就好
const OPTIONS = {
  popular: [['民宿及公寓', '5300+'], ['酒店', '1300+'], ['非常好 9+', '2900+', '根據住客評價'], ['★★★★', '800+'], ['2 年內', '1600+', '最近開業或已翻新'], ['包括早餐', '800+'], ['免費取消', '1300+'], ['溫泉', '61'], ['≥ 25㎡', ''], ['禁煙房', '6100+']],
  stars: [['奢華酒店', '4', '', 'silver'], ['尊貴奢華酒店', '17', '', 'golden'], ['★★★★★', '100+'], ['★★★★', '800+'], ['★★★', '4500+'], ['★★', '1600+']],
  rating: [['非常好 9+', '2900+'], ['很好 8+', '4900+'], ['好 7+', '5600+'], ['愉快 6+', '5900+']]
};
const $ = id => document.getElementById(id);

for (const [id, list] of Object.entries(OPTIONS)) {
  $(id).innerHTML = list.map(([name, count, note, gem]) => {
    const star = name[0] === '★';
    return `<label class="option"><input type="checkbox" value="${star ? name.length + ' 星' : name}">
      <span${star ? ` class="star" aria-label="${name.length} 星"` : ''}>${gem ? `<i class="gem ${gem}"></i>` : ''}${name}${note ? `<small>${note}</small>` : ''}</span><em>${count}</em></label>`;
  }).join('');
}

// 拉桿改變時，更新文字和按鈕
let price;
const hundreds = n => (n >= 100 ? Math.floor(n / 100) * 100 : n);
const slider = createPriceSlider($('priceSlider'), p => {
  price = p;
  $('priceText').textContent = p.text;
  $('roomText').textContent = `約 ${hundreds(p.rooms).toLocaleString('en-US')} 間`;
  $('apply').textContent = `顯示結果 (${hundreds(p.rooms)}${p.rooms >= 100 ? '+' : ''})`;
});
const checks = () => [...document.querySelectorAll('.option input')];

// 換頁：網址的 #home、#stay… 對應畫面，手機的「上一頁」也能用
const SCREENS = ['splash', 'home', 'stay', 'filter', 'result'];
let timer;
function route() {
  clearTimeout(timer);
  const name = SCREENS.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'splash';
  SCREENS.forEach(s => { $(s).hidden = s !== name; });
  if (name === 'splash') timer = setTimeout(() => location.replace('#home'), 1500);
  if (name === 'result') {
    const picked = checks().filter(c => c.checked).map(c => c.value);
    $('resultPrice').textContent = price.text;
    $('resultRooms').textContent = $('roomText').textContent;
    $('resultOptions').textContent = picked.length ? '其他條件：' + picked.join('、') : '沒有勾選其他條件';
  }
}
addEventListener('hashchange', route);

$('apply').onclick = () => { location.hash = 'result'; };
$('clear').onclick = () => { checks().forEach(c => { c.checked = false; }); slider.clear(); };
$('restart').onclick = () => {
  checks().forEach(c => { c.checked = false; });
  slider.reset();
  location.hash = 'splash';
  $('filterScroll').scrollTop = 0;
};
route();
