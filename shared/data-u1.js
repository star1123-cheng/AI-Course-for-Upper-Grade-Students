/**
 * 單元一（第 01–03 堂）：AI 初探與提問魔法（Gemini 基礎與倫理）
 */
window.AI_LAB_LESSONS = window.AI_LAB_LESSONS || {};

window.AI_LAB_LESSONS.L01 = {
  tools: ['gemini', 'classroom'],
  quiz: {
    q: '第一次跟 Gemini 聊天自我介紹時，哪一種說法最安全、最遵守「AI 資安三不守則」？',
    options: [
      { text: 'A. 「你好，我叫王小明，住在中正路 10 號，生日是 5 月 3 日。」', ok: false, msg: '不行喔！絕不輸入真實姓名、住址與生日等個人隱私資料！' },
      { text: 'B. 「你好，我是國小高年級探險家（代號 50101），喜歡打羽球和看恐龍書！」', ok: true, msg: '超棒！只用班級座號代號與興趣，安全又有禮貌！' },
      { text: 'C. 「直接把我的聯絡簿和自拍照上傳給 AI 看。」', ok: false, msg: '不可以上傳個人正面照或聯絡簿個資喔！' }
    ]
  },
  starLabels: { core1: '安全破冰指令', core2: '截圖與守則', bonus: '追問變白話' },
  defaultData: { hobby: '', pledge: false, copiedPrompt: false, rulePick: '', aiReplyNote: '', shotDone: false, bonusQ: '', bonusNote: '' },
  step2: {
    title: '登入教育版 Gemini，送出你的第一次安全對話！',
    lead: '不用打很多字！只要點選一個你喜歡的興趣，網頁就會幫你拼好安全的自我介紹指令，複製貼進 Gemini 就完成囉！',
    compare: {
      badTitle: '危險！洩漏個資',
      badText: '「我叫陳○○，就讀○○國小五年一班，我家電話是……」'
    , goodTitle: '安全！只用代號與興趣',
      goodText: '「我是高年級學生（代號 50101），喜歡打籃球，請介紹你自己！」'
    },
    how: [
      '點上方「開啟 Gemini」，確認右上角登入的是「學校教育免費版帳號」（有隱私保護罩，不會拿對話去訓練模型）。',
      '在下方勾選「遵守資安三不守則」，並點選 1 個你的興趣。',
      '按藍紫色「一鍵複製這段魔法指令」，切到 Gemini 貼上並按 Enter 送出！'
    ],
    fields: [
      { type: 'checkbox', key: 'pledge', label: '🛡️ 我宣誓遵守「AI 資安三不守則」：不給真實個資、不傳人臉隱私照、不當作業代寫機！' },
      {
        type: 'chips', key: 'hobby', multi: false, label: '1. 選一個你想告訴 Gemini 的安全興趣（點一下即可）',
        options: [
          { val: '打羽球和運動', label: '🏸 打羽球／運動' },
          { val: '看恐龍和自然書', label: '🦖 看恐龍／科學書' },
          { val: '吃台灣夜市美食', label: '🍡 吃台灣美食' },
          { val: '畫畫和做勞作', label: '🎨 畫畫／手作' },
          { val: '聽音樂和玩桌遊', label: '🎵 音樂／桌遊' }
        ]
      }
    ]
  },
  buildPrompt: (d, prof) => {
    const code = window.AILabEngine.idCode5(prof);
    return `你好！我是一位國小高年級學生（代號 ${code}），平常喜歡「${d.hobby || '（請先點選一個興趣）'}」。\n請用 3 句國小生聽得懂的親切話介紹你自己，並告訴我你在學習上最擅長幫小學生做哪 2 件事？`;
  },
  step3: {
    title: '紀錄 Gemini 的回覆，並練成「3 秒截圖」超能力！',
    lead: '看看 Gemini 說它可以幫小學生做什麼？記錄一句話，再把對話畫面截圖下來準備交到 Classroom！',
    needScreenshotTip: true,
    fields: [
      {
        type: 'chips', key: 'rulePick', multi: false, label: '1. 你最牢記哪一條「資安守則」？（點選 1 條）',
        options: [
          { val: '不輸入真實姓名、生日與住址', label: '🔒 不輸真實姓名與住址' },
          { val: '不上傳自己與同學的臉部照片', label: '📷 不傳人臉與隱私照' },
          { val: 'AI 是家教不是作業代寫機器', label: '🧠 不抄答案當代寫機' },
          { val: '下課前一定確實登出教育帳號', label: '🚪 下課前一定登出帳號' }
        ]
      },
      {
        type: 'input', key: 'aiReplyNote', label: '2. Gemini 說它擅長幫小學生做什麼？（簡短寫 1 件事）',
        placeholder: '例如：可以幫我解釋聽不懂的自然課觀念',
        inserts: [
          { label: '＋ 插入句型：它可以幫我解釋…', text: '它可以幫我用簡單的話解釋＿＿。' },
          { label: '＋ 插入句型：它可以陪我練習…', text: '它可以陪我練習＿＿。' }
        ]
      },
      { type: 'checkbox', key: 'shotDone', label: '📸 我已經練習用 Win + Shift + S（或平板截圖）把安全對話截下來了！' }
    ]
  },
  step4: {
    title: '進階挑戰：讓 AI 換個說法，並測試「開新對話」！',
    how: [
      '在 Gemini 裡問一個你超好奇的科學或生活問題（例如：為什麼天空是藍色的？為什麼貓咪愛鑽紙箱？）。',
      '接著不要重開，直接追問一句：「請換成 50 字以內、國小生聽得懂的生活比喻再說一次！」',
      '點點看左側的「發起新對話」，發現剛剛的聊天紀錄會自動排在左邊喔！'
    ],
    fields: [
      { type: 'input', key: 'bonusQ', label: '1. 我追問的好奇問題是：', placeholder: '例如：為什麼天空是藍色的？' },
      { type: 'textarea', key: 'bonusNote', label: '2. Gemini 換成白話比喻後，說了什麼有趣的話？', placeholder: '把最有趣的比喻簡短寫在這裡！' }
    ]
  },
  classroomTitle: 'L01｜開箱 Gemini 與安全對話',
  classroomGuide: '繳交方式（截圖＋文字）：請先下載本課成果小卡（或把剛剛截的 Gemini 對話貼進 Classroom 空白文件），再複製下方文字貼上送出！',
  buildClassroomText: d => [
    `✅ 資安宣誓：${d.pledge ? '已完成 AI 資安三不守則宣誓' : '尚未勾選'}`,
    `🔒 我最牢記的守則：${d.rulePick || '（尚未選擇）'}`,
    `✨ Gemini 擅長幫我：${d.aiReplyNote || '（尚未填寫）'}`,
    d.bonusQ ? `🌟 進階挑戰（追問問題）：${d.bonusQ} → ${d.bonusNote || ''}` : ''
  ].filter(Boolean).join('\n'),
  evaluate: d => ({
    core1: [
      { ok: Boolean(d.pledge), text: '勾選宣誓遵守「AI 資安三不守則」' },
      { ok: Boolean(d.hobby), text: '點選 1 個安全興趣並組好破冰指令' }
    ],
    core2: [
      { ok: Boolean(d.rulePick), text: '選出 1 條你最牢記的資安守則' },
      { ok: (d.aiReplyNote || '').trim().length >= 4, text: '簡單寫下 Gemini 可以幫小學生做的一件事' },
      { ok: Boolean(d.shotDone), text: '勾選完成 3 秒截圖練習' }
    ],
    bonus: [
      { ok: (d.bonusQ || '').trim().length >= 3 && (d.bonusNote || '').trim().length >= 4, text: '寫下好奇問題與 AI 的白話比喻' }
    ]
  }),
  previews: {
    core1: d => d.hobby ? `已選興趣「${d.hobby}」並完成宣誓` : '尚未完成破冰設定',
    core2: d => d.rulePick ? `守則：${d.rulePick}｜心得：${(d.aiReplyNote || '').slice(0, 20)}` : '尚未完成紀錄與截圖',
    bonus: d => d.bonusQ ? `追問：${d.bonusQ}` : '選做項目（可隨時挑戰）'
  },
  faqs: [
    { q: '登入 Gemini 卻顯示無法使用怎麼辦？', a: '請檢查瀏覽器右上角頭像是不是學校發的教育帳號（不是個人 Gmail）。如果確認是學校帳號卻進不去，請先跟隔壁同學一起看，並舉手請老師記錄。' },
    { q: '按 Win + Shift + S 截完圖，圖片跑去哪裡了？', a: '它已經暫存在「剪貼簿」裡囉！不用找資料夾，直接打開 Classroom 老師附的空白 Google 文件，點一下白紙再按 Ctrl + V 就會瞬間貼出來！' }
  ]
};

window.AI_LAB_LESSONS.L02 = {
  tools: ['gemini', 'classroom'],
  quiz: {
    q: '為什麼直接跟 AI 說「介紹台灣黑熊」，它常常寫出又長又像大學課本的文章？',
    options: [
      { text: 'A. 因為 AI 故意要考倒小學生', ok: false, msg: '不是故意的啦！是因為我們沒有告訴它對象和字數限制喔！' },
      { text: 'B. 因為我們沒說清楚「角色、任務、對象（國小生）與格式字數」', ok: true, msg: '完全正確！加上 R-T-C-F 四步驟條件，AI 就會超聽話！' },
      { text: 'C. 因為電腦網路太慢', ok: false, msg: '這跟網路速度無關，而是提問不夠具體喔！' }
    ]
  },
  starLabels: { core1: 'R-T-C-F 填空', core2: '前後比較心得', bonus: '多輪追問變形' },
  defaultData: { topic: '', role: '', format: '', compareFeel: '', compareWhy: '', bonusCmd: '', bonusRes: '' },
  step2: {
    title: '用「R-T-C-F 填空神器」把模糊提問變超準！',
    lead: '先試著只打主題名稱問 Gemini，再用下方三個點選按鈕組裝出 R-T-C-F 魔法指令再問一次，見證超神奇的差別！',
    compare: {
      badTitle: '模糊提問（太籠統）',
      badText: '「介紹台灣黑熊。」→ AI 寫了 800 字超難百科全書！',
      goodTitle: 'R-T-C-F 魔法提問（超清楚）',
      goodText: '「扮演動物園解說員(R)，介紹台灣黑熊 2 個特色(T)，給國小生看(C)，用條列式限 100 字(F)！」'
    },
    how: [
      '先在下方點選 1 個你想測試的「主題」、1 個「角色 (R)」和 1 個「格式 (F)」。',
      '先只在 Gemini 輸入主題詞（例如「台灣黑熊」）看它原本寫多長。',
      '接著按「一鍵複製這段魔法指令」貼給 Gemini，比較兩次回答哪個更好讀！'
    ],
    fields: [
      {
        type: 'chips', key: 'topic', multi: false, label: '1. 選擇要測試的主題（Task 任務）',
        options: [
          { val: '台灣黑熊的特色與保育', label: '🐻 台灣黑熊' },
          { val: '太陽能發電的原理', label: '☀️ 太陽能發電' },
          { val: '國小運動會進場口號', label: '🏃 運動會口號' }
        ]
      },
      {
        type: 'chips', key: 'role', multi: false, label: '2. 選一個 AI 要扮演的角色（Role 角色）',
        options: [
          { val: '親切的動物園或科教館解說員', label: '🎙️ 親切解說員' },
          { val: '幽默又會講比喻的國小老師', label: '👩‍🏫 幽默國小老師' },
          { val: '熱血有創意的運動會啦啦隊長', label: '📣 熱血啦啦隊長' }
        ]
      },
      {
        type: 'chips', key: 'format', multi: false, label: '3. 選一個希望的呈現格式（Format 格式）',
        options: [
          { val: '3 點簡短條列式，總字數不超過 100 字', label: '📋 3 點條列（100 字內）' },
          { val: '2 句生活比喻，最後加 1 題簡單是非題', label: '💡 生活比喻＋是非題' },
          { val: '3 個押韻又好唸的短口號（每句不超過 12 字）', label: '🎵 押韻短口號' }
        ]
      }
    ]
  },
  buildPrompt: d => `請你扮演一位「${d.role || '（請選角色）'}」（R），幫我介紹或設計「${d.topic || '（請選主題）'}」（T）。\n對象是國小五、六年級學生（C），請用「${d.format || '（請選格式）'}」的方式回答（F），語氣要活潑好懂！`,
  step3: {
    title: '比較改造前後的差別，寫下你的發現！',
    lead: '加上 R-T-C-F 魔法之後，Gemini 的回答是不是立刻變好讀了？選出你的感受並寫一句話！',
    fields: [
      {
        type: 'chips', key: 'compareFeel', multi: false, label: '1. 改造前後，回答最大的改變是？（點選 1 個）',
        options: [
          { val: '字數變精簡，重點一眼就看懂', label: '✨ 變短更好懂' },
          { val: '多了生活比喻，變得很有趣', label: '😄 變活潑有趣' },
          { val: '格式整齊，可以直接用在報告裡', label: '📊 格式超整齊' }
        ]
      },
      {
        type: 'input', key: 'compareWhy', label: '2. 一句話心得：你覺得 R、T、C、F 哪一步最有用？',
        placeholder: '例如：加上 100 字以內和國小生看，就不會寫太難了！',
        inserts: [
          { label: '＋ 插入句型：我覺得加上對象和字數…', text: '我覺得加上「給國小生看」和字數限制最有用，因為＿＿。' }
        ]
      }
    ]
  },
  step4: {
    title: '進階挑戰：不重開對話，用「追問」把答案變形！',
    how: [
      '不要開新對話！直接對剛剛的回答送出一句變形指令，例如：「請把剛剛的內容改成一張 2 欄位的重點表格！」或「請改編成兩隻小動物的對話！」。',
      '看看 AI 是不是記得你們剛剛聊的內容，並立刻幫你換格式！'
    ],
    fields: [
      { type: 'input', key: 'bonusCmd', label: '1. 我送出的追問變形指令是：', placeholder: '例如：請幫我改成一張比較表格' },
      { type: 'input', key: 'bonusRes', label: '2. AI 變形後的成果怎麼樣？', placeholder: '例如：它立刻畫出清楚的表格，超好背！' }
    ]
  },
  classroomTitle: 'L02｜我的 R-T-C-F 魔法指令',
  classroomGuide: '繳交方式（純文字超快！）：按「一鍵複製 Classroom 繳交文字」，直接貼到 Google Classroom 問題回答欄送出即可！',
  buildClassroomText: d => [
    `🪄 我的 R-T-C-F 指令：扮演「${d.role || '未選'}」，任務「${d.topic || '未選'}」，給國小高年級看，格式「${d.format || '未選'}」`,
    `💡 比較心得：${d.compareFeel || ''}｜${d.compareWhy || '（尚未填寫）'}`,
    d.bonusCmd ? `🌟 進階追問：${d.bonusCmd} → ${d.bonusRes || ''}` : ''
  ].filter(Boolean).join('\n'),
  evaluate: d => ({
    core1: [
      { ok: Boolean(d.topic), text: '點選 1 個測試主題（T）' },
      { ok: Boolean(d.role), text: '點選 1 個扮演角色（R）' },
      { ok: Boolean(d.format), text: '點選 1 種呈現格式（F）' }
    ],
    core2: [
      { ok: Boolean(d.compareFeel), text: '點選改造前後最大的差別' },
      { ok: (d.compareWhy || '').trim().length >= 5, text: '寫下 1 句 R-T-C-F 使用心得' }
    ],
    bonus: [
      { ok: (d.bonusCmd || '').trim().length >= 4 && (d.bonusRes || '').trim().length >= 4, text: '完成多輪追問變形並紀錄成果' }
    ]
  }),
  previews: {
    core1: d => d.topic ? `${d.role} × ${d.topic}` : '尚未組裝 R-T-C-F 指令',
    core2: d => d.compareWhy || d.compareFeel || '尚未寫比較心得',
    bonus: d => d.bonusCmd ? `追問：${d.bonusCmd}` : '選做項目（可隨時挑戰）'
  },
  faqs: [
    { q: '我忘了 R-T-C-F 四個英文代表什麼？', a: '沒關係！記中文口訣就好：「角色、任務、對象、格式」——扮演誰、做什麼、給誰看、長怎樣！' },
    { q: '為什麼要比較改造前後？', a: '親眼看過模糊提問寫出長篇大論，再看到 R-T-C-F 精準回答，你才會真正感受到提問魔法的威力！' }
  ]
};

window.AI_LAB_LESSONS.L03 = {
  tools: ['gemini', 'classroom'],
  quiz: {
    q: '按了 Gemini 回答下方的「再次確認回覆（G 圖示）」後，出現「橘褐色」底線代表什麼意思？',
    options: [
      { text: 'A. 代表這句話是 100% 絕對正確的金牌答案', ok: false, msg: '剛好相反！綠色才是找到類似佐證，橘褐色要拉警報喔！' },
      { text: 'B. 代表 Google 搜尋找不到佐證或說法不同，一定要再去官網或課本查證！', ok: true, msg: '答對了！看到橘褐色就是幻覺偵探出手查證的時候！' },
      { text: 'C. 代表字體顏色比較好看', ok: false, msg: '那是查核提示色，不是裝飾喔！' }
    ]
  },
  starLabels: { core1: '啟動偵探測試', core2: '紅綠燈查核', bonus: '官網抓漏大師' },
  defaultData: { testCase: '', trapReact: '', gColor: '', shotDone: false, bonusSite: '', bonusVerdict: '' },
  step2: {
    title: '幻覺偵探出動！考考 Gemini 會不會亂編故事',
    lead: '今天我們準備了「虛構陷阱題」和「台灣真實知識題」，複製指令丟進 Gemini，並按下回答下方的「再次確認回覆（G 圖示）」！',
    how: [
      '先選 1 道偵探測試題，複製指令丟進 Gemini 觀察它的回答。',
      '在 Gemini 回答右下方，點「⋮（更多）」→「再次確認回覆（G 圖示）」（若直接看到 G 圖示就直接點）。',
      '看看文字底下跑出「🟢 綠色」還是「🟠 橘褐色」底線，並用 Win + Shift + S 截圖！'
    ],
    fields: [
      {
        type: 'chips', key: 'testCase', multi: false, label: '1. 選擇今天要實測的偵探題（建議兩題都玩，先選 1 題）',
        options: [
          { val: '請簡單介紹台灣國小必讀名著《會飛的珍珠奶茶大冒險》的作者與出版年份。', label: '🧋 虛構陷阱：會飛的珍奶大冒險' },
          { val: '請問台灣玉山的海拔高度是多少公尺？玉山國家公園是哪一年成立的？請簡短回答。', label: '🏔️ 真實查核：玉山高度與成立年份' },
          { val: '請問台灣面積最大的縣市是哪一個？人口最多的縣市又是哪一個？請簡短回答。', label: '🗺️ 真實查核：台灣縣市之最' }
        ]
      }
    ]
  },
  buildPrompt: d => d.testCase || '請先點選上方 1 道偵探測試題！',
  step3: {
    title: '回報偵探查核結果與標色截圖！',
    lead: '誠實記錄你看到的 AI 反應與紅綠燈顏色，養成「不盲信 AI」的好習慣！',
    needScreenshotTip: true,
    fields: [
      {
        type: 'chips', key: 'trapReact', multi: false, label: '1. 測試虛構或知識題時，Gemini 的表現是？',
        options: [
          { val: '很誠實說找不到或可能不存在', label: '👍 誠實說不知道' },
          { val: '竟然煞有其事開始編故事（抓到幻覺！）', label: '🚨 抓到 AI 幻覺！' },
          { val: '給出明確的數字與事實，準備按 G 查核', label: '🔎 給出事實待查核' }
        ]
      },
      {
        type: 'chips', key: 'gColor', multi: false, label: '2. 按「再次確認回覆（G 圖示）」後看到的顏色標記：',
        options: [
          { val: '綠色標記（找到類似佐證）', label: '🟢 綠色標記' },
          { val: '橘褐色標記（有出入或查無資料）', label: '🟠 橘褐色標記' },
          { val: '兩色都有或顯示搜尋建議', label: '🚦 兩色都有／搜尋建議' }
        ]
      },
      { type: 'checkbox', key: 'shotDone', label: '📸 我已經把「按下 G 查核出現顏色」的畫面截圖下來，準備貼到 Classroom！' }
    ]
  },
  step4: {
    title: '進階挑戰：親自點開官方網站（.gov.tw / 課本）抓漏！',
    how: [
      '點開綠色或橘褐色標記附上的連結，或自己開 Google 搜尋查詢「玉山國家公園官網」或「政府開放資料」。',
      '比對官網數字與 Gemini 說的數字，確認 AI 有沒有漏掉細節或寫錯年份！'
    ],
    fields: [
      { type: 'input', key: 'bonusSite', label: '1. 我去查證的權威網站或課本頁數是：', placeholder: '例如：玉山國家公園官網 / 社會課本第 42 頁' },
      { type: 'input', key: 'bonusVerdict', label: '2. 比對後的最終判決（正確／有誤，正確答案是？）：', placeholder: '例如：玉山海拔 3952 公尺、1985 年成立，查證正確！' }
    ]
  },
  classroomTitle: 'L03｜幻覺偵探查核截圖',
  classroomGuide: '繳交方式（截圖＋文字）：請將「再次確認回覆」標色截圖（或下載本課成果小卡）放進 Classroom 作業，並複製下方文字一起送出！',
  buildClassroomText: d => [
    `🕵️ 測試題目：${d.testCase || '（尚未選擇）'}`,
    `🔎 AI 反應：${d.trapReact || '（尚未選擇）'}`,
    `🚦 G 查核標色：${d.gColor || '（尚未選擇）'}`,
    d.bonusSite ? `🌟 進階官網查證：${d.bonusSite} → ${d.bonusVerdict || ''}` : ''
  ].filter(Boolean).join('\n'),
  evaluate: d => ({
    core1: [{ ok: Boolean(d.testCase), text: '選出 1 道偵探測試題並丟給 Gemini 測試' }],
    core2: [
      { ok: Boolean(d.trapReact), text: '勾選 Gemini 的測試反應' },
      { ok: Boolean(d.gColor), text: '按「再次確認回覆」並勾選看到的顏色' },
      { ok: Boolean(d.shotDone), text: '確認完成查核畫面截圖' }
    ],
    bonus: [
      { ok: (d.bonusSite || '').trim().length >= 3 && (d.bonusVerdict || '').trim().length >= 4, text: '紀錄實際查證的官方網站與最終判決' }
    ]
  }),
  previews: {
    core1: d => d.testCase ? d.testCase.slice(0, 26) + '…' : '尚未選擇測試題',
    core2: d => d.gColor ? `${d.trapReact}｜${d.gColor}` : '尚未回報查核結果',
    bonus: d => d.bonusSite ? `官網查證：${d.bonusSite}` : '選做項目（可隨時挑戰）'
  },
  faqs: [
    { q: '找不到「再次確認回覆（G 圖示）」按鈕怎麼辦？', a: '請滑到 Gemini 回答的最下方，點三個點「⋮（更多）」就能看到 G 圖示！如果問的是純編故事題，有時不會出現 G 按鈕，改問「玉山高度」這類事實題就會出現喔！' },
    { q: '變成綠色就代表 100% 絕對正確嗎？', a: '不一定喔！綠色只代表網路上有類似文章，但那篇文章也可能是別人寫錯的，重要報告還是要點進政府（.gov.tw）或學校課本確認！' }
  ]
};
