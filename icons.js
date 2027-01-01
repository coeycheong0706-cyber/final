// 圖示：HTML 寫 data-icon="名稱"，這裡會自動放進對應的線條圖示
const ICONS = {
  bed: '<path d="M3 6v13M3 16h18v3M21 16v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="11.5" r="2"/>',
  plane: '<path d="M21 3 3 10.5l6.5 3L13 20zM9.5 13.5 21 3"/>',
  combo: '<path d="M3 21V9h9v12M12 13h8v8M2 21h20M6 13h3M6 17h3M15.500 17h1M13 6l8-3"/>',
  train: '<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M9 14h.01M15 14h.01M8 17l-2 4M16 17l2 4"/>',
  house: '<path d="M3 11 12 4l9 7M5.500 9.500V20h13V9.500M10 20v-6h4v6"/>',
  ticket: '<path d="M3 7h18v3.500a1.500 1.500 0 0 0 0 3V17H3v-3.500a1.500 1.500 0 0 0 0-3zM14 7v10"/>',
  car: '<path d="M3 17v-5l2-5h14l2 5v5zM3 12h18M6 17v2M18 17v2M7 14.500h.01M17 14.500h.01"/>',
  flag: '<path d="M6 21V4h12l-3 4 3 4H6"/>',
  down: '<circle cx="12" cy="12" r="9"/><path d="m8 10.500 4 4 4-4"/>',
  gift: '<path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7C9 7 7 6 7 4.500S11 3 12 7c1-4 5-4 5-2.500S15 7 12 7"/>',
  calendar: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4M8 14h3"/>',
  route: '<circle cx="6" cy="18" r="2.500"/><circle cx="18" cy="6" r="2.500"/><path d="M8.500 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.500"/>',
  trend: '<path d="m3 17 6-6 4 4 8-8M15 7h6v6"/>',
  medal: '<circle cx="12" cy="9" r="6"/><path d="m8.500 14-1.500 7 5-3 5 3-1.500-7"/>',
  chat: '<path d="M4 5h16v11H10l-4 4v-4H4z"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21"/>',
  search: '<circle cx="11" cy="11" r="6.500"/><path d="m16 16 5 5"/>',
  pin: '<path d="M12 21s-7-6.500-7-11.500a7 7 0 0 1 14 0C19 14.500 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m3 17 5-5 4 4 3-3 6 5"/><circle cx="16" cy="9" r="1.500"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  people: '<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20a6.500 6.500 0 0 1 13 0M16 5a3.500 3.500 0 0 1 0 6.500M18 14a6.500 6.500 0 0 1 3.500 6"/>',
  bag: '<rect x="4" y="8" width="16" height="12" rx="2"/><path d="M9 8V4h6v4M4 13h16"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  back: '<path d="m15 4-8 8 8 8"/>',
  more: '<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3"/>',
  close: '<path d="m5 5 14 14M19 5 5 19"/>',
  filter: '<path d="M10 7h11M3 17h11"/><circle cx="6.500" cy="7" r="3"/><circle cx="17.500" cy="17" r="3"/>',
  heart: '<path d="M12 20S3.500 14.500 3.500 8.700A4.700 4.700 0 0 1 12 6a4.700 4.700 0 0 1 8.500 2.700C20.500 14.500 12 20 12 20z"/>',
  order: '<path d="M5 5h14v16H5zM9 3v4M15 3v4M9 12h6M9 16h4"/>',
  discount: '<path d="M12 3h9v9l-9 9-9-9z"/><circle cx="16.500" cy="7.500" r="1.200"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.500 2"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.500M12 7.500h.01"/>'
};
document.querySelectorAll('[data-icon]').forEach(el => {
  el.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[el.dataset.icon]}</svg>`;
});
