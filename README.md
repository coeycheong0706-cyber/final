# 價格拉桿測試：三個版本

論文研究用的模擬原型。流程：啟動頁 → 首頁（按「住宿」）→ 住宿頁（按「篩選」）→ 篩選頁（拖拉桿）→ 顯示結果。

| 檔案 | 版本 | 刻度 |
|---|---|---|
| `index.html` | 入口頁，可以選三個版本 | – |
| `version1.html` | 左側直向 | 常用價位加長 |
| `version2.html` | 橫向，價格在上方 | 常用價位加長 |
| `version3.html` | 現況對照組，橫向 | 平均分配 |

三個版本共用 `style.css`、`price-slider.js`、`app.js`、`icons.js`，只有拉桿不同，拉桿長度都是 313px。

## 怎麼打開
點兩下 `index.html`，或在 VS Code 用 Live Server 打開。

## 想改什麼，改哪個檔案
| 想改的東西 | 檔案 |
|---|---|
| 價格範圍、起始價格、刻度、每次跳多少錢 | `price-slider.js` 最上面的 `SLIDER` |
| 篩選選項 | `app.js` 最上面的 `OPTIONS` |
| 顏色 | `style.css` 最上面的 `:root` |
| 圖示 | `icons.js` |
| 畫面上的文字 | 三個 `version…html` 都要改，才會一致 |

房間數量是用搜尋結果截圖的長條圖估算的，不是真實數字。
