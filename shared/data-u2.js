/**
 * 單元二（第 04–06 堂）：Gemini 學習家教與創作工坊
 */
window.AI_LAB_LESSONS = window.AI_LAB_LESSONS || {};

window.AI_LAB_LESSONS.L04 = {
  tools: ['gemini', 'classroom'],
  quiz: {
    q: '寫作業遇到不會的數學或自然題目時，哪一種用 AI 的方法才能讓「自己的大腦」真的變聰明？',
    options: [
      { text: 'A. 叫 AI 直接給最終答案，全部照抄交作業', ok: false, msg: '這就像請機器人幫你舉重，最後是機器人長肌肉，大腦沒練到喔！' },
      { text: 'B. 請 AI 當蘇格拉底家教，每次只給一個小提示並反問我，靠自己想出解法', ok: true, msg: '超棒！讓 AI 一步步引導思考，才會真正學會！' },
      { text: 'C. 把整張印有姓名和座號的考卷拍起來上傳', ok: false, msg: '不行！不能上傳考卷上的個人姓名與隱私資訊喔！' }
    ]
  },
  starLabels: { core1: '召喚家教咒語', core2: '2 回合想通筆記', bonus: '圖卡／費曼挑戰' },
  defaultData: { topicPick: '', roundsOk: false, keyHint: '', myExplain: '', bonusMode: '', bonusNote: '' },
  step2: {
    title: '召喚「不洩題的蘇格拉底家教」！',
    lead: '選 1 個你想弄懂的高年級課業觀念，複製下方家教咒語貼進 Gemini，體驗「它只給線索、你動腦回答」的闖關樂趣！',
    how: [
      '點選下方 1 個高年級常見卡關題目（也可以自己想一個觀念）。',
      '按「一鍵複製這段魔法指令」貼給 Gemini（若介面有「引導式學習 Guided Learning」按鈕也可以一起打開）。',
      '認真回答 Gemini 反問你的小問題，至少跟它互動 2 個來回！'
    ],
    fields: [
      {
        type: 'chips', key: 'topicPick', multi: false, label: '1. 選 1 個想請 AI 家教一步步教我的觀念',
        options: [
          { val: '為什麼分數除法要變成「乘以倒數」？', label: '➗ 數學：分數除法為什麼乘倒數' },
          { val: '日食和月食是怎麼發生的？有什麼不同？', label: '🌒 自然：日食與月食的差別' },
          { val: '英文的 many 和 much 什麼時候用哪一個？', label: '🔤 英語：many 與 much 怎麼分' },
          { val: '為什麼電磁鐵通電就會有磁力？怎麼讓它變強？', label: '🧲 自然：電磁鐵怎麼變強' }
        ]
      }
    ]
  },
  buildPrompt: d => `請當我的國小高年級耐心家教！我有點搞不懂這個問題：「${d.topicPick || '（請先點選 1 個觀念）'}」。\n請「不要」一次把完整答案全部講完！請先用一個簡單的生活比喻提示我，再問我一個小問題，等我回答之後再帶我做下一步。`,
  step3: {
    title: '紀錄讓你突然想通的「關鍵小提示」！',
    lead: '至少跟 Gemini 來回聊 2 次後，用你自己的白話記下重點（打字慢可用句型按鈕或麥克風語音輸入）。',
    needScreenshotTip: true,
    fields: [
      { type: 'checkbox', key: 'roundsOk', label: '💬 我真的自己回答了 AI 家教的提問，完成至少 2 個來回對話！' },
      {
        type: 'input', key: 'keyHint', label: '1. Gemini 給了我哪一個「關鍵小提示或比喻」讓我懂了？',
        placeholder: '例如：它用披薩切塊比喻分數除法，我一下子就懂了！',
        inserts: [
          { label: '＋ 插入句型：它用＿＿比喻…', text: '它用＿＿來比喻，讓我突然想通了！' }
        ]
      },
      {
        type: 'textarea', key: 'myExplain', label: '2. 用我自己的話講一次這個觀念（不複製貼上！）：',
        placeholder: '試著用 1–2 句自己的話寫下來！',
        inserts: [
          { label: '＋ 插入句型：原來是因為…', text: '原來這個觀念的重點就是＿＿。' }
        ]
      }
    ]
  },
  step4: {
    title: '進階挑戰：純題目圖卡上傳 或 費曼學習法（換我教 AI）！',
    how: [
      '挑戰 A（多模態）：下載老師在 Classroom 放的「純題目圖卡（無姓名人臉）」，點 Gemini 輸入框「＋」上傳圖片，開啟「引導式學習」互動 3 回合。',
      '挑戰 B（我來教 AI）：對 Gemini 說「請扮演國小二年級學弟，我用自己的話解釋剛剛的觀念給你聽，聽完請幫我打 1–5 顆星分數！」。'
    ],
    fields: [
      {
        type: 'chips', key: 'bonusMode', multi: false, label: '我選的進階挑戰是：',
        options: [
          { val: '上傳純題目圖卡互動解題', label: '🖼️ 上傳純題目圖卡' },
          { val: '費曼學習法：我教 AI 學弟並拿分數', label: '🎓 我教 AI 學弟拿分數' }
        ]
      },
      { type: 'input', key: 'bonusNote', label: '紀錄進階成果（例如 AI 學弟給我幾顆星？建議是什麼？）：', placeholder: '例如：AI 學弟給我 4 顆星，建議我多舉一個例子！' }
    ]
  },
  classroomTitle: 'L04｜蘇格拉底家教闖關',
  classroomGuide: '繳交方式（截圖或文字二選一！）：可以複製下方文字直接貼到 Classroom，或下載本課成果小卡／貼上 AI 對話截圖繳交！',
  buildClassroomText: d => [
    `🧠 挑戰觀念：${d.topicPick || '（尚未選擇）'}`,
    `💡 AI 給的關鍵提示：${d.keyHint || '（尚未填寫）'}`,
    `✍️ 我用自己的話解釋：${d.myExplain || '（尚未填寫）'}`,
    d.bonusMode ? `🌟 進階挑戰（${d.bonusMode}）：${d.bonusNote || ''}` : ''
  ].filter(Boolean).join('\n'),
  evaluate: d => ({
    core1: [{ ok: Boolean(d.topicPick), text: '點選 1 個想弄懂的觀念並複製家教咒語' }],
    core2: [
      { ok: Boolean(d.roundsOk), text: '勾選確認與 AI 家教完成 2 回合以上互動' },
      { ok: (d.keyHint || '').trim().length >= 4, text: '寫下 AI 給的關鍵提示或比喻' },
      { ok: (d.myExplain || '').trim().length >= 6, text: '用自己的話寫出學到的觀念' }
    ],
    bonus: [
      { ok: Boolean(d.bonusMode) && (d.bonusNote || '').trim().length >= 4, text: '完成純題目圖卡或費曼學習法並紀錄成果' }
    ]
  }),
  previews: {
    core1: d => d.topicPick || '尚未挑選觀念',
    core2: d => d.myExplain ? d.myExplain.slice(0, 32) : '尚未紀錄想通筆記',
    bonus: d => d.bonusMode ? `${d.bonusMode}：${d.bonusNote}` : '選做項目（可隨時挑戰）'
  },
  faqs: [
    { q: 'Gemini 不小心直接把答案全部講出來了怎麼辦？', a: '立刻當個嚴格的小主人，回它一句：「等等！不要直接告訴我答案，請只給我一個線索就好！」它就會馬上道歉並改成出提示喔！' },
    { q: '打字回答 AI 的反問好慢怎麼辦？', a: '可以點 Gemini 輸入框旁邊的「🎤 麥克風」直接用說的，或簡短回關鍵字就好！' }
  ]
};

window.AI_LAB_LESSONS.L05 = {
  tools: ['gemini', 'googleDocs', 'classroom'],
  quiz: {
    q: '請 AI 幫自己的作文做健檢時，哪一種做法最能保留「自己的原創聲音」又讓文筆變好？',
    options: [
      { text: 'A. 叫 AI 幫我把整篇文章重寫成大人作家的口氣，然後全部複製貼上', ok: false, msg: '那樣就不像你寫的了，而且老師一眼就會看出滿滿 AI 腔喔！' },
      { text: 'B. 請 AI 先抓錯字、給 3 個修句子的點子，我再挑 1 個並改成自己的真實經驗', ok: true, msg: '太棒了！AI 當教練給建議，真正動筆修改的是你自己！' },
      { text: 'C. 完全不看 AI 找出的錯字，直接跳過', ok: false, msg: '抓錯字和標點符號是 AI 最實用的基本幫忙喔！' }
    ]
  },
  starLabels: { core1: '啟動寫作教練', core2: '金句升級對照', bonus: 'Canvas／自寫短文' },
  defaultData: { focusAsk: '', typoCount: '', beforeSent: '', afterSent: '', bonusOwn: '' },
  sampleMaterial: {
    title: '老師準備好的範例短文：《難忘的吃冰經驗》（內藏 3 個錯字喔！）',
    desc: '不用現場硬憋作文！一般任務直接按下面按鈕複製這篇短文，連同魔法指令丟給 Gemini 抓錯字與給點子！',
    content: '星期天的下午天氣好熱，我和家人一起去街口吃芒果冰。這碗冰看起來很票亮，上面鋪滿了黃色的芒果塊。我舀起一大口放進嘴裡，覺的冰冰涼涼的好好吃，我好開心！下次放假我還要再來吃一次，真是一次難望的經驗。'
  },
  step2: {
    title: '請 Gemini 當寫作教練：抓錯字 ＋ 給修句點子！',
    lead: '點選你想讓教練幫忙的重點，網頁會自動把《難忘的吃冰經驗》和教練咒語合在一起，一鍵複製貼給 Gemini！',
    compare: {
      badTitle: '修改前（太簡單平淡）',
      badText: '「我舀起一大口放進嘴裡，覺的冰冰涼涼的好好吃，我好開心！」',
      goodTitle: '修改後（加入五感＋自己的話）',
      goodText: '「我舀起一大匙金黃色的芒果冰，酸甜的冰沙瞬間在舌尖融化，涼得我忍不住笑出聲！」'
    },
    how: [
      '先自己讀讀看上面的範例短文，猜猜哪 3 個字寫錯了（提示：票、覺的、難望）。',
      '點選下方 1 個想加強的寫作方向，按「一鍵複製這段魔法指令」貼進 Gemini。',
      '看看 Gemini 幫你抓出哪幾個錯字，以及給了哪 3 種變生動的句子點子！'
    ],
    fields: [
      {
        type: 'chips', key: 'focusAsk', multi: false, label: '1. 想請寫作教練幫最平淡的句子加入哪種升級魔法？',
        options: [
          { val: '加入「視覺、味覺或觸覺」等五感描寫', label: '👀 加入五感畫面感' },
          { val: '換成更生動有趣的動詞和形容詞', label: '⚡ 換成超生動動詞' },
          { val: '加上一個可愛的生活比喻', label: '💡 加上有趣比喻' }
        ]
      }
    ]
  },
  buildPrompt: d => `請當溫柔的國小寫作教練，請「不要」幫我整篇重寫！\n請針對下面這篇短文做 2 件事：\n1. 找出裡面的錯別字並告訴我正確寫法。\n2. 挑出最平淡的一句話，幫我「${d.focusAsk || '（請先點選升級魔法）'}」，給我 3 種適合國小生語氣的改寫點子，讓我自己挑！\n\n【短文內容】\n星期天的下午天氣好熱，我和家人一起去街口吃芒果冰。這碗冰看起來很票亮，上面鋪滿了黃色的芒果塊。我舀起一大口放進嘴裡，覺的冰冰涼涼的好好吃，我好開心！下次放假我還要再來吃一次，真是一次難望的經驗。`,
  step3: {
    title: '挑 1 個點子並改成「自己的話」，完成金句升級！',
    lead: '不要整句照抄 AI！把裡面的口味或動作換成你自己的真實經驗，讀起來才像你寫的喔！',
    fields: [
      {
        type: 'chips', key: 'typoCount', multi: false, label: '1. 你跟 Gemini 一共在短文裡抓出幾個錯別字？',
        options: [
          { val: '3 個錯字（票亮→漂亮、覺的→覺得、難望→難忘）', label: '🎯 3 個錯字全部抓到！' },
          { val: '2 個錯字，我再去確認第 3 個', label: '🔎 找到 2 個錯字' }
        ]
      },
      {
        type: 'input', key: 'beforeSent', label: '2. 修改前（原本平淡的句子）：',
        placeholder: '例如：我舀起一大口放進嘴裡，覺得冰冰涼涼的好好吃，我好開心！',
        inserts: [
          { label: '＋ 直接帶入範例平淡句', text: '我舀起一大口放進嘴裡，覺得冰冰涼涼的好好吃，我好開心！' }
        ]
      },
      {
        type: 'textarea', key: 'afterSent', label: '3. 修改後（我挑點子再自己微調的升級金句）：',
        placeholder: '試著換成你愛吃的冰口味或加入你自己的感受！',
        inserts: [
          { label: '＋ 插入句型：我舀起一大口＿＿冰…', text: '我舀起一大口＿＿冰放進嘴裡，＿＿瞬間在嘴裡化開，＿＿！' }
        ]
      }
    ]
  },
  step4: {
    title: '進階挑戰：健檢自己寫的短文，或體驗 Canvas 畫布！',
    how: [
      '貼入一段你自己寫的 50–150 字生活小日記，請 Gemini 稱讚 2 個優點、給 2 個修改建議。',
      '如果 Gemini 輸入框下方有「Canvas」按鈕，點開它試著用滑鼠反白其中一句話請 AI 局部修改，最後點右上角「匯出至 Google 文件」！（沒有 Canvas 按鈕可用左右雙視窗對照 Google 文件修改）。'
    ],
    fields: [
      { type: 'textarea', key: 'bonusOwn', label: '寫下 AI 稱讚你原創文章的 1 個優點，或你使用 Canvas 的心得：', placeholder: '例如：AI 說我描寫校外教學搭遊覽車的心情很真實！' }
    ]
  },
  classroomTitle: 'L05｜文章健檢升級一句話',
  classroomGuide: '繳交方式（純文字超快！）：按「一鍵複製 Classroom 繳交文字」，直接貼到 Google Classroom 問題回答欄送出即可！',
  buildClassroomText: d => [
    `🔍 錯字抓蟲：${d.typoCount || '（尚未勾選）'}`,
    `📝 修改前：${d.beforeSent || '（尚未填寫）'}`,
    `✨ 修改後（我的升級金句）：${d.afterSent || '（尚未填寫）'}`,
    d.bonusOwn ? `🌟 進階挑戰（自寫文章／Canvas）：${d.bonusOwn}` : ''
  ].filter(Boolean).join('\n'),
  evaluate: d => ({
    core1: [{ ok: Boolean(d.focusAsk), text: '點選升級魔法並複製寫作教練指令' }],
    core2: [
      { ok: Boolean(d.typoCount), text: '確認抓出短文中的錯別字' },
      { ok: (d.beforeSent || '').trim().length >= 5, text: '填入修改前的句子' },
      { ok: (d.afterSent || '').trim().length >= 8, text: '寫出自己微調後的升級金句' }
    ],
    bonus: [
      { ok: (d.bonusOwn || '').trim().length >= 6, text: '完成個人短文健檢或 Canvas 體驗紀錄' }
    ]
  }),
  previews: {
    core1: d => d.focusAsk || '尚未選擇升級魔法',
    core2: d => d.afterSent ? `金句：${d.afterSent.slice(0, 30)}` : '尚未寫出升級金句',
    bonus: d => d.bonusOwn ? d.bonusOwn.slice(0, 30) : '選做項目（可隨時挑戰）'
  },
  faqs: [
    { q: '我的 Gemini 畫面上沒有看到「Canvas」按鈕怎麼辦？', a: '完全沒問題！一般任務不需要用到 Canvas；進階任務也可以左邊開 Google 文件、右邊開 Gemini，對照著改一樣超好用！' },
    { q: '為什麼不能讓 AI 整篇幫我改？', a: '因為真實的回憶和感受只有你有！把 AI 的點子換成你愛吃的食物或親身經歷，文章才會有溫度喔！' }
  ]
};

window.AI_LAB_LESSONS.L06 = {
  tools: ['gemini', 'classroom'],
  quiz: {
    q: '如果使用 AI 創作圖片或互動小工具，哪一條是絕對不可跨越的「安全與著作權紅線」？',
    options: [
      { text: 'A. 不能生成同學、老師或真人的臉孔照片，且公開使用要標註「AI 輔助生成」', ok: true, msg: '答對了！保護肖像權、防範深偽詐騙，並誠實標註 AI 輔助！' },
      { text: 'B. 可以偷拍同學照片叫 AI 惡搞合成', ok: false, msg: '絕對不行！這侵犯肖像權而且會傷害同學喔！' },
      { text: 'C. AI 畫的圖假裝成自己手畫的去投稿比賽', ok: false, msg: '不行喔！誠實標註是最基本的數位公民素養！' }
    ]
  },
  starLabels: { core1: '訂做小幫手', core2: '實測 2 回合', bonus: '升級規則／吉祥物' },
  defaultData: { helperType: '', helperName: '', helperTheme: '', testOk: false, testNote: '', safetyCheck: false, bonusWork: '' },
  step2: {
    title: '套用模板改 2 個詞，訂做你的專屬學習小幫手！',
    lead: '挑一種小幫手模板、幫它取個酷炫名字、選個風格，網頁立刻組裝出啟動指令，丟進 Gemini 就能開玩！',
    how: [
      '選一個想做的小幫手（成語小劇場官 或 英文單字闖關官）。',
      '幫它取個好玩的名字（例如「成語大偵探」、「單字超人」），再選一個風格或主題。',
      '按「一鍵複製這段魔法指令」貼給 Gemini，立刻跟它玩完 2 個回合！'
    ],
    fields: [
      {
        type: 'chips', key: 'helperType', multi: false, label: '1. 選擇要訂做的小幫手類型',
        options: [
          { val: 'idiom', label: '🎭 成語小劇場編劇' },
          { val: 'english', label: '🔤 英文單字闖關官' }
        ]
      },
      { type: 'input', key: 'helperName', label: '2. 幫你的小幫手取個響亮名字（至少 2 字）', placeholder: '例如：成語偵探喵、單字挑戰王' },
      {
        type: 'chips', key: 'helperTheme', multi: false, label: '3. 選擇它的風格／出題主題',
        options: [
          { val: '搞笑校園風格', label: '😄 搞笑校園風' },
          { val: '冒險偵探風格', label: '🕵️ 冒險偵探風' },
          { val: '動物與食物主題', label: '🐾 動物／食物主題' },
          { val: '運動與生活主題', label: '⚽ 運動／生活主題' }
        ]
      }
    ]
  },
  buildPrompt: d => {
    const name = d.helperName || '我的學習小幫手';
    const theme = d.helperTheme || '搞笑校園風格';
    if (d.helperType === 'english') {
      return `現在開始你是我的專屬英文小幫手「${name}」！\n請遵守以下規則：\n1. 每次只出 1 個國小高年級常用的「${theme}」相關英文單字，給我中文提示和第一個字母，讓我拼出來。\n2. 等我回答後再揭曉對錯、給我一句超好記的口訣，然後再出下一題。\n3. 每次回覆不超過 60 字，語氣活潑有鼓勵感！\n請先跟我打招呼並出第 1 題！`;
    }
    return `現在開始你是我的專屬成語小幫手「${name}」！\n請遵守以下規則：\n1. 等一下我會輸入一個成語，請用 80 字以內的「${theme}」小故事演給國小生看。\n2. 故事講完後問我 1 題簡單的是非題，測試我懂不懂這個成語的用法。\n3. 等我答完再揭曉答案並誇獎我！\n準備好請說：「沒問題！我是${name}，請輸入第一個成語吧！」`;
  },
  step3: {
    title: '跟小幫手實測 2 回合，並記錄表現！',
    lead: '實際跟剛剛啟動的小幫手玩兩關，確認它有沒有乖乖照規則走，順便把互動畫面截圖下來！',
    needScreenshotTip: true,
    fields: [
      { type: 'checkbox', key: 'testOk', label: '🎮 我已經跟我的小幫手實際互動玩完至少 2 個回合了！' },
      {
        type: 'input', key: 'testNote', label: '1. 你覺得小幫手表現得怎麼樣？（很好玩，還是哪裡需要微調？）',
        placeholder: '例如：它編的畫蛇添足偵探故事超好笑！',
        inserts: [
          { label: '＋ 插入句型：它表現很棒，特別是…', text: '它表現很棒，特別是＿＿讓我記得更牢！' },
          { label: '＋ 插入句型：它有一點太長，我提醒它…', text: '它一開始字太多，我提醒它縮短後就變超棒！' }
        ]
      },
      { type: 'checkbox', key: 'safetyCheck', label: '🛡️ 我記住了視覺創作紅線：不生成真人臉孔，任何 AI 作品都會標註「AI 輔助生成」！' }
    ]
  },
  step4: {
    title: '進階挑戰：幫小幫手加計分升級、存成 Gem 或設計非真人吉祥物！',
    how: [
      '規則升級：回 Gemini 加上新條件「答對 1 題得 10 分，滿 20 分升級成黃金勇者！」；若左側有「探索 Gem」也可存起來。',
      '視覺探索（限網域有開通生圖）：用「主角＋動作＋畫風」幫小幫手畫一張非真人可愛動物／機器人頭像（絕不畫真人），並標註「本圖由 AI 輔助生成」。'
    ],
    fields: [
      { type: 'textarea', key: 'bonusWork', label: '紀錄你的進階改造（加了什麼規則？或畫了什麼非真人吉祥物？）：', placeholder: '例如：我加了連對 2 題升級稱號，還幫它畫了一隻戴眼鏡的小柴犬（AI 輔助生成）！' }
    ]
  },
  classroomTitle: 'L06｜我的專屬學習小幫手',
  classroomGuide: '繳交方式（截圖＋文字）：貼上你跟小幫手玩 2 回合的截圖（或下載本課成果小卡）到 Classroom，並貼上小幫手介紹文字！',
  buildClassroomText: d => [
    `🤖 我的小幫手名字：${d.helperName || '（未命名）'}（類型：${d.helperType === 'english' ? '英文單字闖關官' : '成語小劇場編劇'}｜風格：${d.helperTheme || ''}）`,
    `🎮 實測 2 回合心得：${d.testNote || '（尚未填寫）'}`,
    `🛡️ 安全紅線確認：${d.safetyCheck ? '已牢記不生成真人臉孔與誠實標註 AI 輔助' : '尚未勾選'}`,
    d.bonusWork ? `🌟 進階改造：${d.bonusWork}` : ''
  ].filter(Boolean).join('\n'),
  evaluate: d => ({
    core1: [
      { ok: Boolean(d.helperType), text: '選擇小幫手類型' },
      { ok: (d.helperName || '').trim().length >= 2, text: '幫小幫手取名字（至少 2 個字）' },
      { ok: Boolean(d.helperTheme), text: '點選風格／主題' }
    ],
    core2: [
      { ok: Boolean(d.testOk), text: '確認跟小幫手實測玩過 2 回合' },
      { ok: (d.testNote || '').trim().length >= 4, text: '寫下 1 句實測心得' },
      { ok: Boolean(d.safetyCheck), text: '勾選牢記 AI 創作安全紅線' }
    ],
    bonus: [
      { ok: (d.bonusWork || '').trim().length >= 6, text: '寫下進階規則改造或非真人吉祥物創作紀錄' }
    ]
  }),
  previews: {
    core1: d => d.helperName ? `小幫手《${d.helperName}》` : '尚未訂做小幫手',
    core2: d => d.testNote || '尚未填寫實測心得',
    bonus: d => d.bonusWork ? d.bonusWork.slice(0, 30) : '選做項目（可隨時挑戰）'
  },
  faqs: [
    { q: '我的教育帳號不能畫圖，也不能建 Gem 怎麼辦？', a: '沒關係喔！一般任務完全只需要純文字對話就能玩到超好玩的小幫手！把指令存成文字檔，下次想玩再複製貼上就能隨時召喚它！' }
  ]
};
