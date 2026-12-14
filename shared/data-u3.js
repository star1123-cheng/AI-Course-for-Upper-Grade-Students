/**
 * 單元三（第 07–09 堂）：NotebookLM 知識整理與學習神器
 */
window.AI_LAB_LESSONS = window.AI_LAB_LESSONS || {};

window.AI_LAB_LESSONS.L07 = {
  tools: ['notebooklm', 'classroom'],
  quiz: {
    q: 'NotebookLM 跟 Gemini 最大的不同是什麼？為什麼考前複習特別好用？',
    options: [
      { text: 'A. NotebookLM 只會根據你匯入的資料回答，還會附上 [1] [2] 讓你一鍵看原文出處！', ok: true, msg: '超正確！NotebookLM 是超忠實的「課本整理大師」，大大減少胡說八道！' },
      { text: 'B. NotebookLM 可以幫你玩線上賽車遊戲', ok: false, msg: '它是知識整理與學習神器，不是賽車遊戲喔！' },
      { text: 'C. 什麼資料都不用放進去，它會自己猜你要考哪一課', ok: false, msg: '一定要先匯入來源資料，它才知道要幫你整理哪一份課本或講義！' }
    ]
  },
  starLabels: { core1: '建立知識庫', core2: '追蹤 [1] 原文', bonus: '多來源誠實測試' },
  defaultData: { srcTypes: [], nbDone: false, citeFound: '', quoteNote: '', shotDone: false, bonusTest: '' },
  sampleMaterial: {
    title: '免下載備用素材：《台灣石虎保育小百科》（若 Classroom 檔案未開可直接複製貼入 NotebookLM！）',
    desc: '如果老師已在 Classroom 放好 2 份檔案，請直接匯入老師的檔案；若想立刻測試，也可按下方按鈕複製，在 NotebookLM 點「新增來源 → 貼上文字」立即建立知識庫！',
    content: '【資料一：認識台灣石虎】\n石虎是台灣現存唯一的原生貓科動物，體型比一般家貓略大，最明顯的特徵有三個：第一，雙耳背面是黑色的，中間有一個明顯的白色斑塊（稱為耳後白斑）；第二，從兩眼內側延伸到額頭有兩條白色條紋；第三，身上布滿像錢幣一樣的黑色斑點，所以又被稱作「錢貓」。石虎主要棲息在海拔 500 公尺以下的淺山與農田交界處，目前以苗栗、台中、南投一帶族群較穩定。\n\n【資料二：石虎面臨的危機與守護行動】\n石虎目前屬於台灣第一級瀕臨絕種保育類野生動物，估計野外數量不到 600 隻。牠們面臨的三大威脅包括：1. 棲地破碎化（道路與建物切割森林）；2. 路殺風險（夜晚過馬路遭車輛撞擊）；3. 流浪犬貓衝突與誤食有毒農藥老鼠。大家可以透過支持「友善石虎農作」、行車經過淺山減速慢行、不任意棄養寵物，一起守護台灣石虎！'
  },
  step2: {
    title: '開箱 NotebookLM：匯入資料，問出第一個有證據的答案！',
    lead: '認識 NotebookLM「左邊放來源、中間聊資料、右邊 Studio 變魔法」三大區域，先匯入 2 份檔案（或貼上上方科普備用文字）！',
    how: [
      '點「開啟 NotebookLM」用學校教育帳號登入 → 點「＋新建筆記本」，標題改為「班級座號_台灣石虎」。',
      '點左側「＋新增來源」匯入老師 Classroom 提供的 2 份檔案（或點「貼上文字」貼入上方科普讀本）。',
      '複製下方魔法提問貼進中間對話框送出，注意看回答結尾出現的灰色數字 [1] [2]！'
    ],
    fields: [
      {
        type: 'chips', key: 'srcTypes', multi: true, label: '1. 你成功匯入了哪幾種來源類型？（可複選，至少選 1 種）',
        options: [
          { val: 'Google 文件', label: '📄 Google 文件' },
          { val: 'PDF 檔案', label: '📕 PDF 檔案' },
          { val: '貼上純文字', label: '📝 貼上純文字' },
          { val: '網站連結或影片', label: '🌐 網頁／YouTube' }
        ]
      },
      { type: 'checkbox', key: 'nbDone', label: '📚 我已經建立筆記本並成功匯入來源資料了！' }
    ]
  },
  buildPrompt: () => '請「只根據」我匯入的來源資料，用國小五年級學生聽得懂的白話文，條列 3 個台灣石虎最重要的特徵或危機（每點不超過 30 字），並在每句後面標出引用編號，方便我點開對照原文！',
  step3: {
    title: '點擊引用編號 [1] 追蹤原文，截圖證明！',
    lead: '這是 NotebookLM 最帥的超能力！把滑鼠點在回答的 [1] 上，看看左邊是不是立刻跳出亮起來的原始段落？',
    needScreenshotTip: true,
    fields: [
      {
        type: 'chips', key: 'citeFound', multi: false, label: '1. 點擊回答中的 [1] 後，左側原文有亮起來嗎？',
        options: [
          { val: '有！立刻跳到對應原文並高亮顯示', label: '✨ 有！立刻亮出原文！' },
          { val: '滑鼠移上去有看到原文預覽卡片', label: '👀 看到原文預覽卡片！' }
        ]
      },
      {
        type: 'input', key: 'quoteNote', label: '2. 寫下你點開 [1] 對照到的 1 個關鍵知識：',
        placeholder: '例如：石虎耳朵後面有明顯的白色斑塊（耳後白斑）！',
        inserts: [
          { label: '＋ 插入句型：我從 [1] 原文確認到…', text: '我點開 [1] 原文確認到：＿＿。' }
        ]
      },
      { type: 'checkbox', key: 'shotDone', label: '📸 我已經把「左側原文高亮 ＋ 中間回答」的畫面截圖下來準備交 Classroom！' }
    ]
  },
  step4: {
    title: '進階挑戰：故意問「資料沒寫的問題」測試誠實度！',
    how: [
      '故意在中間對話框問一個資料裡完全沒提到的問題（例如：「請問台北 101 有幾層樓？」或「石虎最喜歡吃珍珠奶茶嗎？」）。',
      '看看 NotebookLM 會不會亂編，還是超誠實地說「提供的來源中沒有這項資訊」！',
      '也可以試著多匯入 1 個老師提供的科普網頁連結，請它列表比較 2 份資料的不同！'
    ],
    fields: [
      { type: 'textarea', key: 'bonusTest', label: '紀錄你問了什麼「資料沒寫的問題」，以及 NotebookLM 誠實回答了什麼：', placeholder: '例如：我問台北 101 幾層樓，它誠實回答提供的來源裡沒有這個資訊！' }
    ]
  },
  classroomTitle: 'L07｜NotebookLM 引用追蹤',
  classroomGuide: '繳交方式（截圖為主）：請把「點開 [1] 看到左側原文亮起來」的截圖（或下載本課成果小卡）放進 Classroom 作業繳交！',
  buildClassroomText: d => [
    `📚 匯入來源類型：${(d.srcTypes || []).join('、') || '（尚未勾選）'}`,
    `🔎 點擊 [1] 追蹤結果：${d.citeFound || '（尚未勾選）'}`,
    `✅ 對照原文確認的知識：${d.quoteNote || '（尚未填寫）'}`,
    d.bonusTest ? `🌟 進階誠實度測試：${d.bonusTest}` : ''
  ].filter(Boolean).join('\n'),
  evaluate: d => ({
    core1: [
      { ok: (d.srcTypes || []).length >= 1, text: '勾選至少 1 種匯入的來源類型' },
      { ok: Boolean(d.nbDone), text: '確認已在 NotebookLM 建好筆記本並匯入來源' }
    ],
    core2: [
      { ok: Boolean(d.citeFound), text: '點擊 [1] 並確認看到原文出處' },
      { ok: (d.quoteNote || '').trim().length >= 5, text: '寫下從原文確認到的 1 個知識點' },
      { ok: Boolean(d.shotDone), text: '確認已完成引用追蹤畫面截圖' }
    ],
    bonus: [
      { ok: (d.bonusTest || '').trim().length >= 6, text: '完成「資料沒寫的問題」誠實度測試並紀錄' }
    ]
  }),
  previews: {
    core1: d => (d.srcTypes || []).length ? `已匯入：${d.srcTypes.join('、')}` : '尚未匯入來源',
    core2: d => d.quoteNote || '尚未填寫原文對照知識',
    bonus: d => d.bonusTest ? d.bonusTest.slice(0, 30) : '選做項目（可隨時挑戰）'
  },
  faqs: [
    { q: '匯入網站連結失敗或出現紅色驚嘆號怎麼辦？', a: '有些網站會擋機器人讀取！不要慌，直接改用老師放的 Google 文件／PDF，或按上方「一鍵複製備用素材」貼進「貼上文字」就 100% 成功！' },
    { q: '如果把一篇寫錯的假新聞放進 NotebookLM，它會回答對的嗎？', a: '不會喔！NotebookLM 非常忠實於你給的資料，所以「垃圾進、垃圾出」，挑選正確可信的資料是人類最重要的工作！' }
  ]
};

window.AI_LAB_LESSONS.L08 = {
  tools: ['notebooklm', 'classroom'],
  quiz: {
    q: '考前複習自然或社會課本時，怎麼用 NotebookLM 右側的 Studio 面板效果最好？',
    options: [
      { text: 'A. 先生成「心智圖」看懂大架構，再點裡面的泡泡細讀，進階用學習卡與測驗自我考一次！', ok: true, msg: '太神了！圖像結構＋主動回憶測驗，記憶力立刻大升級！' },
      { text: 'B. 盯著密密麻麻的 3000 字發呆背誦', ok: false, msg: '死背容易想睡覺，用圖像心智圖和翻牌遊戲更好記喔！' },
      { text: 'C. 生成完心智圖連看都不看直接關掉電腦', ok: false, msg: '一定要點開分支泡泡看內容，大腦才會有印象喔！' }
    ]
  },
  starLabels: { core1: '一鍵心智圖', core2: '泡泡重點與截圖', bonus: '學習卡與 5 題測驗' },
  defaultData: { mapDone: false, branch1: '', branch2: '', nodeLearn: '', shotDone: false, quizScore: '', wrongTreasure: '' },
  step2: {
    title: '打開右側 Studio 面板，一鍵變出彩色「互動心智圖」！',
    lead: '打開上週第 07 堂建好的主題筆記本（若上週請假沒建，可回 L07 複製石虎讀本 10 秒建好），體驗一秒整理架構的魔法！',
    how: [
      '打開上週的主題筆記本，把眼睛移到畫面最右側的「工作室（Studio）」面板。',
      '點一下「心智圖（Mind Map）」按鈕，等幾秒就會展開整份資料的樹狀圖！',
      '寫下心智圖展開後看到的 2 個主要大分支名稱。'
    ],
    fields: [
      { type: 'checkbox', key: 'mapDone', label: '🧩 我已經成功在 Studio 面板生成出「心智圖」並展開分支了！' },
      { type: 'input', key: 'branch1', label: '1. 心智圖上的第 1 個大分支名稱：', placeholder: '例如：石虎的外觀特徵' },
      { type: 'input', key: 'branch2', label: '2. 心智圖上的第 2 個大分支名稱：', placeholder: '例如：面臨的危機與保育行動' }
    ]
  },
  buildPrompt: () => '（備用出題咒語｜進階測驗若介面沒有 Quiz 按鈕可用）\n請「只根據」我匯入的來源，為國小五年級學生出 5 題四選一選擇題。請先只出題目、不要直接公布答案，等我把答案打出來後，再幫我批改並說明為什麼！',
  step3: {
    title: '點 1 個心智圖泡泡深入提問，並截圖留念！',
    lead: '心智圖不只是靜態圖片喔！點一下任何一個小泡泡（節點），中間對話區就會自動幫你詳細解說！',
    needScreenshotTip: true,
    fields: [
      {
        type: 'textarea', key: 'nodeLearn', label: '1. 我點了哪一個小泡泡？學到一個最清楚的重點是：',
        placeholder: '例如：我點了「路殺風險」，才知道石虎晚上過馬路很容易被車撞到！',
        inserts: [
          { label: '＋ 插入句型：我點了【＿＿】泡泡…', text: '我點了【＿＿】這個泡泡，學到最重要的知識是：＿＿。' }
        ]
      },
      { type: 'checkbox', key: 'shotDone', label: '📸 我已經把「展開後的心智圖」畫面截圖下來準備交 Classroom！' }
    ]
  },
  step4: {
    title: '進階挑戰：玩「學習卡（Flashcards）」與「5 題隨堂測驗（Quiz）」！',
    how: [
      '點右側 Studio 的「學習卡（Flashcards）」，自己先在心裡回答再翻牌，翻完至少 3 張。',
      '點右側 Studio 的「測驗（Quiz）」（若介面還沒出現按鈕，可直接複製 Step 2 的備用出題咒語貼到中間聊天室），完成 5 題挑戰！',
      '把答錯或用猜的那 1 題寫進「錯題寶藏區」——考前只看錯題進步最快！'
    ],
    fields: [
      {
        type: 'chips', key: 'quizScore', multi: false, label: '1. 我挑戰 5 題隨堂測驗答對了幾題？',
        options: [
          { val: '5 / 5 題全對！', label: '💯 5 / 5 全對！' },
          { val: '4 / 5 題答對', label: '🌟 4 / 5 題' },
          { val: '3 / 5 題答對', label: '👍 3 / 5 題' },
          { val: '1–2 題答對（找到進步寶藏！）', label: '🌱 1–2 題（收穫寶藏！）' }
        ]
      },
      { type: 'input', key: 'wrongTreasure', label: '2. 寫下 1 個你透過學習卡或測驗記牢的關鍵觀念：', placeholder: '例如：原來石虎是台灣現存唯一的原生貓科動物！' }
    ]
  },
  classroomTitle: 'L08｜心智圖與考前神器',
  classroomGuide: '繳交方式（截圖＋文字）：請把心智圖截圖（或下載本課成果小卡）放進 Classroom 作業，並複製下方文字一起送出！',
  buildClassroomText: d => [
    `🧩 心智圖大分支：① ${d.branch1 || '未填'}　② ${d.branch2 || '未填'}`,
    `💡 點擊泡泡學到的重點：${d.nodeLearn || '（尚未填寫）'}`,
    d.quizScore ? `🌟 進階考前測驗（${d.quizScore}）：${d.wrongTreasure || ''}` : ''
  ].filter(Boolean).join('\n'),
  evaluate: d => ({
    core1: [
      { ok: Boolean(d.mapDone), text: '確認已在 Studio 生成心智圖' },
      { ok: (d.branch1 || '').trim().length >= 2 && (d.branch2 || '').trim().length >= 2, text: '寫出心智圖的 2 個主要大分支' }
    ],
    core2: [
      { ok: (d.nodeLearn || '').trim().length >= 6, text: '點擊 1 個泡泡並寫下學到的重點' },
      { ok: Boolean(d.shotDone), text: '確認已完成心智圖畫面截圖' }
    ],
    bonus: [
      { ok: Boolean(d.quizScore) && (d.wrongTreasure || '').trim().length >= 4, text: '完成 5 題隨堂測驗並紀錄 1 個關鍵觀念' }
    ]
  }),
  previews: {
    core1: d => d.branch1 ? `分支：${d.branch1}、${d.branch2}` : '尚未生成心智圖',
    core2: d => d.nodeLearn ? d.nodeLearn.slice(0, 32) : '尚未填寫泡泡重點',
    bonus: d => d.quizScore ? `測驗 ${d.quizScore}` : '選做項目（可隨時挑戰）'
  },
  faqs: [
    { q: '我上週請假沒建立筆記本怎麼辦？', a: '別擔心！點上方「🏠 12 堂課地圖」快速點進 L07，複製那篇《台灣石虎保育小百科》貼進新筆記本，30 秒就能跟上今天的心智圖！' },
    { q: '我的 Studio 面板沒有看到「學習卡」或「測驗」按鈕？', a: '教育免費版各校更新進度不同，沒看到按鈕也沒關係！直接複製 Step 2 的「備用出題咒語」貼到中間對話框，效果一模一樣喔！' }
  ]
};

window.AI_LAB_LESSONS.L09 = {
  tools: ['notebooklm', 'classroom'],
  quiz: {
    q: '聽完 NotebookLM 生成的「中文語音摘要（雙人科普 Podcast）」後，身為聰明的 AI 節目審查員應該怎麼做？',
    options: [
      { text: 'A. 邊聽邊核對重點，順便抓抓看主持人有沒有唸錯台灣名詞、講太快或漏掉重要課本重點！', ok: true, msg: '太專業了！批判性聆聽＋抓漏補充，才是最高段的人機協作！' },
      { text: 'B. 覺得 AI 聲音很好聽，所以講的一定 100% 完美不用檢查', ok: false, msg: 'AI 主持人有時會唸錯多音字或略過重要細節，一定要當審查員把關！' },
      { text: 'C. 全班 30 個人每人狂按 5 次生成把免費額度用光', ok: false, msg: '要珍惜教育免費版每日算力額度，今天由小組組長生成 1 份一起聽喔！' }
    ]
  },
  starLabels: { core1: '客製科普指令', core2: '抓漏審查報告', bonus: '視覺圖／下集企劃' },
  defaultData: { podcastStyle: '', listenSource: '', rating: '', gainNote: '', catchNote: '', bonusVisual: '' },
  step2: {
    title: '把課本變成繁體中文科普 Podcast（小組共用 1 份額度）！',
    lead: '教育免費版每天語音生成次數有限，今天採「2–3 人一組由組長按生成」；若校園網路塞車，可直接聽老師放在 Classroom 的示範音檔！',
    how: [
      '在下方選一種想聽的主持人風格，按「一鍵複製這段魔法指令」。',
      '組長打開 NotebookLM 右側 Studio → 點「語音摘要（Audio Overview）」旁的「自訂（鉛筆圖示）」→ 語言選「中文（繁體）」→ 貼上指令按生成！',
      '若排隊超過 3 分鐘或額度滿了，立刻改點 Classroom 老師預錄的示範語音檔，全組戴耳機一起聽前 2 分鐘！'
    ],
    fields: [
      {
        type: 'chips', key: 'podcastStyle', multi: false, label: '1. 選擇小組想要的節目風格（將自動組進客製指令）',
        options: [
          { val: '兩位活潑好奇的小學生科普主持人聊天', label: '🎙️ 活潑小學生聊天風' },
          { val: '博物館大哥哥大姊姊說故事探險', label: '🧭 博物館說故事風' },
          { val: '快節奏 3 分鐘考前重點搶答秀', label: '⚡ 考前重點快問秀' }
        ]
      },
      {
        type: 'chips', key: 'listenSource', multi: false, label: '2. 今天我們聽的是哪一份語音節目？',
        options: [
          { val: '小組自己即時生成的中文語音摘要', label: '✨ 小組即時生成版' },
          { val: '老師放於 Classroom 的預錄示範語音檔', label: '🎧 老師預錄示範版' }
        ]
      }
    ]
  },
  buildPrompt: d => `請用繁體中文、像「${d.podcastStyle || '兩位活潑好奇的小學生科普主持人聊天'}」一樣，介紹這些資料中最重要的 3 個重點！\n聽眾是國小五、六年級學生，請多用日常生活比喻，不要念艱深的專業術語，節奏輕快清楚！`,
  step3: {
    title: '戴上耳機當「AI 節目審查員」：1 個收穫 ＋ 1 個抓漏！',
    lead: '聽完前 2 分鐘後，小組討論並由「每個人各自填寫」自己的審查意見（交到 Classroom 純文字題）！',
    fields: [
      {
        type: 'chips', key: 'rating', multi: false, label: '1. 給這集 AI 科普節目的「好懂指數」打幾顆星？',
        options: [
          { val: '⭐⭐⭐⭐⭐ 5 顆星（超自然好懂！）', label: '⭐⭐⭐⭐⭐ 5 顆星' },
          { val: '⭐⭐⭐⭐ 4 顆星（很不錯！）', label: '⭐⭐⭐⭐ 4 顆星' },
          { val: '⭐⭐⭐ 3 顆星（普通，有改進空間）', label: '⭐⭐⭐ 3 顆星' }
        ]
      },
      {
        type: 'input', key: 'gainNote', label: '2. 我的 1 個收穫（主持人講得最清楚或最有趣的重點）：',
        placeholder: '例如：主持人把石虎的耳後白斑比喻成「眼睛假面具」，超好記！',
        inserts: [
          { label: '＋ 插入句型：我聽到最有趣的重點是…', text: '我聽到最清楚有趣的重點是：＿＿。' }
        ]
      },
      {
        type: 'textarea', key: 'catchNote', label: '3. 我的 1 個抓漏或人腦補充（唸錯字、講太快，或漏掉哪個重點？）：',
        placeholder: '例如：主持人講話有點太快，而且忘了提醒大家不棄養寵物也很重要！',
        inserts: [
          { label: '＋ 插入句型：我發現主持人漏講了…', text: '我發現主持人講得有點快，而且如果換我講，我會補充：＿＿。' }
        ]
      }
    ]
  },
  step4: {
    title: '進階挑戰：體驗 Studio「報告／資訊圖表」或企劃第二集！',
    how: [
      '點選右側 Studio 的「報告（學習指南／簡報大綱）」或「資訊圖表（Infographic）」（視當日免費額度），觀察文字一鍵變身成視覺化重點！',
      '或者幫這檔節目構想「第二集特別企劃」（例如：改成正反方辯論「開發道路 vs. 保護石虎」）。'
    ],
    fields: [
      { type: 'textarea', key: 'bonusVisual', label: '寫下你體驗其他 Studio 視覺功能的心得，或你的第二集節目創意：', placeholder: '例如：我試了報告功能，它自動整理出名詞解釋表；下集我想做正反辯論！' }
    ]
  },
  classroomTitle: 'L09｜科普語音節目審查員',
  classroomGuide: '繳交方式（純文字超快！）：小組一起聽完後，請每位同學按「一鍵複製 Classroom 繳交文字」貼到 Google Classroom 問題回答欄送出！',
  buildClassroomText: d => [
    `🎧 聆聽版本：${d.listenSource || '（未勾選）'}｜好懂指數：${d.rating || '（未評分）'}`,
    `💡 我的 1 個收穫：${d.gainNote || '（尚未填寫）'}`,
    `🔍 我給 AI 的抓漏或補充：${d.catchNote || '（尚未填寫）'}`,
    d.bonusVisual ? `🌟 進階體驗／下集企劃：${d.bonusVisual}` : ''
  ].filter(Boolean).join('\n'),
  evaluate: d => ({
    core1: [
      { ok: Boolean(d.podcastStyle), text: '點選節目風格並組好中文客製指令' },
      { ok: Boolean(d.listenSource), text: '確認聆聽版本（小組生成或老師示範版）' }
    ],
    core2: [
      { ok: Boolean(d.rating), text: '幫 AI 節目打好懂指數星等' },
      { ok: (d.gainNote || '').trim().length >= 5, text: '寫下 1 個聆聽收穫' },
      { ok: (d.catchNote || '').trim().length >= 5, text: '寫下 1 個 AI 抓漏或人腦補充' }
    ],
    bonus: [
      { ok: (d.bonusVisual || '').trim().length >= 6, text: '完成 Studio 視覺功能體驗或第二集節目創意' }
    ]
  }),
  previews: {
    core1: d => d.podcastStyle || '尚未選擇節目風格',
    core2: d => d.catchNote ? `抓漏：${d.catchNote.slice(0, 28)}` : '尚未寫抓漏審查',
    bonus: d => d.bonusVisual ? d.bonusVisual.slice(0, 30) : '選做項目（可隨時挑戰）'
  },
  faqs: [
    { q: '語音摘要轉圈圈等了超過 4 分鐘還沒好怎麼辦？', a: '全班同時生成容易塞車！直接點開 Classroom 老師預錄的示範語音檔戴耳機聽，一樣可以 100% 完成今天的審查任務喔！' },
    { q: '生成出來變成講英文了怎麼辦？', a: '下次按生成前，記得先點語音摘要旁的「自訂（鉛筆圖示）」，把輸出語言切換成「中文（繁體）」再生成喔！' }
  ]
};
