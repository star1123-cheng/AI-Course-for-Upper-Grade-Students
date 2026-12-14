/**
 * 高年級 AI 探險學院｜資料驅動單課互動渲染器（Zero-XSS）
 * 統一將 12 堂課資料渲染為 5 步驟低門檻雙軌互動學習頁：
 *   Step 1：課前起飛與暖身選擇題（★ 一般星 1）
 *   Step 2：🟢 一般任務（一）魔法指令工廠與一鍵複製（★ 一般星 2）
 *   Step 3：🟢 一般任務（二）動手實作紀錄與截圖確認（★ 一般星 3｜保底達標！）
 *   Step 4：🌟 進階任務（選做加分挑戰｜🌟 進階金星）
 *   Step 5：📥 Google Classroom 成果繳交站（一鍵複製文字／下載 PNG 成果小卡／GAS 存檔／急救箱）
 */
(function () {
  'use strict';

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function renderField(field) {
    const wrap = el('div', 'field-group');

    if (field.type === 'chips') {
      const lb = el('div', 'field-label', field.label);
      const chips = el('div', 'chips');
      chips.setAttribute('data-chips', field.key);
      chips.setAttribute('data-multi', field.multi ? 'true' : 'false');
      (field.options || []).forEach(opt => {
        const b = el('button', 'chip', opt.label);
        b.type = 'button';
        b.setAttribute('data-val', opt.val);
        chips.appendChild(b);
      });
      wrap.append(lb, chips);
      return wrap;
    }

    if (field.type === 'checkbox') {
      const lb = document.createElement('label');
      lb.style.cssText = 'display:flex; align-items:flex-start; gap:10px; padding:12px 14px; border-radius:14px; border:2px solid #cbd5e1; background:#f8fafc; cursor:pointer; font-weight:800; color:var(--ink-deep);';
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.setAttribute('data-k', field.key);
      cb.style.cssText = 'width:20px; height:20px; margin-top:3px; accent-color:var(--core); flex-shrink:0;';
      const sp = el('span', '', field.label);
      lb.append(cb, sp);
      wrap.appendChild(lb);
      return wrap;
    }

    const fid = 'f_' + field.key;
    const lb = el('label', 'field-label', field.label);
    lb.setAttribute('for', fid);
    if (field.hint) {
      lb.appendChild(el('span', 'field-hint', field.hint));
    }
    wrap.appendChild(lb);

    if (field.inserts && field.inserts.length) {
      const bar = el('div', 'ins-bar');
      field.inserts.forEach(ins => {
        const b = el('button', 'insbtn', ins.label);
        b.type = 'button';
        b.setAttribute('data-ins', fid);
        b.setAttribute('data-text', ins.text);
        bar.appendChild(b);
      });
      wrap.appendChild(bar);
    }

    const input = document.createElement(field.type === 'textarea' ? 'textarea' : 'input');
    input.id = fid;
    input.className = field.type === 'textarea' ? 'txt-area' : 'txt-input';
    if (field.type !== 'textarea') input.type = 'text';
    input.maxLength = field.maxLength || (field.type === 'textarea' ? 320 : 120);
    input.placeholder = field.placeholder || '';
    input.setAttribute('data-k', field.key);
    wrap.appendChild(input);
    return wrap;
  }

  function renderToolLinkButton(toolKey, label, cls) {
    const a = el('a', 'btn btn-sm ' + (cls || 'btn-accent'), label);
    a.setAttribute('data-link', toolKey);
    a.href = '#';
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    return a;
  }

  function mount(lessonId) {
    const cfg = window.AI_LAB_CONFIG;
    const allData = window.AI_LAB_LESSONS || {};
    const spec = allData[lessonId];
    const meta = (cfg.LESSONS || []).find(l => l.id === lessonId);
    if (!spec || !meta) return;

    document.body.setAttribute('data-theme', meta.theme);
    document.title = `${meta.num}：${meta.title}｜高年級 AI 探險學院`;

    const idx = cfg.LESSONS.findIndex(l => l.id === lessonId);
    const nextMeta = idx >= 0 && idx < cfg.LESSONS.length - 1 ? cfg.LESSONS[idx + 1] : null;
    const unitInfo = (cfg.UNITS || []).find(u => u.id === meta.unit);

    // Hero
    const hero = el('header', 'hero');
    hero.append(
      el('div', 'hero-badge', `${meta.num}（${meta.time}）· ${unitInfo ? unitInfo.name : ''} · 繳交方式：${meta.submitType}`),
      (() => {
        const h1 = el('h1', 'cute');
        h1.append(document.createTextNode(`${meta.icon} `), el('span', '', meta.title));
        return h1;
      })(),
      el('p', 'hero-sub', meta.sub),
      el('div', 'sync-pill local', '● 本機暫存 ＋ Google Classroom 一鍵繳交模式')
    );
    hero.lastChild.id = 'syncBadge';

    const main = el('main');
    main.id = 'main';

    // ==================== STEP 1：起飛與暖身選擇題（一般星 1） ====================
    const s1 = el('section', 'step active');
    s1.setAttribute('data-step', '1');

    const s1Goal = el('div', 'card card-goal');
    const s1Head = el('div', 'goal-head');
    s1Head.append(
      el('span', 'step-kicker', 'STEP 1 · 課堂起飛與暖身挑戰（預計 5 分鐘）'),
      (() => { const b = el('span', 'starbadge', '☆ 尚未集星'); b.setAttribute('data-star-badge', 'warmup'); return b; })()
    );
    s1Goal.append(
      s1Head,
      el('h2', 'card-title', '先填上方「我是誰」，再回答 1 題暖身挑戰！'),
      el('p', 'card-lead', '記得只填「年級、班級、座號、4 碼暗號」，絕對不要寫真實姓名喔！答對下方暖身題，立刻拿到今天第 1 顆 🟢 一般星星！')
    );

    const s1Grid = el('div', 'grid-2');
    s1Grid.style.marginTop = '14px';

    const resumeBox = el('div');
    resumeBox.style.cssText = 'background:#fff; border:2px solid #e2e8f0; border-radius:16px; padding:13px 15px;';
    resumeBox.append(
      el('div', '', '☁️ 之前寫過或換電腦了嗎？'),
      el('p', '', '填好上方身分與 4 碼暗號後，點按鈕把 12 堂課紀錄帶過來。')
    );
    resumeBox.children[0].style.cssText = 'font-weight:900; color:var(--ink-deep); margin-bottom:4px;';
    resumeBox.children[1].style.cssText = 'margin:0 0 10px; font-size:0.9rem; color:var(--ink-muted);';
    const rBtns = el('div');
    rBtns.style.cssText = 'display:flex; flex-wrap:wrap; gap:8px;';
    const loadCloudBtn = el('button', 'btn btn-indigo btn-sm', '☁️ 同步雲端進度');
    loadCloudBtn.type = 'button';
    loadCloudBtn.id = 'loadCloudBtn';
    const impBtn = el('button', 'btn btn-ghost btn-sm', '📂 讀取備份檔');
    impBtn.type = 'button';
    impBtn.setAttribute('data-import-json', '');
    rBtns.append(loadCloudBtn, impBtn);
    const rMsg = el('div');
    rMsg.id = 'resumeMsg';
    rMsg.style.cssText = 'margin-top:7px; font-size:0.86rem; font-weight:700;';
    resumeBox.append(rBtns, rMsg);

    const toolsBox = el('div');
    toolsBox.style.cssText = 'background:var(--accent-soft); border:2px solid var(--accent-border); border-radius:16px; padding:13px 15px;';
    toolsBox.append(
      el('div', '', '🚀 今日上課工具直達車'),
      el('p', '', '點下方按鈕用學校「教育免費版帳號」登入工具，並保持分頁開著！')
    );
    toolsBox.children[0].style.cssText = 'font-weight:900; color:var(--accent-dark); margin-bottom:4px;';
    toolsBox.children[1].style.cssText = 'margin:0 0 10px; font-size:0.9rem; color:var(--ink-muted);';
    const tBtns = el('div');
    tBtns.style.cssText = 'display:flex; flex-wrap:wrap; gap:8px;';
    (spec.tools || ['gemini', 'classroom']).forEach(tk => {
      const lblMap = {
        gemini: '✨ 開啟 Gemini ↗',
        notebooklm: '📚 開啟 NotebookLM ↗',
        classroom: '🏫 開啟 Classroom ↗',
        googleDocs: '📄 Google 文件 ↗',
        googleSlides: '📊 Google 簡報 ↗'
      };
      tBtns.appendChild(renderToolLinkButton(tk, lblMap[tk] || tk, tk === 'classroom' ? 'btn-core' : 'btn-accent'));
    });
    toolsBox.appendChild(tBtns);

    s1Grid.append(resumeBox, toolsBox);
    s1Goal.appendChild(s1Grid);

    // 暖身選擇題
    const qBox = el('div', 'quiz-box');
    qBox.setAttribute('data-quiz', 'q1');
    qBox.appendChild(el('p', 'quiz-q', '❓ 暖身小挑戰：' + spec.quiz.q));
    const qOpts = el('div', 'quiz-opts');
    spec.quiz.options.forEach(o => {
      const ob = el('button', 'quiz-opt', o.text);
      ob.type = 'button';
      ob.setAttribute('data-ok', o.ok ? 'true' : 'false');
      ob.setAttribute('data-msg', o.msg);
      qOpts.appendChild(ob);
    });
    const qFb = el('div', 'quiz-fb hidden');
    qBox.append(qOpts, qFb);
    s1Goal.appendChild(qBox);
    const ckW = el('ul', 'checks');
    ckW.id = 'ck_warmup';
    s1Goal.appendChild(ckW);

    const starCard = el('div', 'card');
    starCard.append(
      el('div', 'sec-tag accent', '★ 本課雙軌集星地圖（3 顆 🟢 一般星保底過關 ＋ 1 顆 🌟 進階星加分）'),
      (() => { const g = el('div', 'grid-4'); g.id = 'starGrid'; return g; })()
    );
    s1.append(s1Goal, starCard);

    // ==================== STEP 2：一般任務（一）魔法指令工廠（一般星 2） ====================
    const s2 = el('section', 'step');
    s2.setAttribute('data-step', '2');

    const s2Goal = el('div', 'card card-goal');
    const s2Head = el('div', 'goal-head');
    s2Head.append(
      el('span', 'track-badge track-core', '🟢 一般任務（一）｜全班必做'),
      (() => { const b = el('span', 'starbadge', '☆ 尚未集星'); b.setAttribute('data-star-badge', 'core1'); return b; })()
    );
    s2Goal.append(
      s2Head,
      el('h2', 'card-title', spec.step2.title),
      el('p', 'card-lead', spec.step2.lead)
    );

    const s2Demo = el('div', 'card card-demo');
    s2Demo.setAttribute('data-demo', '2');
    s2Demo.appendChild(el('div', 'sec-tag bonus', '👀 老師慢步示範：照這幾步做就會成功！'));
    if (spec.step2.compare) {
      const cmp = el('div', 'compare-grid');
      const bad = el('div', 'cmp-box cmp-bad');
      bad.append(el('div', 'cmp-head', '✕ ' + spec.step2.compare.badTitle), el('p', '', spec.step2.compare.badText));
      bad.lastChild.style.margin = '0';
      const good = el('div', 'cmp-box cmp-good');
      good.append(el('div', 'cmp-head', '✓ ' + spec.step2.compare.goodTitle), el('p', '', spec.step2.compare.goodText));
      good.lastChild.style.margin = '0';
      cmp.append(bad, good);
      s2Demo.appendChild(cmp);
    }
    if (spec.step2.how && spec.step2.how.length) {
      const ol = el('ol', 'howlist');
      spec.step2.how.forEach(item => ol.appendChild(el('li', '', item)));
      s2Demo.appendChild(ol);
    }

    // 跨課資料引用盒（例如 L11 / L12 帶入 L10 資料）
    let carryBox = null;
    if (spec.carryFrom) {
      carryBox = el('div', 'carry-box');
      carryBox.id = 'carryBox';
      carryBox.textContent = '正在讀取上一堂課的紀錄…';
    }

    // 老師提供的一鍵複製素材盒（如 L05 範例短文、L07 科普教材文字）
    let sampleCard = null;
    if (spec.sampleMaterial) {
      sampleCard = el('div', 'card card-prompt');
      sampleCard.append(
        el('div', 'sec-tag indigo', '📖 ' + spec.sampleMaterial.title),
        el('p', '', spec.sampleMaterial.desc)
      );
      sampleCard.lastChild.style.cssText = 'margin:0 0 8px; font-size:0.92rem; color:var(--ink-muted);';
      const pre = el('div', 'prompt-pre', spec.sampleMaterial.content);
      const copyMatBtn = el('button', 'btn btn-indigo btn-sm', '📋 一鍵複製老師範例素材');
      copyMatBtn.type = 'button';
      copyMatBtn.id = 'copySampleMatBtn';
      sampleCard.append(pre, copyMatBtn);
    }

    const s2OpenWrap = el('div', 'opennext-wrap');
    s2OpenWrap.setAttribute('data-openwrap', '2');
    const s2OpenBtn = el('button', 'btn btn-core opennext', '我看懂了，開始做一般任務（一） →');
    s2OpenBtn.type = 'button';
    s2OpenBtn.setAttribute('data-open', '2');
    s2OpenWrap.appendChild(s2OpenBtn);

    const s2Fill = el('div', 'card card-core hidden');
    s2Fill.setAttribute('data-fill', '2');
    const s2FillHead = el('div');
    s2FillHead.style.cssText = 'display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:12px;';
    s2FillHead.appendChild(el('div', 'sec-tag core', '✏️ 動手填一填：自動組裝你的魔法指令'));
    s2FillHead.firstChild.style.margin = '0';
    const rev2 = el('button', 'btn btn-ghost btn-sm', '↑ 再看一次示範');
    rev2.type = 'button';
    rev2.setAttribute('data-review', '2');
    s2FillHead.appendChild(rev2);
    s2Fill.appendChild(s2FillHead);

    (spec.step2.fields || []).forEach(f => s2Fill.appendChild(renderField(f)));

    // 自動生成的 Prompt 盒
    if (spec.buildPrompt) {
      const pCard = el('div', 'card card-prompt');
      pCard.style.marginTop = '16px';
      pCard.style.marginBottom = '0';
      pCard.appendChild(el('div', 'sec-tag indigo', '✨ 自動組裝完成：點一下複製，貼到 AI 裡！'));
      const pPre = el('div', 'prompt-pre');
      pPre.id = 'livePromptBox';
      const pBtns = el('div');
      pBtns.style.cssText = 'display:flex; flex-wrap:wrap; gap:10px;';
      const cpBtn = el('button', 'btn btn-indigo btn-sm', '📋 一鍵複製這段魔法指令');
      cpBtn.type = 'button';
      cpBtn.id = 'copyPromptBtn';
      const primaryTool = (spec.tools && spec.tools[0]) || 'gemini';
      const openAiBtn = renderToolLinkButton(
        primaryTool,
        primaryTool === 'notebooklm' ? '📚 前往 NotebookLM 貼上 ↗' : '✨ 前往 Gemini 貼上 ↗',
        'btn-coral'
      );
      pBtns.append(cpBtn, openAiBtn);
      pCard.append(pPre, pBtns);
      s2Fill.appendChild(pCard);
    }

    const ckC1 = el('ul', 'checks');
    ckC1.id = 'ck_core1';
    s2Fill.appendChild(ckC1);

    s2.append(s2Goal, s2Demo);
    if (carryBox) s2.appendChild(carryBox);
    if (sampleCard) s2.appendChild(sampleCard);
    s2.append(s2OpenWrap, s2Fill);

    // ==================== STEP 3：一般任務（二）動手實作與觀察紀錄（一般星 3） ====================
    const s3 = el('section', 'step');
    s3.setAttribute('data-step', '3');

    const s3Goal = el('div', 'card card-goal');
    const s3Head = el('div', 'goal-head');
    s3Head.append(
      el('span', 'track-badge track-core', '🟢 一般任務（二）｜完成這步就保底過關！'),
      (() => { const b = el('span', 'starbadge', '☆ 尚未集星'); b.setAttribute('data-star-badge', 'core2'); return b; })()
    );
    s3Goal.append(
      s3Head,
      el('h2', 'card-title', spec.step3.title),
      el('p', 'card-lead', spec.step3.lead)
    );

    const s3Fill = el('div', 'card card-core');
    s3Fill.appendChild(el('div', 'sec-tag core', '✏️ 紀錄你的操作結果（打字慢可用下方句型按鈕或語音輸入）'));
    (spec.step3.fields || []).forEach(f => s3Fill.appendChild(renderField(f)));

    if (spec.step3.needScreenshotTip) {
      const tip = el('div', 'shot-tip');
      const strong = el('strong', '', '📸 3 秒截圖交作業小抄：');
      tip.append(
        strong,
        document.createElement('br'),
        document.createTextNode('1. Windows 電腦同時按 '),
        el('kbd', '', 'Win'), document.createTextNode(' + '), el('kbd', '', 'Shift'), document.createTextNode(' + '), el('kbd', '', 'S'),
        document.createTextNode(' 框選 AI 畫面 → 到 Classroom 空白文件按 '),
        el('kbd', '', 'Ctrl'), document.createTextNode(' + '), el('kbd', '', 'V'),
        document.createTextNode(' 直接貼上！'),
        document.createElement('br'),
        document.createTextNode('2. 平板按電源鍵＋音量鍵截圖（或拍照）上傳 Classroom！提醒：畫面不可出現同學人臉或個資。')
      );
      s3Fill.appendChild(tip);
    }

    const ckC2 = el('ul', 'checks');
    ckC2.id = 'ck_core2';
    s3Fill.appendChild(ckC2);

    s3.append(s3Goal, s3Fill);

    // ==================== STEP 4：🌟 進階任務（加分挑戰｜選做） ====================
    const s4 = el('section', 'step');
    s4.setAttribute('data-step', '4');

    const s4Goal = el('div', 'card card-bonus');
    const s4Head = el('div', 'goal-head');
    s4Head.append(
      el('span', 'track-badge track-bonus', '🌟 進階任務（選做加分挑戰）'),
      (() => { const b = el('span', 'starbadge', '☆ 選做進階挑戰'); b.setAttribute('data-star-badge', 'bonus'); return b; })()
    );
    s4Goal.append(
      s4Head,
      el('h2', 'card-title', spec.step4.title),
      el('p', 'card-lead', '太棒了！如果你已經做完一般任務、還有時間，歡迎挑戰這顆金色進階星（滿分 10 分）！如果時間快到了，可以直接按右下角「下一步 →」去 Classroom 繳交一般任務喔！')
    );

    const s4How = el('ol', 'howlist');
    (spec.step4.how || []).forEach(item => s4How.appendChild(el('li', '', item)));
    s4Goal.appendChild(s4How);

    const s4Fill = el('div', 'card card-bonus');
    s4Fill.appendChild(el('div', 'sec-tag bonus', '⚡ 進階挑戰紀錄區（寫完即可點亮金色進階星！）'));
    (spec.step4.fields || []).forEach(f => s4Fill.appendChild(renderField(f)));

    const ckB = el('ul', 'checks');
    ckB.id = 'ck_bonus';
    s4Fill.appendChild(ckB);

    s4.append(s4Goal, s4Fill);

    // ==================== STEP 5：📥 Google Classroom 成果繳交站 ====================
    const s5 = el('section', 'step');
    s5.setAttribute('data-step', '5');

    const s5Goal = el('div', 'card card-goal');
    const s5Head = el('div', 'goal-head');
    s5Head.append(
      el('span', 'track-badge track-submit', `📥 本堂課成果繳交（${meta.submitType}）`),
      (() => { const b = el('span', 'starbadge', '🟢 一般 0/3'); b.id = 'finalStarBadge'; return b; })()
    );
    s5Goal.append(
      s5Head,
      el('h2', 'card-title', `太讚了！把${meta.num}的成果交進 Google Classroom`),
      el('p', 'card-lead', '網頁已經幫你把剛剛填好的內容整理成「可直接複製的 Classroom 繳交文字」與「成果小卡 PNG 圖片」，任選老師規定的方式交出去吧！')
    );

    const sumCard = el('div', 'card');
    sumCard.append(
      el('div', 'sec-tag accent', '📋 本課雙軌任務檢查表'),
      (() => { const d = el('div'); d.id = 'summaryList'; return d; })()
    );

    // Classroom 一鍵繳交站卡片
    const clsCard = el('div', 'card card-classroom');
    clsCard.append(
      el('div', 'sec-tag green', `🏫 Google Classroom 成果繳交站（建議作業：${spec.classroomTitle}）`),
      el('p', '', spec.classroomGuide)
    );
    clsCard.lastChild.style.cssText = 'margin:0 0 8px; font-size:0.95rem; font-weight:700; color:#166534;';

    const clsPre = el('div', 'classroom-pre');
    clsPre.id = 'classroomCopyBox';

    const clsBtns = el('div');
    clsBtns.style.cssText = 'display:flex; flex-wrap:wrap; gap:10px; align-items:center;';

    const copyClsBtn = el('button', 'btn btn-core', '📋 一鍵複製 Classroom 繳交文字');
    copyClsBtn.type = 'button';
    copyClsBtn.id = 'copyClassroomBtn';

    const pngBtn = el('button', 'btn btn-accent', spec.isCertificate ? '🏆 下載 AI 素養結業證書 (.png)' : '🖼️ 下載本課成果小卡 (.png)');
    pngBtn.type = 'button';
    pngBtn.id = 'downloadPngBtn';

    const openClsBtn = renderToolLinkButton('classroom', '🏫 開啟 Google Classroom 繳交 ↗', 'btn-coral');
    openClsBtn.classList.remove('btn-sm');

    clsBtns.append(copyClsBtn, pngBtn, openClsBtn);
    clsCard.append(clsPre, clsBtns);

    // 雲端同步與備份列
    const extraCard = el('div', 'card');
    extraCard.appendChild(el('div', 'sec-tag indigo', '💾 雲端存檔、列印與前往下一課'));
    const exBtns = el('div');
    exBtns.style.cssText = 'display:flex; flex-wrap:wrap; gap:10px; align-items:center;';

    const subGasBtn = el('button', 'btn btn-indigo', '☁️ 存檔同步（老師試算表／本機）');
    subGasBtn.type = 'button';
    subGasBtn.id = 'submitBtn';

    const printBtn = el('button', 'btn btn-ghost', '🖨️ 列印 A4 學習單');
    printBtn.type = 'button';
    printBtn.id = 'printLessonBtn';

    const expJsonBtn = el('button', 'btn btn-ghost', '💾 下載 .json 備份');
    expJsonBtn.type = 'button';
    expJsonBtn.setAttribute('data-export-json', '');

    exBtns.append(subGasBtn, printBtn, expJsonBtn);

    if (nextMeta) {
      const nxt = el('a', 'btn btn-bonus', `前往 ${nextMeta.num}：${nextMeta.title.slice(0, 10)}… →`);
      nxt.href = nextMeta.file.replace('lessons/', '') + (window.location.hash === '#admin' ? '#admin' : '');
      exBtns.appendChild(nxt);
    } else {
      const homeEnd = el('a', 'btn btn-bonus', '🎉 回到 12 堂課地圖首頁');
      homeEnd.href = '../index.html';
      exBtns.appendChild(homeEnd);
    }

    const subStat = el('p');
    subStat.id = 'submitStat';
    subStat.style.cssText = 'margin:12px 0 0; font-weight:800; font-size:0.94rem;';
    extraCard.append(exBtns, subStat);

    // 急救箱
    const helpCard = el('div', 'card card-help');
    helpCard.appendChild(el('div', 'sec-tag accent', `🆘 ${meta.num} 卡關急救箱`));
    const faq = el('div', 'faq-list');
    (spec.faqs || []).forEach(f => {
      const det = document.createElement('details');
      det.append(el('summary', '', f.q), el('p', '', f.a));
      faq.appendChild(det);
    });
    helpCard.appendChild(faq);

    s5.append(s5Goal, sumCard, clsCard, extraCard, helpCard);
    main.append(s1, s2, s3, s4, s5);

    const footer = el('footer');
    footer.append(
      document.createTextNode(`高年級 AI 探險學院（Gemini × NotebookLM）· ${meta.num}：${meta.title} · 僅記錄班級座號代號（不蒐集真實姓名）· 教師投影請加 `),
      el('code', '', '#admin')
    );

    document.body.append(hero, main, footer);

    // ==================== 啟動核心引擎 ====================
    const correctQuizIdx = spec.quiz.options.findIndex(o => o.ok);

    function buildClassroomText(d, prof, ev) {
      const code = window.AILabEngine.idCode5(prof);
      const header = `【${meta.num}｜${meta.title}】\n探險家代號：${code}（${ev.coreCount >= ev.coreTotal ? '🟢 一般任務過關' : '🟢 一般任務進行中'}${ev.bonusCount > 0 ? ' ＋ 🌟 進階挑戰成功' : ''}）`;
      const body = spec.buildClassroomText(d, prof, window.AILabEngine);
      return `${header}\n${body}`;
    }

    window.AILabEngine.initLesson({
      lessonId,
      defaultData: spec.defaultData,
      stars: [
        { key: 'warmup', step: 1, label: '觀念暖身', bonus: false, preview: (d, q) => q.q1 === correctQuizIdx ? '答對觀念暖身題！' : '請回 Step 1 答對暖身選擇題' },
        { key: 'core1', step: 2, label: spec.starLabels.core1, bonus: false, preview: d => spec.previews.core1(d) },
        { key: 'core2', step: 3, label: spec.starLabels.core2, bonus: false, preview: d => spec.previews.core2(d) },
        { key: 'bonus', step: 4, label: spec.starLabels.bonus, bonus: true, preview: d => spec.previews.bonus(d) }
      ],
      evaluate: (d, q) => {
        const res = spec.evaluate(d);
        return {
          warmup: [{ ok: q.q1 === correctQuizIdx, text: '答對 Step 1 暖身小挑戰（拿到第 1 顆一般星）' }],
          core1: res.core1,
          core2: res.core2,
          bonus: res.bonus
        };
      },
      buildCloudSummary: (d, ev) => ({
        title: meta.title,
        coreDone: ev.coreCount >= ev.coreTotal,
        bonusDone: ev.bonusCount > 0,
        snippet: spec.previews.core2(d).slice(0, 100)
      }),
      onRender: (st, api, ev) => {
        if (spec.buildPrompt) {
          const pb = document.getElementById('livePromptBox');
          if (pb) pb.textContent = spec.buildPrompt(st.data, api.getProfile(), api);
        }
        const cb = document.getElementById('classroomCopyBox');
        if (cb) cb.textContent = buildClassroomText(st.data, api.getProfile(), ev);

        if (spec.carryFrom) {
          const cbox = document.getElementById('carryBox');
          if (cbox) {
            const prev = api.getOtherLesson(spec.carryFrom);
            cbox.textContent = spec.renderCarryText(prev ? prev.data : null);
          }
        }
      },
      onInit: api => {
        const cpBtn = document.getElementById('copyPromptBtn');
        if (cpBtn && spec.buildPrompt) {
          cpBtn.addEventListener('click', () => {
            const txt = spec.buildPrompt(api.getState().data, api.getProfile(), api);
            api.copyText(txt, '📋 已複製魔法指令！快貼到 AI 裡試試看吧！');
            if ('copiedPrompt' in api.getState().data) {
              api.setField('copiedPrompt', true);
            }
          });
        }
        const copyMatBtn = document.getElementById('copySampleMatBtn');
        if (copyMatBtn && spec.sampleMaterial) {
          copyMatBtn.addEventListener('click', () => {
            api.copyText(spec.sampleMaterial.content, '📋 已複製老師範例素材！');
          });
        }
        const copyClsBtn = document.getElementById('copyClassroomBtn');
        if (copyClsBtn) {
          copyClsBtn.addEventListener('click', () => {
            const txt = buildClassroomText(api.getState().data, api.getProfile(), api.evalAll());
            api.copyText(txt, '📋 已複製 Classroom 繳交文字！快去 Google Classroom 貼上按繳交！');
          });
        }
        const pngBtn = document.getElementById('downloadPngBtn');
        if (pngBtn) {
          pngBtn.addEventListener('click', () => {
            const ev = api.evalAll();
            const txt = spec.buildClassroomText(api.getState().data, api.getProfile(), window.AILabEngine);
            api.downloadCard({
              lessonId,
              lessonNum: meta.num,
              lessonTitle: meta.title,
              theme: meta.theme,
              coreCount: ev.coreCount,
              coreTotal: ev.coreTotal,
              bonusGot: ev.bonusCount > 0,
              linesText: txt,
              isCertificate: Boolean(spec.isCertificate)
            });
            api.showToast(spec.isCertificate ? '🏆 已下載 AI 素養結業證書 PNG！' : '🖼️ 已下載成果小卡 PNG，可直接上傳 Classroom！');
          });
        }
        const printBtn = document.getElementById('printLessonBtn');
        if (printBtn) {
          printBtn.addEventListener('click', () => {
            const ev = api.evalAll();
            const txt = buildClassroomText(api.getState().data, api.getProfile(), ev);
            api.printLesson(`${meta.num}：${meta.title}`, [
              { heading: '本課成果總整理', body: txt },
              { heading: '雙軌星星統計', body: `一般任務：${ev.coreCount} / ${ev.coreTotal} 顆星\n進階挑戰：${ev.bonusCount} / ${ev.bonusTotal} 顆星` }
            ]);
          });
        }
      }
    });
  }

  window.AILabRenderer = { mount };
})();
