/**
 * 高年級 AI 探險學院（Gemini × NotebookLM）全站統一設定檔
 * 老師僅需修改此檔，首頁與全部 12 堂課會自動同步生效！
 * 注意：此檔公開於瀏覽器端，嚴禁放入私密金鑰、帳號密碼或學生真實姓名。
 */
window.AI_LAB_CONFIG = {
  // 1. 選配：Google Apps Script Web App 部署後網址（留空時自動採「本機暫存 + Classroom 繳交 + JSON 備份」模式）
  //    例如：'https://script.google.com/macros/s/AKfycbxxxx.../exec'
  GAS_URL: 'https://script.google.com/macros/s/AKfycbwNDVVPGsQtrNWQtKzoVW9f_6Jt3V0yyVospQPh29F1H_l4fwv7m-cycaxYFhIBbXnWRA/exec',

  // 2. 選配：班級通關密語（若 GAS 後端有設定 CLASS_PASSCODE，此處需一致；留空代表不啟用）
  CLASS_PASSCODE: '',

  // 3. 身分欄位合理範圍（國小高年級為主，可依校內需求調整）
  GRADE_MIN: 3,
  GRADE_MAX: 6,
  CLASS_MIN: 1,
  CLASS_MAX: 20,
  SEAT_MIN: 1,
  SEAT_MAX: 40,

  // 4. 常用外部學習工具連結（老師可將 classroom 替換成自己班級的 Google Classroom 網址）
  LINKS: {
    gemini: 'https://gemini.google.com/',
    notebooklm: 'https://notebooklm.google.com/',
    classroom: 'https://classroom.google.com/',
    googleDocs: 'https://docs.google.com/',
    googleSlides: 'https://slides.google.com/'
  },

  // 5. 四大單元資訊
  UNITS: [
    { id: 'U1', name: '單元一：AI 初探與提問魔法', tool: 'Gemini 基礎', theme: 'gemini', range: '第 01–03 堂' },
    { id: 'U2', name: '單元二：學習家教與創作工坊', tool: 'Gemini 進階', theme: 'gemini', range: '第 04–06 堂' },
    { id: 'U3', name: '單元三：NotebookLM 知識神器', tool: 'NotebookLM', theme: 'nblm', range: '第 07–09 堂' },
    { id: 'U4', name: '單元四：雙劍合璧專題發表', tool: 'Gemini × NBLM', theme: 'project', range: '第 10–12 堂' }
  ],

  // 6. 12 堂課完整清單（每堂 40 分鐘｜一般任務 3 顆必拿星 ＋ 進階任務 1 顆挑戰星）
  LESSONS: [
    {
      id: 'L01', unit: 'U1', theme: 'gemini', num: '第 01 課', time: '40 分鐘', icon: '🛡️',
      title: '開箱教育版 Gemini 與資安三不守則',
      sub: '登入教育帳號、練成 3 秒截圖交作業，完成第一次安全 AI 對話',
      submitType: '截圖＋文字',
      file: 'lessons/L01.html',
      coreStars: 3, bonusStars: 1
    },
    {
      id: 'L02', unit: 'U1', theme: 'gemini', num: '第 02 課', time: '40 分鐘', icon: '🪄',
      title: '提問魔法：R-T-C-F 四步驟填空',
      sub: '用「角色、任務、對象、格式」填空神器，把模糊問題變精準指令',
      submitType: '純文字',
      file: 'lessons/L02.html',
      coreStars: 3, bonusStars: 1
    },
    {
      id: 'L03', unit: 'U1', theme: 'gemini', num: '第 03 課', time: '40 分鐘', icon: '🕵️',
      title: '幻覺偵探：抓出 AI 胡說八道',
      sub: '認識 AI 幻覺，按下「再次確認回覆」看懂紅綠燈查證標記',
      submitType: '截圖＋文字',
      file: 'lessons/L03.html',
      coreStars: 3, bonusStars: 1
    },
    {
      id: 'L04', unit: 'U2', theme: 'gemini', num: '第 04 課', time: '40 分鐘', icon: '🧠',
      title: '我的蘇格拉底家教：只給提示不給答案',
      sub: '請 Gemini 當耐心家教一步步給線索，靠自己大腦想出解法',
      submitType: '截圖或文字',
      file: 'lessons/L04.html',
      coreStars: 3, bonusStars: 1
    },
    {
      id: 'L05', unit: 'U2', theme: 'gemini', num: '第 05 課', time: '40 分鐘', icon: '✍️',
      title: '寫作健檢室：抓錯字與升級一句話',
      sub: '讓 AI 當寫作教練找錯字、給點子，親手改寫出自己的超讚金句',
      submitType: '純文字',
      file: 'lessons/L05.html',
      coreStars: 3, bonusStars: 1
    },
    {
      id: 'L06', unit: 'U2', theme: 'gemini', num: '第 06 課', time: '40 分鐘', icon: '🎨',
      title: '我的專屬學習小幫手',
      sub: '套用模板訂做英文／成語陪練員，並認識 AI 視覺創作安全紅線',
      submitType: '截圖＋文字',
      file: 'lessons/L06.html',
      coreStars: 3, bonusStars: 1
    },
    {
      id: 'L07', unit: 'U3', theme: 'nblm', num: '第 07 課', time: '40 分鐘', icon: '📚',
      title: '開箱 NotebookLM 與引用 [1] 追蹤',
      sub: '匯入老師科普資料包，體驗「只看你給的資料」與點 [1] 對照原文',
      submitType: '截圖',
      file: 'lessons/L07.html',
      coreStars: 3, bonusStars: 1
    },
    {
      id: 'L08', unit: 'U3', theme: 'nblm', num: '第 08 課', time: '40 分鐘', icon: '🧩',
      title: 'Studio 神器：一鍵心智圖與考前測驗',
      sub: '把長文章一秒變樹狀心智圖，進階挑戰學習卡與 5 題隨堂測驗',
      submitType: '截圖＋文字',
      file: 'lessons/L08.html',
      coreStars: 3, bonusStars: 1
    },
    {
      id: 'L09', unit: 'U3', theme: 'nblm', num: '第 09 課', time: '40 分鐘', icon: '🎧',
      title: '用聽的學知識：語音摘要與抓漏審查',
      sub: '戴耳機聽中文科普 Podcast 語音摘要，當專業的 AI 節目抓漏員',
      submitType: '純文字',
      file: 'lessons/L09.html',
      coreStars: 3, bonusStars: 1
    },
    {
      id: 'L10', unit: 'U4', theme: 'project', num: '第 10 課', time: '40 分鐘', icon: '💡',
      title: '雙劍合璧企劃日：選主題與資料入庫',
      sub: 'Gemini 想有趣問題 ＋ NotebookLM 匯入懶人資料包，完成專題企劃',
      submitType: '文字＋截圖',
      file: 'lessons/L10.html',
      coreStars: 3, bonusStars: 1
    },
    {
      id: 'L11', unit: 'U4', theme: 'project', num: '第 11 課', time: '40 分鐘', icon: '🛠️',
      title: '專題製作與《AI 協作透明度聲明》',
      sub: '套用 3 頁公版簡報、通過三道安全關卡，誠實寫出人機協作分工',
      submitType: '簡報或截圖',
      file: 'lessons/L11.html',
      coreStars: 3, bonusStars: 1
    },
    {
      id: 'L12', unit: 'U4', theme: 'project', num: '第 12 課', time: '40 分鐘', icon: '🏆',
      title: '小小 AI 策展人發表會與結業認證',
      sub: '上台展示 3 分鐘專題、給同學星願回饋，領取專屬 AI 素養證書！',
      submitType: '文字＋證書',
      file: 'lessons/L12.html',
      coreStars: 3, bonusStars: 1
    }
  ]
};
