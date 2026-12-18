# A115510354_AI_Version

《逃離塔科夫》Escape from Tarkov 非官方粉絲介紹頁（課堂練習）。

這是 [A115510354_FINAL](https://github.com/Izayoi916/A115510354_FINAL) 的 AI 修改版：
原始 repository 保持不動，修改後的檔案放在這個新的 repository。
原始站：https://izayoi916.github.io/A115510354_FINAL/

## 檔案結構

```text
.
├── index.html        # 首頁：介紹、故事、核心玩法、陣營、主要地圖、武器類型（可篩選）、商人、FAQ、新手生存守則、預告片
├── guide.html        # 新手指南：開局流程、裝備選擇、撤離教學、醫療基礎、常見新手錯誤
├── shop.html         # 遊戲版本：Standard／Edge of Darkness／The Unheard 與版本比較表
├── contact.html      # 聯絡資訊、資料來源與聲明
├── js/
│   └── main.js       # 武器分類篩選、捲動淡入動畫、回到頂部按鈕
└── css/
    ├── style.css     # 合併原 style.css + style1.css 後整理的主樣式
    └── style2.css    # footer 樣式（沿用原檔，僅改字型路徑）
```

## 改了什麼

### 三頁共通

- `lang="zh-Hant"`，補上 `meta viewport` 與各頁 `meta description`。
- 標題統一為「逃離塔科夫 Escape from Tarkov｜首頁／新手指南／遊戲版本／聯絡」。
- 導覽列新增「新手指南」連結；首頁下拉選單新增主要地圖／武器類型／商人／常見問題錨點。
- 導覽列 active 狀態修正到各頁本身；「商品」改稱「遊戲版本」。
- 移除無功能的 Search 表單，改為連到官方網站的按鈕。
- 圖片補上有意義的 `alt`；外部連結加上 `target="_blank" rel="noopener"`。
- Bootstrap CSS 改用 jsDelivr CDN（`bootstrap@5.1.1`，與原本的 JS 版本一致），
  不再複製 `bootstrap.min.css` 進 repo。
- 移除原本的 `js/snippet.js` 與 footer 裡 `document.write` 顯示年份的 inline script，
  年份改為靜態文字。

### index.html

- 保留「介紹」與「故事」原文要點。
- 刪除與主題無關的活動資訊表（原範本的日期／時間／地點／交通與地圖嵌入），
  換成遊戲資訊表：開發商、類型、平台、模式、核心玩法。
- 新增「核心玩法」卡片區（搜刮與撤離、分區醫療、槍械改裝、高風險高回報）。
- 新增「主要陣營」區（BEAR、USEC、Scav）。
- 新增「新手生存守則」清單。
- 新增「主要地圖」卡片：Customs 海關、Factory 工廠、Woods 森林、Shoreline 海岸線、
  Interchange 立交橋、Reserve 儲備站，含難度標示與特色簡述。
- 新增「武器類型」卡片與分類篩選（全部／自動武器／精準射擊／近距離，vanilla JS 篩選）。
- 新增「商人」簡介：Prapor、Therapist、Skier、Peacekeeper、Mechanic、Ragman、Jaeger、Fence。
- 新增 FAQ 摺疊問答（Bootstrap accordion）：新手地圖、陣亡裝備、Scav 模式、保險、
  PvE／PvP 差別、電腦配備（以官網為準）。
- 輪播圖加上 caption；預告片保留 YouTube 連結，影片加上 poster 與響應式容器。
- 修正原本寫錯的欄位 class。

### shop.html

- 導覽與頁面改稱「遊戲版本」；下拉選單連結改為 `index.html#a1`、`index.html#a2` 等錨點。
- 三個版本（Standard、Edge of Darkness、The Unheard）內容保留，整理成卡片與清單，
  `alt` 改為正確的版本名稱。
- 按鈕統一為「前往官網購買」，連到 https://www.escapefromtarkov.com/preorder-page 。
- 加註：「價格僅供課堂展示，實際售價與版本內容以官方網站為準。」
- 新增三版本比較表（倉庫大小、安全容器、初始裝備／聲望、PvE、競技場、季票、
  團隊經驗加成等；不確定處標示「依官網為準」）。
- 移除寫死的 inline `width` 與 inline 文字顏色，改由 CSS 控制。

### guide.html（新增頁面）

- 「新手指南」頁：開局流程（選陣營→配裝→進圖→搜刮→撤離）、裝備選擇建議、
  撤離教學、醫療基礎表、常見新手錯誤。
- 版型、導覽列與 footer 與其他頁一致，active 狀態為「新手指南」。

### 互動效果（js/main.js）

- 武器分類篩選按鈕（vanilla JS）。
- 捲動淡入動畫（IntersectionObserver + CSS class，尊重 `prefers-reduced-motion`；
  無 JS 時內容正常顯示）。
- 卡片 hover 加強（上浮＋金色邊框與陰影）。
- 回到頂部按鈕（捲動後顯示，平滑捲動回頂部）。

### contact.html

- 下拉選單連結改為 `index.html#a1`／`index.html#a2`，active 改到「聯絡」。
- 保留原地址與電話，電話改為 `tel:` 連結。
- 新增「資料來源與聲明」：本站為課堂練習的非官方粉絲介紹頁、
  遊戲商標屬 Battlestate Games、附官方網站連結。

### CSS

- 原 `style.css` 與 `style1.css` 合併整理成單一 `css/style.css`，三頁都只載入它與 `style2.css`。
- 塔科夫風配色：深灰黑、軍綠、卡其／暗金、鏽紅點綴。
- 表格改為深色風（移除原本的亮藍色表頭）。
- 新增卡片 hover、標題字距、響應式影片、輪播 caption 樣式與手機版調整。
- `style2.css` 保留 footer 樣式，字型路徑改為原始站絕對 URL（見下）。

## 素材引用方式（重要）

這個 repo **只放文字檔**，沒有複製圖片、影片、字型等二進位素材。
所有圖片、影片與字型都引用原始站的絕對 URL，例如：

```html
<img src="https://izayoi916.github.io/A115510354_FINAL/pictures/logo.png" alt="逃離塔科夫網站標誌" />
```

```css
src: url(https://izayoi916.github.io/A115510354_FINAL/fonts/poppins-400-latin.woff2) format('woff2');
```

原因：避免在新 repo 重複存放大型二進位檔，也讓修改版可以直接預覽；
代價是原始站（A115510354_FINAL 的 GitHub Pages）必須保持上線，素材才會顯示。

### 如何改回本地素材

1. 把原始 repo 的 `pictures/`、`images/`、`video/`、`fonts/` 資料夾複製到這個 repo 根目錄。
2. 把 HTML／CSS 裡的 `https://izayoi916.github.io/A115510354_FINAL/` 前綴全部移除，
   改回相對路徑（例如 `pictures/logo.png`、`video/videoplayback.mp4`）。
3. `css/style2.css` 裡的字型路徑改回 `../fonts/poppins-400-latin.woff2` 這種相對寫法。
4. Bootstrap 若想離線使用，可把 `bootstrap.min.css` 放回 `css/` 並改回本地連結。

## 啟用 GitHub Pages

1. 進入這個 repository 的 **Settings**。
2. 左側選 **Pages**。
3. **Build and deployment → Source** 選 **Deploy from a branch**。
4. Branch 選 `main`、資料夾選 `/ (root)`，按 **Save**。
5. 等待部署完成後，網址會是 `https://izayoi916.github.io/A115510354_AI_Version/`。

## 聲明

本站為課堂練習的非官方粉絲介紹頁。《逃離塔科夫》Escape from Tarkov 的遊戲名稱、
商標與相關素材權利均屬 Battlestate Games 所有。官方網站：https://www.escapefromtarkov.com/
