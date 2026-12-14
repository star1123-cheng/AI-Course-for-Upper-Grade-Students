# 🤖 高年級 AI 探險學院｜Gemini × NotebookLM 12 堂課互動教學網站

專為**國小五、六年級（資訊操作起點普遍較低）**與**Google Workspace for Education 教育免費版帳號**打造的零建置純靜態互動教學網站。參考 `vibe-coding-game-lab` 實戰架構，支援直接開啟、搭配 **Google Classroom（文字／圖片）** 堂堂繳交，亦可選配 **Google 試算表後端（GAS）** 實現 12 堂課跨電腦同步！

---

## 一、 核心設計特色

1. **雙軌任務不卡關**：每堂課拆分為 **🟢 一般任務（3 顆必拿星｜複製填空即可過關）** 與 **🌟 進階任務（1 顆金色挑戰星｜加分探索）**。
2. **堂堂有 Google Classroom 成果繳交站**：
   * **交文字**：自動整合學生代號與作答內容，按一下 **「📋 一鍵複製 Classroom 繳交文字」** 直接貼上。
   * **交圖片**：內建原生 Canvas **「🖼️ 下載本課成果小卡 (.png)」**（第 12 堂升級為 **🏆 AI 素養結業證書 PNG**），並附 `Win + Shift + S` 3 秒截圖小抄。
3. **國小校園個資零外洩**：頂部身分列僅輸入 **年級、班級、座號、4 碼暗號**，全程不蒐集真實姓名與照片；內建共用電腦防誤蓋提醒。
4. **教師投影預覽模式（`#admin`）**：在 `index.html` 或任一課 `lessons/L01.html` 後加上 `#admin`，自動帶入示範身分並展開所有作答區。

---

## 二、 專案架構

```text
ai-explorer-lab/
├── .gitignore                 # 防護憑證與 .clasprc.json 誤傳
├── index.html                 # 12 堂課地圖首頁（4 單元篩選、工具傳送門、共用身分列）
├── shared/
│   ├── config.js              # ★ 老師只需改這 1 檔：填入 Classroom 連結與選配 GAS_URL
│   ├── theme.css              # 三色單元設計系統（Gemini藍／NBLM青／專題橘）＋A4 列印
│   ├── engine.js              # 核心引擎（雙軌集星、防誤蓋、GAS 同步、PNG 成果卡產生器）
│   ├── lesson-renderer.js     # 單課 5 步驟互動渲染器（Zero-XSS）
│   ├── data-u1.js ~ u4.js     # 4 單元 12 堂課完整互動教材資料
│   └── watermark.js           # 角落作者浮水印
├── lessons/
│   └── L01.html ~ L12.html    # 12 個獨立單節課互動網頁
└── gas-backend/
    ├── appsscript.json        # 最小權限設定檔（僅限 spreadsheets.currentonly，UTF-8 無 BOM）
    └── Code.gs                # 自動建立 13 張工作表（總覽＋L01~L12）、PIN 雜湊、LockService
```

---

## 三、 本機預覽與上線前檢查

### 1. 本機直接測試（免安裝套件）
* 直接用 Chrome / Edge 開啟 `index.html` 即可試玩全站 12 堂課、複製指令與下載 PNG 成果小卡！
* 建議在網址列後方加上 `#admin`（例如 `lessons/L01.html#admin`）體驗教師投影示範模式。

### 2. 設定班級 Google Classroom 連結（推薦）
打開 [shared/config.js](shared/config.js)，將 `LINKS.classroom` 改成您班級專屬的 Google Classroom 網址，學生點「🏫 開啟 Google Classroom 繳交」就能直達您的班級！

### 3. 選配：連接 Google 試算表後端（GAS）
若希望同時在 Google 試算表追蹤全班 12 堂課進度：
1. 新建空白 Google 試算表 → `擴充功能 → Apps Script`，貼上 `gas-backend/Code.gs`。
2. 專案設定勾選顯示 `appsscript.json`，替換為 `gas-backend/appsscript.json`（僅限 `spreadsheets.currentonly`，不調用 `DriveApp`）。
3. 回試算表按 F5，點選選單 **「🤖 AI 探險學院課堂管理 → 1. 初始化 13 張課程工作表」**。
4. 部署為網頁應用程式：
   * **執行身分（Execute as）**：選「我（老師帳號）」— 僅存取此份綁定試算表。
   * **誰可以存取（Who has access）**：若全校皆登入學校 Google 帳號，建議選「僅限貴機構的使用者」；若需免登入通用，選「所有人（Anyone）」並建議透過試算表選單啟用 **班級通關密語（`CLASS_PASSCODE`）** 加強應用層防護。
5. 將部署後的 `https://script.google.com/macros/s/.../exec` 貼入 `shared/config.js` 的 `GAS_URL` 即可！

### 4. 準備開新 GitHub Repo 上線 GitHub Pages 前必檢
1. 先執行 `git status` 審查即將提交的檔案清單，確認無 `.env`、`.clasprc.json` 或個人憑證檔。
2. 確認 `shared/config.js` 無任何私密金鑰或學生真實姓名。
3. 學期末完成評量後，建議將試算表離線封存並定期清除雲端學生紀錄。
