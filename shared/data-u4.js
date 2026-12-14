/**
 * 單元四（第 10–12 堂）：雙劍合璧專題實作與成果發表
 */
window.AI_LAB_LESSONS = window.AI_LAB_LESSONS || {};

window.AI_LAB_LESSONS.L10 = {
  tools: ['gemini', 'notebooklm', 'classroom'],
  quiz: {
    q: '做期末專題時，怎麼分工使用「Gemini」和「NotebookLM」才能又快又正確？',
    options: [
      { text: 'A. 先用 Gemini 腦力激盪想出有趣問題，再把可信資料匯入 NotebookLM 查證整理重點！', ok: true, msg: '雙劍合璧滿分！Gemini 管創意發想，NotebookLM 管事實查證！' },
      { text: 'B. 全部只叫 Gemini 編一篇長文章直接貼上簡報，完全不查資料', ok: false, msg: '小心 AI 幻覺！專題報告一定要有可信資料來源支撐！' },
      { text: 'C. 把同學的真實姓名和家裡住址寫在專題封面上', ok: false, msg: '不行！封面一律只寫班級座號代號（如 60103）！' }
    ]
  },
  starLabels: { core1: '選定主題與發想', core2: '建立專題知識庫', bonus: '自找官網＋行動' },
  defaultData: { teamCodes: '', topicPack: '', projTitle: '', q1: '', q2: '', nblmReady: false, bonusSrc: '', bonusAct: '' },
  step2: {
    title: '第一棒 Gemini：選定懶人主題包，想出 2 個超有趣問題！',
    lead: '不用煩惱從零找資料！先從老師備好的 4 個主題包挑 1 個，用 Gemini 幫小組想出同學一定想聽的 2 個好問題！',
    how: [
      '2–3 人一組（填寫組員的班級座號代號，絕不填真實姓名）。',
      '點選老師準備好的 4 大懶人主題包之一，按「一鍵複製這段魔法指令」丟進 Gemini 拿靈感。',
      '從 Gemini 給的靈感中挑出最喜歡的 2 個問題填進下方（下週第 11 課會自動帶過去！）。'
    ],
    fields: [
      { type: 'input', key: 'teamCodes', label: '1. 小組組員代號（僅填班級座號，如：60103、60108）', placeholder: '例如：60103、60108、60112' },
      {
        type: 'chips', key: 'topicPack', multi: false, label: '2. 選擇老師準備的主題懶人包（4 選 1）',
        options: [
          { val: '台灣石虎與生態守護', label: '🐾 台灣石虎／生態守護' },
          { val: '台灣夜市美食文化故事', label: '🍡 台灣夜市美食故事' },
          { val: '生活減塑與氣候小尖兵', label: '🌍 生活減塑行動' },
          { val: '小學生網路防詐騙與 AI 安全指南', label: '🛡️ 防詐騙安全指南' }
        ]
      },
      { type: 'input', key: 'projTitle', label: '3. 幫我們小組的專題取一個響亮標題（至少 4 字）：', placeholder: '例如：石虎救星出動！守護台灣錢貓大作戰' }
    ]
  },
  buildPrompt: d => `我們是國小高年級小組，期末要做一場 3 分鐘的「${d.topicPack || '（請先點選 1 個主題包）'}」專題介紹！\n請扮演創意企劃老師，幫我們想 3 個全班同學聽了會覺得超好奇、超有趣的探究問題（每題不超過 20 字），讓我們挑 2 題來研究！`,
  step3: {
    title: '第二棒 NotebookLM：匯入主題包 2 份檔案，完成資料入庫！',
    lead: '寫下挑好的 2 個探究問題，並由組長把主題包裡的 2 份可信檔案匯入 NotebookLM 建立小組知識庫！',
    needScreenshotTip: true,
    fields: [
      { type: 'input', key: 'q1', label: '1. 我們專題要解答的【問題一】：', placeholder: '例如：石虎跟一般家貓到底長得哪裡不一樣？' },
      { type: 'input', key: 'q2', label: '2. 我們專題要解答的【問題二】：', placeholder: '例如：小學生在日常生活中可以怎麼幫助石虎？' },
      { type: 'checkbox', key: 'nblmReady', label: '📚 組長已經在 NotebookLM 建立小組筆記本，匯入 2 份主題包檔案並截圖了！' }
    ]
  },
  step4: {
    title: '進階挑戰：自找第 3 份官方網站來源 ＋ 設計生活行動呼籲！',
    how: [
      '到政府（.gov.tw）、博物館或科教館官網多找 1 篇相關文章，匯入小組的 NotebookLM 當第 3 份來源！',
      '多規劃 1 個「全班同學明天就能立刻做到」的具體生活小行動！'
    ],
    fields: [
      { type: 'input', key: 'bonusSrc', label: '1. 我們額外找到的第 3 份官方來源名稱／網站：', placeholder: '例如：農業部生物多樣性研究所石虎保育專區' },
      { type: 'input', key: 'bonusAct', label: '2. 給全班同學的 1 個具體生活行動建議：', placeholder: '例如：明天買手搖飲自備環保杯，一週少用 3 個塑膠杯！' }
    ]
  },
  classroomTitle: 'L10｜專題企劃與知識庫',
  classroomGuide: '繳交方式（文字＋截圖）：貼上 NotebookLM「已匯入 2 份來源」截圖（或下載本課成果小卡）到 Classroom，並複製下方企劃文字一起繳交！',
  buildClassroomText: d => [
    `👥 組員代號：${d.teamCodes || '（未填）'}`,
    `💡 專題主題：${d.projTitle || '（未命名）'}（主題包：${d.topicPack || '未選'}）`,
    `❓ 探究問題 1：${d.q1 || '（未填）'}`,
    `❓ 探究問題 2：${d.q2 || '（未填）'}`,
    d.bonusSrc ? `🌟 進階官網來源：${d.bonusSrc}｜行動呼籲：${d.bonusAct || ''}` : ''
  ].filter(Boolean).join('\n'),
  evaluate: d => ({
    core1: [
      { ok: (d.teamCodes || '').trim().length >= 3, text: '填寫組員班級座號代號（不填姓名）' },
      { ok: Boolean(d.topicPack), text: '點選 1 個專題主題包' },
      { ok: (d.projTitle || '').trim().length >= 4, text: '幫專題取一個響亮名稱（至少 4 字）' }
    ],
    core2: [
      { ok: (d.q1 || '').trim().length >= 5, text: '填寫探究問題一' },
      { ok: (d.q2 || '').trim().length >= 5, text: '填寫探究問題二' },
      { ok: Boolean(d.nblmReady), text: '確認小組 NotebookLM 已匯入 2 份來源並截圖' }
    ],
    bonus: [
      { ok: (d.bonusSrc || '').trim().length >= 3 && (d.bonusAct || '').trim().length >= 5, text: '新增第 3 份官方來源並設計生活行動呼籲' }
    ]
  }),
  previews: {
    core1: d => d.projTitle ? `《${d.projTitle}》` : '尚未決定專題名稱',
    core2: d => d.q1 ? `Q1：${d.q1.slice(0, 26)}` : '尚未填寫探究問題',
    bonus: d => d.bonusSrc ? `第 3 來源：${d.bonusSrc}` : '選做項目（可隨時挑戰）'
  },
  faqs: [
    { q: '組員意見不合，不知道選哪一個主題包怎麼辦？', a: '用 30 秒猜拳或投票表決！4 個主題包老師都準備好超清楚的資料，選哪一個都一定能做出很棒的作品！' }
  ]
};

window.AI_LAB_LESSONS.L11 = {
  tools: ['notebooklm', 'gemini', 'googleSlides', 'classroom'],
  carryFrom: 'L10',
  renderCarryText: prev => prev && prev.projTitle
    ? `✨ 已自動帶入上週第 10 課專題：《${prev.projTitle}》（組員：${prev.teamCodes || '未填'}）\n❓ 問題 1：${prev.q1 || '未填'}　｜　❓ 問題 2：${prev.q2 || '未填'}`
    : '💡 提醒：本機尚未讀到第 10 課紀錄（若換電腦可回 Step 1 同步雲端，或直接在下方填寫今天的簡報內容喔！）',
  quiz: {
    q: '為什麼專題簡報最後一頁一定要附上《AI 協作透明度聲明》？',
    options: [
      { text: 'A. 展現數位公民的誠實與負責任，清楚告訴觀眾哪些是 AI 幫忙、哪些是我們自己查證與改寫的！', ok: true, msg: '滿分觀念！大方誠實交代人機分工，才是真正專業的小小策展人！' },
      { text: 'B. 只是為了多湊一頁簡報看起來比較長', ok: false, msg: '不是為了湊頁數喔！是為了落實學術誠信與透明度！' },
      { text: 'C. 用了 AI 很丟臉，應該藏起來不要讓老師同學知道', ok: false, msg: '善用工具不丟臉，偷偷冒充成全部自己獨力寫的才不誠實喔！' }
    ]
  },
  starLabels: { core1: '提煉精簡重點', core2: '三關卡與 AI 聲明', bonus: '心智圖／講稿潤飾' },
  defaultData: { slideKey1: '', slideKey2: '', geminiHelp: [], nblmHelp: [], humanWork: [], gateFact: false, gatePrivacy: false, bonusExtra: '' },
  step2: {
    title: '用 NotebookLM 提煉 3 頁公版簡報重點（拒絕文字牆！）',
    lead: '直接套用老師在 Classroom 放的「3 頁專題公版簡報」：第 1 頁封面與組員代號、第 2 頁核心發現、第 3 頁來源與 AI 聲明！',
    how: [
      '點「開啟 NotebookLM」進入上週的小組知識庫，複製下方魔法咒語，讓它針對你們的 2 個問題產出精簡短句（每句不超過 25 字）。',
      '點開 [1] [2] 確認重點與原文無誤後，用「小學生自己唸起來順口的話」寫進下方兩格，再貼到 Google 簡報第 2 頁！'
    ],
    fields: [
      {
        type: 'textarea', key: 'slideKey1', label: '1. 簡報第 2 頁【問題一的精簡發現】（限 2–3 個短句，已改寫成自己的話）：',
        placeholder: '例如：1. 石虎耳後有白斑、額頭有兩條白線。2. 牠們是台灣唯一的原生貓科動物！',
        inserts: [{ label: '＋ 插入條列格式', text: '1. ＿＿\n2. ＿＿' }]
      },
      {
        type: 'textarea', key: 'slideKey2', label: '2. 簡報第 2 頁【問題二的精簡發現】（限 2–3 個短句，已改寫成自己的話）：',
        placeholder: '例如：1. 選購友善石虎農作。2. 提醒爸媽開車經過淺山減速慢行！',
        inserts: [{ label: '＋ 插入條列格式', text: '1. ＿＿\n2. ＿＿' }]
      }
    ]
  },
  buildPrompt: (d, prof, api) => {
    const prev = api ? api.getOtherLesson('L10') : null;
    const q1 = prev && prev.data && prev.data.q1 ? prev.data.q1 : '我們的第一個探究問題';
    const q2 = prev && prev.data && prev.data.q2 ? prev.data.q2 : '我們的第二個探究問題';
    return `請「只根據」我匯入的專題來源，幫我們整理國小高年級簡報要用的超精簡重點：\n1. 回答問題一「${q1}」：給 2 個短句，每句不超過 25 字，標註引用編號。\n2. 回答問題二「${q2}」：給 2 個短句，每句不超過 25 字，標註引用編號。\n語氣要活潑好唸，不要寫成一大段文章！`;
  },
  step3: {
    title: '通過「三道安全關卡」並自動生成《AI 協作透明度聲明》！',
    lead: '勾選小組實際的人機分工，網頁會在 Step 5 自動幫你生成超專業的《AI 協作透明度聲明》，直接複製貼到簡報第 3 頁！',
    fields: [
      {
        type: 'chips', key: 'geminiHelp', multi: true, label: '1. 我們請 Gemini 幫忙做了（可複選）：',
        options: [
          { val: '發想專題探究問題', label: '💡 想探究問題' },
          { val: '潤飾口頭發表講稿', label: '🎤 潤飾口頭講稿' },
          { val: '提供簡報標題靈感', label: '✨ 想專題標題' }
        ]
      },
      {
        type: 'chips', key: 'nblmHelp', multi: true, label: '2. 我們請 NotebookLM 幫忙做了（可複選）：',
        options: [
          { val: '整理可信來源重點與引用查核', label: '📚 整理資料與查引用' },
          { val: '生成主題心智圖', label: '🧩 繪製心智圖' },
          { val: '生成隨堂測驗題或語音摘要', label: '🎧 出測驗／語音摘要' }
        ]
      },
      {
        type: 'chips', key: 'humanWork', multi: true, label: '3. 我們小組「人類大腦」自己完成與把關的工作（可複選）：',
        options: [
          { val: '點擊 [1] 核對事實與數據無誤', label: '🕵️ 查核數據無誤' },
          { val: '改寫成自己順口的話不照抄', label: '✍️ 改寫成自己的話' },
          { val: '設計簡報排版與上台分工發表', label: '🎨 簡報排版與發表' }
        ]
      },
      { type: 'checkbox', key: 'gateFact', label: '✅ 關卡一（事實過關）：簡報上的數字與重點都已點過 [1] 或查證確認！' },
      { type: 'checkbox', key: 'gatePrivacy', label: '🔒 關卡二（個資過關）：簡報封面與內容沒有真實姓名與同學正面人臉照片！' }
    ]
  },
  step4: {
    title: '進階挑戰：擴充 4–5 頁簡報、加入心智圖截圖或有獎徵答！',
    how: [
      '把 NotebookLM 生成的心智圖截圖貼進簡報第 4 頁，讓簡報更有視覺亮點！',
      '把簡報重點貼給 Gemini，請它幫忙改成「1 分鐘像跟同學聊天一樣的口頭講稿」，或在最後一頁加 1 題有獎徵答！'
    ],
    fields: [
      { type: 'textarea', key: 'bonusExtra', label: '紀錄你們小組加碼的進階亮點（或貼上你們準備的有獎徵答題目）：', placeholder: '例如：我們加了心智圖截圖，還在最後一頁放了一題石虎耳後白斑有獎徵答！' }
    ]
  },
  classroomTitle: 'L11｜專題簡報與 AI 聲明',
  classroomGuide: '繳交方式（簡報檔或截圖）：請把下方《AI 協作透明度聲明》複製貼進 Google 簡報第 3 頁，再到 Classroom 繳交簡報連結（或下載本課成果小卡）！',
  buildClassroomText: d => [
    `📊 核心發現（一）：${d.slideKey1 || '（未填）'}`,
    `📊 核心發現（二）：${d.slideKey2 || '（未填）'}`,
    `📜 《AI 協作透明度聲明》`,
    `• Gemini 幫忙：${(d.geminiHelp || []).join('、') || '（未勾選）'}`,
    `• NotebookLM 幫忙：${(d.nblmHelp || []).join('、') || '（未勾選）'}`,
    `• 我們自己完成與把關：${(d.humanWork || []).join('、') || '（未勾選）'}`,
    d.bonusExtra ? `🌟 進階亮點：${d.bonusExtra}` : ''
  ].filter(Boolean).join('\n'),
  evaluate: d => ({
    core1: [
      { ok: (d.slideKey1 || '').trim().length >= 6, text: '完成簡報問題一的精簡改寫' },
      { ok: (d.slideKey2 || '').trim().length >= 6, text: '完成簡報問題二的精簡改寫' }
    ],
    core2: [
      { ok: (d.geminiHelp || []).length >= 1 && (d.nblmHelp || []).length >= 1 && (d.humanWork || []).length >= 1, text: '完整勾選《AI 協作透明度聲明》三方分工' },
      { ok: Boolean(d.gateFact) && Boolean(d.gatePrivacy), text: '通過「事實查核」與「個資零外洩」雙安全關卡' }
    ],
    bonus: [
      { ok: (d.bonusExtra || '').trim().length >= 6, text: '紀錄進階心智圖、口頭講稿或互動有獎徵答設計' }
    ]
  }),
  previews: {
    core1: d => d.slideKey1 ? d.slideKey1.slice(0, 28) : '尚未填寫簡報重點',
    core2: d => (d.gateFact && d.gatePrivacy) ? '已通過雙關卡並完成 AI 協作聲明' : '尚未完成安全關卡與聲明',
    bonus: d => d.bonusExtra ? d.bonusExtra.slice(0, 30) : '選做項目（可隨時挑戰）'
  },
  faqs: [
    { q: '簡報來不及做很多頁怎麼辦？', a: '沒關係！一般任務只要把老師的「3 頁公版簡報」填完（封面代號、精簡發現、AI 協作聲明），字大清楚就 100% 達標囉！' }
  ]
};

window.AI_LAB_LESSONS.L12 = {
  tools: ['classroom'],
  isCertificate: true,
  carryFrom: 'L10',
  renderCarryText: prev => prev && prev.projTitle
    ? `🏆 今天準備發表的專題：《${prev.projTitle}》（組員：${prev.teamCodes || '未填'}）\n上台記得大方分享你們的發現和第 3 頁的《AI 協作透明度聲明》喔！`
    : '🏆 今天是小小 AI 策展人發表會！勇敢上台分享你們的專題，再給同學溫暖的星願回饋，就能領取專屬結業證書 PNG！',
  quiz: {
    q: '在發表會幫同學寫「星願回饋（一顆星＋一個願望）」時，哪一種回饋最友善又有幫助？',
    options: [
      { text: 'A. 「好爛喔，字太小了！」', ok: false, msg: '這樣會讓同學傷心喔，要把建議換成溫暖具體的願望！' },
      { text: 'B. 「⭐ 你們查核來源很仔細而且語氣超自然！🌠 願望：下次字體可以再放大一點會更清楚！」', ok: true, msg: '超有風度的專業小評審！先具體稱讚，再給溫柔可行的建議！' },
      { text: 'C. 「不錯喔。」（只寫三個字）', ok: false, msg: '多說清楚「哪裡很棒」，同學收到會更有成就感喔！' }
    ]
  },
  starLabels: { core1: '星願同儕互評', core2: '結業一句話反思', bonus: '完整 AI 素養宣言' },
  defaultData: { presentDone: false, peerGroup: '', star1: '', wish1: '', favTool: '', reflectOne: '', bonusStar2: '', bonusFuture: '' },
  step2: {
    title: '當個超棒的小小評審：送給同學「一顆星 ＋ 一個願望」！',
    lead: '認真聽完其他組別的 3 分鐘發表，挑 1 組印象最深的組別，寫下你的溫暖稱讚與小建議！',
    how: [
      '小組輪流上台完成 2–3 分鐘專題發表（每個人至少講 1–2 句話，並介紹 AI 協作聲明）。',
      '台下聆聽時，記下最吸引你的組別編號，填寫下方的「⭐ 一顆星（優點）」與「🌠 一個願望（小建議）」。'
    ],
    fields: [
      { type: 'checkbox', key: 'presentDone', label: '🎤 我們小組已經完成上台專題發表了！（或正準備輪流上台）' },
      { type: 'input', key: 'peerGroup', label: '1. 我要給予回饋的是哪一組？（例如：第 3 組／台灣夜市組）', placeholder: '例如：第 3 組（台灣夜市美食組）' },
      {
        type: 'input', key: 'star1', label: '2. ⭐ 一顆星（我覺得他們哪裡做得超棒？）：',
        placeholder: '例如：簡報字很大不會太擠，而且有自己改寫成好笑的口語！',
        inserts: [
          { label: '＋ 插入句型：我覺得他們＿＿很棒', text: '我覺得他們的＿＿做得超棒，聽起來很清楚！' }
        ]
      },
      {
        type: 'input', key: 'wish1', label: '3. 🌠 一個願望（如果下次再做，一個溫柔的小建議）：',
        placeholder: '例如：下次講話速度可以放慢一點點，會更聽得清楚喔！',
        inserts: [
          { label: '＋ 插入句型：下次如果加上…', text: '下次如果可以＿＿，一定會更厲害！' }
        ]
      }
    ]
  },
  step3: {
    title: '12 堂課結業反思：領取你的「高年級 AI 素養小達人」認證！',
    lead: '回顧這學期的 Gemini 和 NotebookLM 冒險，寫下你最牢記的一句話，下一步就能下載專屬結業證書 PNG！',
    fields: [
      {
        type: 'chips', key: 'favTool', multi: false, label: '1. 這 12 堂課裡，你最喜歡也最想繼續用的功能是？',
        options: [
          { val: 'Gemini 蘇格拉底家教與 R-T-C-F 提問', label: '🧠 Gemini 家教與魔法提問' },
          { val: 'Gemini 寫作健檢與專屬小幫手', label: '🎨 寫作教練與小幫手' },
          { val: 'NotebookLM 心智圖與隨堂測驗', label: '🧩 NotebookLM 心智圖／測驗' },
          { val: 'NotebookLM 中文語音摘要與引用追蹤', label: '🎧 語音摘要與引用追蹤' }
        ]
      },
      {
        type: 'textarea', key: 'reflectOne', label: '2. 🌱 我的結業一句話（以後用 AI 時，我一定會記得的一件事）：',
        placeholder: '例如：AI 是幫我思考的好夥伴，但我一定要保護個資、查證事實，不直接抄答案！',
        inserts: [
          { label: '＋ 插入句型：對我來說 AI 就像…', text: 'AI 對我來說就像是一位＿＿，以後使用它我一定會記得＿＿！' }
        ]
      }
    ]
  },
  step4: {
    title: '進階挑戰：寫滿「第二顆星（AI 工具亮點）」＋ 未來學習計畫！',
    how: [
      '幫剛剛回饋的那一組再多送一顆星：具體稱讚他們把 Gemini 或 NotebookLM 用在哪個地方最聰明！',
      '寫下你未來升上六年級或國中後，最想把今天學到的 AI 技能用在什麼科目上！'
    ],
    fields: [
      { type: 'input', key: 'bonusStar2', label: '1. ⭐ 第二顆星（他們運用 Gemini／NotebookLM 最聰明的地方）：', placeholder: '例如：他們用 NotebookLM 畫心智圖貼在簡報裡，一看就懂！' },
      { type: 'input', key: 'bonusFuture', label: '2. 🚀 我未來最想把 AI 用在哪個科目或學習上？', placeholder: '例如：我想用 NotebookLM 整理自然科考前重點和做學習卡！' }
    ]
  },
  classroomTitle: 'L12｜發表會星願互評與反思',
  classroomGuide: '🎉 恭喜完成全部 12 堂課！請按「一鍵複製 Classroom 繳交文字」交出結業反思，並按下藍色按鈕下載你的專屬《AI 素養小達人結業證書 PNG》！',
  buildClassroomText: d => [
    `⭐ 給【${d.peerGroup || '同學'}】的一顆星：${d.star1 || '（未填）'}`,
    d.bonusStar2 ? `⭐ 第二顆星（AI 亮點）：${d.bonusStar2}` : '',
    `🌠 一個小願望：${d.wish1 || '（未填）'}`,
    `❤️ 我最喜歡的 AI 功能：${d.favTool || '（未選）'}`,
    `🌱 12 堂課結業宣言：${d.reflectOne || '（未填）'}`,
    d.bonusFuture ? `🚀 我的未來應用計畫：${d.bonusFuture}` : ''
  ].filter(Boolean).join('\n'),
  evaluate: d => ({
    core1: [
      { ok: Boolean(d.presentDone), text: '確認參與專題發表會' },
      { ok: (d.peerGroup || '').trim().length >= 2 && (d.star1 || '').trim().length >= 5 && (d.wish1 || '').trim().length >= 4, text: '完成給 1 組同學的「一顆星＋一個願望」具體回饋' }
    ],
    core2: [
      { ok: Boolean(d.favTool), text: '選出最喜歡的 AI 學習功能' },
      { ok: (d.reflectOne || '').trim().length >= 6, text: '寫下 12 堂課結業一句話反思' }
    ],
    bonus: [
      { ok: (d.bonusStar2 || '').trim().length >= 5 && (d.bonusFuture || '').trim().length >= 5, text: '補上第二顆星（AI 工具亮點）與未來學習計畫' }
    ]
  }),
  previews: {
    core1: d => d.peerGroup ? `回饋 ${d.peerGroup}` : '尚未填寫星願互評',
    core2: d => d.reflectOne ? d.reflectOne.slice(0, 30) : '尚未寫結業一句話',
    bonus: d => d.bonusFuture ? `未來應用：${d.bonusFuture.slice(0, 26)}` : '選做項目（可隨時挑戰）'
  },
  faqs: [
    { q: '下課前還有什麼最後一件資安好習慣要做？', a: '記得回到 Gemini 和 NotebookLM 檢視並清理不需要的暫存測試紀錄，然後確實「登出學校教育帳號」，做個 100 分的數位公民！' }
  ]
};
