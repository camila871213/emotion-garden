/* 心靈植癒園 - 應用程式邏輯 */
(function () {
  'use strict';

  // ---------- 資料設定 ----------
  var MOODS = {
    sunny:  { label: '快樂日光', sub: '明亮溫暖',   icon: 'wb_sunny',      fill: true,  swatch: 'bg-secondary-fixed text-secondary',
              fairyName: '向日葵仙子', fairyImg: 'assets/fairies/sunny.png', fairyMeadowImg: 'assets/fairies/sunny-jump.png',
              skillName: '分享光芒', skillDesc: '能在社交情境中提升團隊氛圍，化解同儕間的尷尬與冷場。',
              fairyDesc: '圓潤發光的幾何小精靈身軀，環繞向日葵花瓣光環，象徵溫暖晴朗與無拘無束的活力。',
              simpleDesc: '圓圓亮亮，像小太陽。', simpleSkill: '分享快樂', simpleSkillDesc: '把快樂分給朋友，大家都會笑。' },
    storm:  { label: '生氣雷雨', sub: '熱烈爆發',   icon: 'thunderstorm',  fill: false, swatch: 'bg-error-container text-error',
              fairyName: '仙人掌仙子', fairyImg: 'assets/fairies/storm.png', fairyMeadowImg: 'assets/fairies/storm-jump.png',
              skillName: '建立邊界', skillDesc: '面對不公或邊界侵犯時，能勇敢且平靜地表達底線。',
              fairyDesc: '圓滾堅毅的仙人掌球體精靈，頂端盛開一朵堅強玫瑰，帶有保護自我的溫和盾牌。',
              simpleDesc: '身上有刺，是在保護自己。', simpleSkill: '說出不要', simpleSkillDesc: '有人讓我生氣，我可以慢慢說：我不喜歡。' },
    rain:   { label: '憂鬱陰雨', sub: '想靜一靜',   icon: 'rainy',         fill: true,  swatch: 'bg-tertiary-fixed text-tertiary',
              fairyName: '藍鈴花仙子', fairyImg: 'assets/fairies/rain.png', fairyMeadowImg: 'assets/fairies/rain-jump.png',
              skillName: '同理陪伴', skillDesc: '安靜傾聽受傷與難過，在不急躁的陪伴中化解冰冷。',
              fairyDesc: '宛如清透水滴與倒掛藍鈴花蕾的水之精靈，晶瑩澄澈，溫柔接納所有失落與淚水。',
              simpleDesc: '像一滴水，會溫柔陪著難過的人。', simpleSkill: '陪伴朋友', simpleSkillDesc: '朋友難過時，我可以坐在他旁邊。' },
    breeze: { label: '平靜微風', sub: '放鬆舒服',   icon: 'air',           fill: false, swatch: 'bg-primary-fixed text-primary',
              fairyName: '四葉草仙子', fairyImg: 'assets/fairies/breeze.png', fairyMeadowImg: 'assets/fairies/breeze-jump.png',
              hatchFrames: { dir: 'assets/hatch/breeze', count: 56, fps: 12 },
              skillName: '深呼吸防護', skillDesc: '面對環境感官過載時，創造安定呼吸的心靈淨化場域。',
              fairyDesc: '舒展平穩的四葉草精靈，自然發散微風氣息，提醒我們在喧鬧環境中安頓心靈節奏。',
              simpleDesc: '像微風，讓人慢慢安靜下來。', simpleSkill: '深呼吸', simpleSkillDesc: '很吵或很緊張時，我可以深呼吸。' },
    fog:    { label: '害怕迷霧', sub: '有些不知所措', icon: 'foggy',       fill: false, swatch: 'bg-surface-container-high text-outline',
              fairyName: '含羞草仙子', fairyImg: 'assets/fairies/fog.png', fairyMeadowImg: 'assets/fairies/fog-jump.png',
              skillName: '危機警報', skillDesc: '引導覺察環境風險，在超出自身承受時果斷求助。',
              fairyDesc: '柔軟微縮的淡紫含羞草精靈，羽葉輕環自身，是靈敏警覺的自然安全雷達。',
              simpleDesc: '小小軟軟，很會發現危險。', simpleSkill: '找人幫忙', simpleSkillDesc: '覺得害怕時，我可以去找大人幫忙。' }
  };
  var MOOD_ORDER = ['sunny', 'storm', 'rain', 'breeze', 'fog'];

  var STAGE_INFO = [
    { icon: 'potted_plant',   label: '空陶盆',   desc: '等待第一顆情緒種子種下……', simple: '等著種下種子。' },
    { icon: 'grain',          label: '萌芽種子', desc: '泥土裡開始有了微小的心跳。', simple: '種子醒來了。' },
    { icon: 'spa',            label: '稚嫩小芽', desc: '探出嫩綠的腦袋張望世界。', simple: '長出小芽了。' },
    { icon: 'nest_eco_leaf',  label: '茂盛綠葉', desc: '懂得接納多種不同的情緒。', simple: '長出好多葉子。' },
    { icon: 'nature',         label: '強壯枝葉', desc: '內心變得更有韌性與安全感。', simple: '變得又高又壯。' },
    { icon: 'psychology',     label: '神秘花苞', desc: '花瓣緊抱，醞釀精靈守護力。', simple: '花苞快要開了。' },
    { icon: 'auto_awesome',   label: '蛻變開花', desc: '專屬花仙子誕生了！', simple: '花仙子出生了！' }
  ];

  // ---------- 使用者檔案（平板共用情境：多位小朋友各自的存檔） ----------
  var PROFILES_KEY = 'eg_profiles_v1';
  var ACTIVE_PROFILE_KEY = 'eg_active_profile_v1';
  var AVATAR_CHOICES = ['🌻', '🌵', '🪻', '🍀', '💜'];
  var DIFFICULTY_CHOICES = [
    { id: 'easy', icon: '🌱', label: '簡單' },
    { id: 'medium', icon: '🌿', label: '中等' },
    { id: 'hard', icon: '🌳', label: '困難' }
  ];

  // 簡單／中等難度共用同一份簡化內容（語音+圖片/影片），差別在文字怎麼呈現；困難維持現有完整版本
  function isSimplified() { return activeDifficulty === 'easy' || activeDifficulty === 'medium'; }

  // 語音朗讀：iOS 上 speechSynthesis 需要使用者手勢才會發聲，所以一律只在既有的點擊事件裡呼叫，不做畫面一出現就自動念
  // 朗讀前整理文字：
  //  1. 拿掉表情符號、裝飾符號（不然語音會把 ❤️ 念成「愛心」）和注音用的讀音選擇碼
  //  2. 朗讀引擎會念錯的字，只在「朗讀時」換成同音字，畫面上的字不變
  var SPEECH_FIXES = [
    [/考卷/g, '考絹'],   // 引擎把「考卷」的卷念成ㄐㄩㄢˇ，正確是ㄐㄩㄢˋ；「絹」也念ㄐㄩㄢˋ
    [/盛(?=午餐|好以後)/g, '成'], // 盛飯的「盛」念ㄔㄥˊ，引擎可能念成ㄕㄥˋ；「成」念ㄔㄥˊ
    [/照順序盛/g, '照順序成'],
    [/螫/g, '遮'],       // 螫人念ㄓㄜ，引擎會念成ㄕˋ；「遮」念ㄓㄜ
    [/關係/g, '關細'],   // 引擎念成ㄒㄧ，正確是ㄍㄨㄢ ㄒㄧˋ；「細」念ㄒㄧˋ
    // 量詞「種」（每一種、這種、三種）要念ㄓㄨㄥˇ，引擎會念成ㄓㄨㄥˋ；「腫」念ㄓㄨㄥˇ。「種子、種下、種花」是別的詞，不動
    [/([一二兩三四五六七八九十每各這那哪多某])種(?!子|下|花|樹|植)/g, '$1腫']
  ];
  function speechText(text) {
    var t = String(text)
      .replace(/[\u{E0100}-\u{E01EF}\uFE00-\uFE0F\u200D\u20E3]/gu, '')            // 讀音選擇碼、變體選擇符、零寬連接符
      .replace(/[\p{Extended_Pictographic}\p{Emoji_Presentation}]/gu, ' ')           // 表情符號
      .replace(/[♥♡❤★☆✦✧✨✓✔✕✖→←↑↓•◆◇■□●○▶◀▲▼※♪♫]/g, ' ');                      // 常見裝飾符號
    SPEECH_FIXES.forEach(function (f) { t = t.replace(f[0], f[1]); });
    return t.replace(/\s+/g, ' ').trim();
  }
  // 朗讀開關（每位學生自己的設定，預設開）：關掉時不會「自動」念；學生自己按「聽一聽／再聽一次」按鈕（force）還是會念。
  // 注意：這個開關只管朗讀（speechSynthesis），絕對不碰叢林的 <video> 影片聲音，也跟「按鈕音效開關」無關。
  var voiceEnabled = true;
  function speak(text, force) {
    if (!text || !('speechSynthesis' in window)) return;
    if (!voiceEnabled && !force) return;
    text = speechText(text);
    if (!text) return;
    window.speechSynthesis.cancel(); // 避免上一句還沒念完，新的一句就疊上來搶著念
    var u = new SpeechSynthesisUtterance(text);
    u.lang = 'zh-TW';
    u.rate = 0.92;
    window.speechSynthesis.speak(u);
  }

  // 語音輸入（瀏覽器內建語音辨識）：同樣只在點擊事件裡啟動。不支援的瀏覽器（例如 Firefox）會回傳 null，畫面上就不顯示麥克風。
  // 目前先關閉：Safari／Chrome 的語音辨識會把學生的錄音送到 Apple／Google 處理，正式實驗前要先確認研究倫理與家長同意書的規定。
  // 要重新開啟時，把 VOICE_INPUT_ENABLED 改成 true 即可（其他程式都已完成並測試過）。
  var VOICE_INPUT_ENABLED = false;
  var SpeechRec = VOICE_INPUT_ENABLED ? (window.SpeechRecognition || window.webkitSpeechRecognition) : null;
  var activeRec = null;
  function stopDictation() { if (activeRec) { try { activeRec.stop(); } catch (e) {} } }
  function startDictation(handlers) {
    if (!SpeechRec) return null;
    stopDictation();
    if ('speechSynthesis' in window) window.speechSynthesis.cancel(); // 別讓朗讀的聲音被麥克風收進去
    var rec = new SpeechRec();
    var finished = false;
    rec.lang = 'zh-TW';
    rec.interimResults = true;
    rec.continuous = false;
    rec.onresult = function (ev) {
      var t = '';
      for (var i = 0; i < ev.results.length; i++) t += ev.results[i][0].transcript;
      handlers.onText(t);
    };
    function done(err) {
      if (finished) return;
      finished = true;
      if (activeRec === rec) activeRec = null;
      handlers.onEnd(err || null);
    }
    rec.onerror = function (ev) { done(ev.error || 'error'); };
    rec.onend = function () { done(null); };
    activeRec = rec;
    try { rec.start(); } catch (e) { activeRec = null; return null; }
    return rec;
  }

  // 簡化內容的共用小元件：一張圖（或影片，供之後放老師自製的 AI 影片用）+ 朗讀按鈕，文字一律顯示，但呈現方式依難度而定（見 phoneticText）
  function renderSimplifiedCard(opts) {
    var text = opts.text || '';
    var spoken = opts.spokenText || text;
    var visualHtml = opts.video
      ? '<video src="' + opts.video + '" controls playsinline class="w-full max-w-xs rounded-xl shadow-md"></video>'
      : '<img src="' + opts.img + '" alt="' + escapeHtml(spoken) + '" class="w-40 h-40 object-contain drop-shadow-md" />';
    return '<div class="simplified-card flex flex-col items-center gap-space-sm">' +
      visualHtml +
      '<button type="button" class="simplified-speak-btn flex items-center gap-1.5 px-space-lg py-space-sm rounded-full bg-primary text-on-primary font-label-md text-label-md shadow-md active:scale-95" data-speak="' + escapeHtml(spoken) + '">' +
      '<span class="material-symbols-outlined text-[22px]">volume_up</span><span>播放語音</span></button>' +
      (text ? '<p class="font-headline-sm text-headline-sm text-on-surface text-center">' + phoneticText(text) + '</p>' : '') +
      '</div>';
  }

  // 掛在共同祖先上一次即可涵蓋所有動態插入的 renderSimplifiedCard 播放按鈕
  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('.simplified-speak-btn');
    if (btn) speak(btn.dataset.speak, true); // 學生自己按的朗讀按鈕：不受朗讀開關影響
  });

  // 簡單／中等難度的文字呈現：用「注音字型」直接把注音畫在國字右側（國小課本排法），不再用程式疊注音。
  //   簡單＝只有注音（BpmfOnly 字型，國字不顯示）；中等＝國字+注音（BpmfRounded，M 中等字重）；困難＝一般文字。
  // 多音字（例如「答應」的應）靠字後面接「讀音選擇碼」切換，句子對照表由 tools/zhuyin/build.mjs 產生在 js/zhuyin-ivs.js，
  // 沒列在表裡的句子就用字型預設讀音。新增簡化版文字後，要重新執行 build.mjs 和 subset-fonts.sh。
  function phoneticText(text) {
    if (!text) return '';
    if (!isSimplified()) return escapeHtml(text);
    var withReadings = (window.ZHUYIN_IVS && window.ZHUYIN_IVS[text]) || text;
    return '<span class="' + (activeDifficulty === 'easy' ? 'zy-easy' : 'zy-medium') + '">' + escapeHtml(withReadings) + '</span>';
  }

  // 固定在 index.html 裡的文字：標了 data-zy="簡化版文字" 的元素，簡單／中等難度會換成注音版，困難難度維持原文。
  // 再加上 data-zy-speak 的元素，簡單／中等難度會多一個小喇叭圖示，點一下就念出來。
  // 頁首高度會因注音字級、導覽排成一列或兩列而變，內容區的上邊距跟著實際高度走
  function syncHeaderOffset() {
    var h = document.querySelector('#app-shell > header');
    if (h) document.documentElement.style.setProperty('--header-h', h.offsetHeight + 'px');
  }
  (function () {
    var h = document.querySelector('#app-shell > header');
    if (h && window.ResizeObserver) new ResizeObserver(syncHeaderOffset).observe(h);
    window.addEventListener('resize', syncHeaderOffset);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(syncHeaderOffset);
  })();

  function applyChromeZhuyin() {
    var simple = isSimplified();
    document.documentElement.classList.toggle('zy-mode', simple);
    document.querySelectorAll('[data-zy]').forEach(function (el) {
      if (el.dataset.orig === undefined) el.dataset.orig = el.innerHTML;
      var speakable = el.hasAttribute('data-zy-speak');
      if (!simple) {
        el.innerHTML = el.dataset.orig;
        if (speakable) { el.classList.remove('simplified-speak-btn', 'cursor-pointer'); delete el.dataset.speak; }
        return;
      }
      el.innerHTML = phoneticText(el.dataset.zy) +
        (speakable ? ' <span class="material-symbols-outlined text-[24px] align-middle text-primary">volume_up</span>' : '');
      if (speakable) { el.classList.add('simplified-speak-btn', 'cursor-pointer'); el.dataset.speak = el.dataset.zy; }
    });
    syncHeaderOffset();
  }

  function loadProfiles() {
    try { return JSON.parse(localStorage.getItem(PROFILES_KEY)) || []; } catch (e) { return []; }
  }
  function saveProfiles(list) { localStorage.setItem(PROFILES_KEY, JSON.stringify(list)); }
  function getActiveProfileId() { return localStorage.getItem(ACTIVE_PROFILE_KEY); }
  function setActiveProfileId(id) { localStorage.setItem(ACTIVE_PROFILE_KEY, id); }
  function stateKeyFor(profileId) { return 'eg_state_v1__' + profileId; }

  // ---------- 狀態管理（每位使用者各自一份） ----------
  var activeProfileId = null;
  var activeDifficulty = 'hard'; // 'easy' | 'medium' | 'hard'，建立學生資料時選定一次，登入時從 profile 讀出

  function todayStr() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function loadState(profileId) {
    var raw = localStorage.getItem(stateKeyFor(profileId));
    var defaults = {
      waterInventory: 0,
      growthStage: 0,
      moodHistory: [],
      unlockedFairies: ['sunny', 'storm', 'rain'], // 快樂、生氣、難過三隻基礎情緒仙子一開始就陪伴著孩子
      harvestCount: 0,
      diaryEntries: [],
      lastEntryDate: null,
      currentMood: null,
      voiceOn: true, // 朗讀開關：false＝不自動念出文字（影片聲音不受影響）
      reducedMotion: false, // 感官調節：關閉非必要的動畫效果（草地走動、彈開、閃光、蹦跳登場等）
      jungleProgress: {}, // 叢林冒險每一關的學習紀錄，key 是關卡索引：{ completed, attempts, wrong }
      jungleLog: [] // 叢林題目每一次作答：{ at, level, step, attempt, result, seconds, hinted }
    };
    if (!raw) return defaults;
    try {
      var parsed = JSON.parse(raw);
      return Object.assign(defaults, parsed);
    } catch (e) {
      return defaults;
    }
  }

  var state = null;

  var LAST_ACTIVITY_KEY = 'eg_last_activity_v1'; // 最後一次有新紀錄的時間（用來判斷「上次備份後有沒有新資料」）
  function saveState() {
    localStorage.setItem(stateKeyFor(activeProfileId), JSON.stringify(state));
    try { localStorage.setItem(LAST_ACTIVITY_KEY, new Date().toISOString()); } catch (e) {}
  }
  // 請瀏覽器把這個網站的資料標成「永久保存」，儲存空間吃緊或久未開啟時比較不會被自動清掉（不一定會被同意）
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}

  function dominantMood() {
    if (!state.moodHistory.length) return 'sunny';
    var counts = {};
    var best = state.moodHistory[0], bestCount = 0;
    state.moodHistory.forEach(function (m) {
      counts[m] = (counts[m] || 0) + 1;
      if (counts[m] > bestCount) { bestCount = counts[m]; best = m; }
    });
    return best;
  }

  // ---------- 導覽 ----------
  var currentView = null;
  function switchView(viewKey) {
    if (!state) return; // 還沒登入（例如直接打開 #diary 網址）時，各頁面都沒有資料可畫，等登入後 enterApp 會再切換
    if (viewKey === currentView) return;
    currentView = viewKey;
    document.querySelectorAll('.view').forEach(function (v) { v.hidden = (v.dataset.view !== viewKey); });
    document.querySelectorAll('.nav-link, .nav-link-mobile').forEach(function (a) {
      var active = a.dataset.view === viewKey;
      a.classList.toggle('bg-primary-container', active);
      a.classList.toggle('text-on-primary', active);
      a.classList.toggle('shadow-sm', active);
      a.classList.toggle('text-on-surface-variant', !active);
    });
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    if (viewKey === 'garden') renderGarden();
    if (viewKey === 'diary') renderDiary();
    if (viewKey === 'growth') renderGrowth();
    if (viewKey === 'calm') stopBreathing();
    if (viewKey === 'library') {
      if (!libInitialized) initLibrary();
      applyLibraryMode(); // 換了學生、難度可能不同，每次進圖書館都重新套用並重畫目前選的精靈
      selectFruit(libCurrentId || FRUITS[0].id, false);
    }
    if (viewKey === 'jungle' && !jungleInitialized) initJungle();
  }

  function initNav() {
    document.querySelectorAll('a[data-view]').forEach(function (el) {
      el.addEventListener('click', function (e) {
        var key = el.dataset.view === 'jump' ? el.dataset.target : el.dataset.view;
        if (!key) return;
        e.preventDefault();
        location.hash = key;
        switchView(key);
      });
    });
    var initial = (location.hash || '#garden').replace('#', '');
    if (!document.querySelector('.view[data-view="' + initial + '"]')) initial = 'garden';
    switchView(initial);
  }

  // ---------- 共用彈窗 ----------
  function showModal(html) {
    document.getElementById('app-modal-body').innerHTML = html;
    var overlay = document.getElementById('app-modal-overlay');
    overlay.classList.remove('hidden');
    overlay.classList.add('flex');
  }
  function closeModal() {
    var overlay = document.getElementById('app-modal-overlay');
    overlay.classList.add('hidden');
    overlay.classList.remove('flex');
    if (window.__stopQuickBreathing) window.__stopQuickBreathing();
  }
  document.getElementById('app-modal-overlay').addEventListener('click', function (e) {
    if (e.target === this) closeModal();
  });
  window.closeModal = closeModal;

  // ---------- 全域甘露顯示 ----------
  function refreshDewBadges() {
    document.querySelectorAll('#global-dew-count, #garden-dew-count').forEach(function (el) {
      el.textContent = state.waterInventory;
    });
  }

  // ============ 我的心靈花園 ============
  function renderMoodPebbles() {
    var wrap = document.getElementById('garden-mood-group');
    if (isSimplified()) {
      wrap.className = 'grid grid-cols-3 gap-space-xs';
      wrap.innerHTML = MOOD_ORDER.map(function (key) {
        var d = DIARY_SIMPLE[key];
        var active = state.currentMood === key;
        return '<button type="button" data-mood="' + key + '" aria-label="' + d.word + '" class="garden-mood-btn flex flex-col items-center justify-center gap-space-xxs p-space-sm rounded-2xl border-2 min-h-[110px] active:scale-95 ' +
          (active ? 'bg-primary-fixed/60 border-primary ring-2 ring-primary shadow-md' : 'bg-surface-container-low border-outline-variant') + '">' +
          '<span class="text-[44px] leading-none">' + d.emoji + '</span>' +
          '<span class="text-[20px] text-on-surface font-bold leading-tight">' + phoneticText(d.word) + '</span></button>';
      }).join('');
      wrap.querySelectorAll('.garden-mood-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.currentMood = btn.dataset.mood;
          saveState();
          speak('我覺得' + DIARY_SIMPLE[state.currentMood].word);
          renderMoodPebbles();
        });
      });
      return;
    }
    wrap.className = 'flex flex-col gap-space-xs';
    wrap.innerHTML = MOOD_ORDER.map(function (key) {
      var m = MOODS[key];
      var active = state.currentMood === key;
      return '<button type="button" data-mood="' + key + '" class="garden-mood-btn w-full min-h-[54px] px-space-md py-space-xs rounded-lg transition-all flex items-center justify-between shadow-sm active:translate-y-0.5 text-left ' +
        (active ? 'bg-surface-container-high shadow-md scale-[1.01]' : 'bg-surface-container-low hover:bg-surface-container') + '">' +
        '<div class="flex items-center gap-space-sm">' +
        '<div class="w-9 h-9 rounded-full ' + m.swatch + ' flex items-center justify-center"><span class="material-symbols-outlined text-[20px]">' + m.icon + '</span></div>' +
        '<div class="flex flex-col"><span class="font-label-md text-label-md ' + (active ? 'text-primary font-bold' : 'text-on-surface') + '">' + m.label + '</span>' +
        '<span class="font-body-sm text-[12px] text-on-surface-variant">' + m.sub + '</span></div></div>' +
        '<span class="material-symbols-outlined text-[20px] ' + (active ? 'text-primary' : 'text-outline-variant') + '">' + (active ? 'check_circle' : 'radio_button_unchecked') + '</span>' +
        '</button>';
    }).join('');
    wrap.querySelectorAll('.garden-mood-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.currentMood = btn.dataset.mood;
        saveState();
        renderMoodPebbles();
      });
    });
  }

  function renderGarden() {
    refreshDewBadges();
    var info = STAGE_INFO[state.growthStage];
    document.getElementById('garden-stage-icon').textContent = info.icon;
    document.getElementById('plant-visual-icon').textContent = info.icon;
    if (isSimplified()) {
      document.getElementById('garden-progress-text').innerHTML = state.growthStage + ' / 6 ' + phoneticText('滴');
      document.getElementById('garden-stage-label').innerHTML = phoneticText(info.label);
      document.getElementById('garden-status-desc').innerHTML = phoneticText(info.simple);
    } else {
      document.getElementById('garden-progress-text').textContent = state.growthStage + ' / 6 滴';
      document.getElementById('garden-stage-label').textContent = '第 ' + state.growthStage + ' 階 · ' + info.label;
      document.getElementById('garden-status-desc').textContent = info.desc;
    }
    renderMoodPebbles();
    if (!meadowInitialized) { meadowInitialized = true; initMeadow(); }
  }

  // ---------- 花園居民：草地上會自己走動／飛翔的仙子與精靈 ----------
  var meadowInitialized = false;
  var meadowTimers = [];

  var MEADOW_SPRITE_SIZE = 88;
  var MEADOW_MIN_GAP = 70; // 居民彼此之間盡量保持的最小距離

  function meadowResidents() {
    var list = [];
    state.unlockedFairies.forEach(function (key) {
      var m = MOODS[key];
      // 有跳躍圖的話，走動時會跟站姿圖交替顯示，製造出蹦跳的動感
      list.push({ img: m.fairyMeadowImg || m.fairyImg, standImg: m.fairyImg, name: m.fairyName, emotion: null, desc: m.fairyDesc, canFly: true, pitch: hashPitch(m.fairyName) });
    });
    FRUITS.forEach(function (f) {
      // 水果精靈目前只有一張圖，沒有第二個姿勢可以交替
      list.push({ img: f.img, standImg: null, name: f.name, emotion: f.emotion, desc: f.desc, canFly: false, pitch: hashPitch(f.id) });
    });
    return list;
  }

  function showResidentModal(resident) {
    if (isSimplified()) {
      var hi = RESIDENT_GREETINGS[Math.floor(Math.random() * RESIDENT_GREETINGS.length)];
      var nameHtml = resident.emotion ? phoneticText(resident.emotion) + phoneticText('精靈') : phoneticText(resident.name);
      showModal(
        '<div class="text-center space-y-space-md">' +
        '<div class="relative inline-block"><img id="meadow-modal-img" src="' + resident.img + '" alt="' + escapeHtml(resident.name) + '" class="char-pop-in inline-block w-40 h-40 object-contain drop-shadow-lg" /></div>' +
        '<h2 class="text-[26px] font-bold text-primary">' + nameHtml + '</h2>' +
        '<p class="text-[22px] text-on-surface-variant">' + phoneticText(hi) + '</p>' +
        '<button class="w-full h-14 rounded-full bg-primary text-on-primary text-[20px]" onclick="closeModal()">👋 ' + phoneticText('掰掰') + '</button>' +
        '</div>'
      );
      makeCharacterInteractive(document.getElementById('meadow-modal-img'), resident.pitch);
      speak(hi); // 點花園居民的當下念出來
      return;
    }
    showModal(
      '<div class="text-center space-y-space-md">' +
      '<div class="relative inline-block"><img id="meadow-modal-img" src="' + resident.img + '" alt="' + resident.name + '" class="char-pop-in inline-block w-40 h-40 object-contain drop-shadow-lg" /></div>' +
      '<h2 class="font-headline-md text-headline-md text-primary">' + resident.name + '</h2>' +
      '<p class="font-body-md text-body-md text-on-surface-variant" id="meadow-modal-desc"></p>' +
      '<button class="w-full h-14 rounded-full bg-primary text-on-primary font-label-md text-label-md" onclick="closeModal()">👋 掰掰，等等再來找你</button>' +
      '</div>'
    );
    makeCharacterInteractive(document.getElementById('meadow-modal-img'), resident.pitch);
    var greeting = RESIDENT_GREETINGS[Math.floor(Math.random() * RESIDENT_GREETINGS.length)];
    typewriterVoice(document.getElementById('meadow-modal-desc'), greeting, resident.pitch);
  }

  // 找一個離其他居民有一定距離的隨機位置，避免大家擠成一團
  function pickSpacedSpot(w, h, minX, maxY, otherEls, selfEl) {
    var best = null, bestScore = -1;
    for (var attempt = 0; attempt < 6; attempt++) {
      var x = Math.random() * Math.max(1, w - MEADOW_SPRITE_SIZE);
      var y = minX + Math.random() * Math.max(1, maxY - minX);
      var minDist = Infinity;
      Array.from(otherEls).forEach(function (other) {
        if (other === selfEl) return;
        var ox = parseFloat(other.style.left) || 0, oy = parseFloat(other.style.top) || 0;
        var d = Math.hypot(x - ox, y - oy);
        if (d < minDist) minDist = d;
      });
      if (minDist >= MEADOW_MIN_GAP) return { x: x, y: y };
      if (minDist > bestScore) { bestScore = minDist; best = { x: x, y: y }; }
    }
    return best || { x: Math.random() * w, y: minX };
  }

  function startMeadowWander(el, resident, stageEl, layerEl) {
    var hopTimer = null;
    function setHopping(on) {
      if (hopTimer) { clearInterval(hopTimer); hopTimer = null; }
      if (!on || !resident.standImg) { el.src = resident.img; return; }
      var showingJump = true;
      hopTimer = setInterval(function () {
        showingJump = !showingJump;
        el.src = showingJump ? resident.img : resident.standImg;
      }, 750);
      meadowTimers.push(hopTimer);
    }
    function tick() {
      var w = stageEl.clientWidth, h = stageEl.clientHeight;
      var groundTop = h * 0.55;
      var spot = resident.canFly
        ? pickSpacedSpot(w, h, 0, h - MEADOW_SPRITE_SIZE, layerEl.children, el)
        : pickSpacedSpot(w, h, groundTop, h - MEADOW_SPRITE_SIZE, layerEl.children, el);
      var curX = parseFloat(el.style.left) || 0;
      var curY = parseFloat(el.style.top) || 0;
      el.style.transform = (spot.x < curX) ? 'scaleX(-1)' : 'scaleX(1)';
      var dist = Math.abs(spot.x - curX) + Math.abs(spot.y - curY);
      var duration = Math.max(1.4, dist / 35);
      el.style.transition = 'left ' + duration + 's linear, top ' + duration + 's linear';
      el.style.left = spot.x + 'px';
      el.style.top = spot.y + 'px';
      setHopping(true);
      var idleTime = 900 + Math.random() * 2600;
      var t = setTimeout(function () {
        setHopping(false);
        var t2 = setTimeout(tick, idleTime);
        meadowTimers.push(t2);
      }, duration * 1000);
      meadowTimers.push(t);
    }
    tick();
  }

  // 定期檢查居民彼此有沒有貼太近／重疊，太近的話就輕輕推開，像撞到會彈開一樣
  function startMeadowCollisionLoop(layerEl) {
    var t = setInterval(function () {
      var sprites = Array.from(layerEl.children);
      for (var i = 0; i < sprites.length; i++) {
        for (var j = i + 1; j < sprites.length; j++) {
          var a = sprites[i], b = sprites[j];
          var ax = parseFloat(a.style.left) || 0, ay = parseFloat(a.style.top) || 0;
          var bx = parseFloat(b.style.left) || 0, by = parseFloat(b.style.top) || 0;
          var dx = bx - ax, dy = by - ay;
          var dist = Math.hypot(dx, dy);
          if (dist > 0.1 && dist < MEADOW_SPRITE_SIZE * 0.75) {
            var push = (MEADOW_SPRITE_SIZE * 0.75 - dist) / 2;
            var ux = dx / dist, uy = dy / dist;
            a.style.transition = 'left 0.35s ease-out, top 0.35s ease-out';
            b.style.transition = 'left 0.35s ease-out, top 0.35s ease-out';
            a.style.left = (ax - ux * push) + 'px';
            a.style.top = (ay - uy * push) + 'px';
            b.style.left = (bx + ux * push) + 'px';
            b.style.top = (by + uy * push) + 'px';
          }
        }
      }
    }, 500);
    meadowTimers.push(t);
  }

  function initMeadow() {
    meadowTimers.forEach(clearTimeout);
    meadowTimers = [];
    var stage = document.getElementById('meadow-stage');
    var layer = document.getElementById('meadow-sprites-layer');
    layer.innerHTML = '';
    var w = stage.clientWidth, h = stage.clientHeight;
    var calm = !!(state && state.reducedMotion);
    var residents = meadowResidents();
    // 簡化動畫模式：不隨機走動、不彈開，均勻排好、保持站姿不蹦跳，降低感官刺激
    residents.forEach(function (resident, idx) {
      var img = document.createElement('img');
      img.src = calm ? resident.standImg || resident.img : resident.img;
      img.alt = resident.name;
      img.className = calm ? 'meadow-sprite meadow-sprite-calm' : 'meadow-sprite';
      if (calm) {
        var cols = Math.ceil(Math.sqrt(residents.length));
        var col = idx % cols, row = Math.floor(idx / cols);
        img.style.left = (20 + col * (MEADOW_SPRITE_SIZE + 16)) + 'px';
        img.style.top = (20 + row * (MEADOW_SPRITE_SIZE + 16)) + 'px';
        img.addEventListener('click', function (e) { e.stopPropagation(); showResidentModal(resident); });
        layer.appendChild(img);
      } else {
        img.style.left = (Math.random() * Math.max(1, w - MEADOW_SPRITE_SIZE)) + 'px';
        img.style.top = (resident.canFly ? Math.random() * Math.max(1, h * 0.5) : h * 0.6 + Math.random() * (h * 0.3)) + 'px';
        img.addEventListener('click', function (e) { e.stopPropagation(); showResidentModal(resident); });
        layer.appendChild(img);
        startMeadowWander(img, resident, stage, layer);
      }
    });
    if (!calm) startMeadowCollisionLoop(layer);
  }

  function playWaterFx() {
    var fx = document.getElementById('dew-drop-fx');
    fx.classList.remove('opacity-0');
    fx.classList.add('dew-fx-play');
    setTimeout(function () { fx.classList.remove('dew-fx-play'); fx.classList.add('opacity-0'); }, 1000);
    var wrapper = document.getElementById('plant-visual-wrapper');
    wrapper.classList.add('plant-grow-fx');
    setTimeout(function () { wrapper.classList.remove('plant-grow-fx'); }, 600);
  }

  document.getElementById('water-plant-btn').addEventListener('click', function () {
    if (state.waterInventory <= 0) {
      if (isSimplified()) {
        speak('甘露用完了。去寫心情日記，就有甘露！');
        showModal(
          '<div class="text-center space-y-space-md">' +
          '<span class="material-symbols-outlined text-tertiary" style="font-size:56px;">water_drop</span>' +
          '<h2 class="text-[26px] font-bold text-primary">' + phoneticText('甘露用完了') + '</h2>' +
          '<p class="text-[22px] text-on-surface-variant">' + phoneticText('去寫心情日記，就有甘露！') + '</p>' +
          '<button class="w-full h-14 rounded-full bg-primary text-on-primary text-[20px]" onclick="closeModal(); location.hash=\'diary\'; window.__switchView(\'diary\');">' + phoneticText('去寫日記') + '</button>' +
          '</div>'
        );
        return;
      }
      showModal(
        '<div class="text-center space-y-space-md">' +
        '<span class="material-symbols-outlined text-tertiary" style="font-size:56px;">water_drop</span>' +
        '<h2 class="font-headline-sm text-headline-sm text-primary">今天的甘露用完囉！</h2>' +
        '<p class="font-body-md text-body-md text-on-surface-variant">去「情緒澆灌日記」記錄今天的心情，就可以獲得更多甘露喔！</p>' +
        '<button class="w-full h-14 rounded-full bg-primary text-on-primary font-label-md text-label-md" onclick="closeModal(); location.hash=\'diary\'; window.__switchView(\'diary\');">前往情緒澆灌日記</button>' +
        '</div>'
      );
      return;
    }
    state.waterInventory -= 1;
    state.growthStage += 1;
    if (state.currentMood) state.moodHistory.push(state.currentMood);
    playWaterFx();
    playWater();

    if (state.growthStage >= 6) {
      // 計時器裡的 speak 在 iOS 可能不會響，所以在點擊當下先念
      if (isSimplified()) speak(MOODS[dominantMood()].fairyName + '出生了！');
      setTimeout(function () { triggerHatch(); }, 500);
    } else {
      saveState();
      renderGarden();
      if (isSimplified()) {
        speak('澆水成功！小樹長大了！');
        showModal(
          '<div class="text-center space-y-space-sm">' +
          '<span class="material-symbols-outlined text-primary" style="font-size:48px;">local_florist</span>' +
          '<h2 class="text-[26px] font-bold text-primary">' + phoneticText('澆水成功！') + '</h2>' +
          '<p class="text-[22px] text-on-surface-variant">' + phoneticText('小樹長大了！') + '</p>' +
          '<button class="w-full h-14 rounded-full bg-primary text-on-primary text-[20px]" onclick="closeModal()">' + phoneticText('好') + '</button>' +
          '</div>'
        );
        return;
      }
      showModal(
        '<div class="text-center space-y-space-sm">' +
        '<span class="material-symbols-outlined text-primary" style="font-size:48px;">local_florist</span>' +
        '<h2 class="font-headline-sm text-headline-sm text-primary">灌溉成功！</h2>' +
        '<p class="font-body-md text-body-md text-on-surface-variant">植物吸收了你的心情養分，又長大了一步！</p>' +
        '<button class="w-full h-12 rounded-full bg-primary text-on-primary font-label-md text-label-md" onclick="closeModal()">好的，繼續照顧它</button>' +
        '</div>'
      );
    }
  });

  function triggerHatch() {
    var moodKey = dominantMood();
    var m = MOODS[moodKey];
    if (state.unlockedFairies.indexOf(moodKey) === -1) state.unlockedFairies.push(moodKey);
    state.harvestCount += 1;
    state.growthStage = 0;
    state.moodHistory = [];
    saveState();
    meadowInitialized = false; // 有新仙子加入花園居民，重新整理草地
    renderGarden();
    playSuccess();
    var calmHatch = !!state.reducedMotion;
    var simpleHatch = isSimplified();
    var imgClass = calmHatch ? 'inline-block w-40 h-40 object-contain drop-shadow-lg' : (m.hatchFrames ? 'inline-block w-40 h-40 object-contain drop-shadow-lg' : 'char-pop-in inline-block w-40 h-40 object-contain drop-shadow-lg');
    showModal(simpleHatch ?
      '<div class="text-center space-y-space-md">' +
      '<div class="relative inline-block"><img id="hatch-fairy-img" src="' + m.fairyImg + '" alt="' + escapeHtml(m.fairyName) + '" class="' + imgClass + '" /></div>' +
      '<h2 class="text-[26px] font-bold text-primary">✨ ' + phoneticText(m.fairyName) + ' ✨</h2>' +
      '<div class="bg-surface-container-low rounded-lg p-space-md space-y-space-xs">' +
      '<p class="text-[20px] text-primary font-bold">' + phoneticText('本領：') + phoneticText(m.simpleSkill) + '</p>' +
      '<p class="text-[20px] text-on-surface-variant">' + phoneticText(m.simpleSkillDesc) + '</p>' +
      '</div>' +
      '<p class="text-[22px] text-on-surface-variant" id="hatch-fairy-desc">' + phoneticText('很高興認識你！') + '</p>' +
      '<button class="w-full h-14 rounded-full bg-primary text-on-primary text-[20px]" onclick="closeModal()">🤝 ' + phoneticText('好的') + '</button>' +
      '</div>' :
      '<div class="text-center space-y-space-md">' +
      '<div class="relative inline-block"><img id="hatch-fairy-img" src="' + m.fairyImg + '" alt="' + m.fairyName + '" class="' + imgClass + '" /></div>' +
      '<h2 class="font-headline-md text-headline-md text-primary">✨ 專屬綻放！' + m.fairyName + ' ✨</h2>' +
      '<div class="bg-surface-container-low rounded-lg p-space-md text-left space-y-space-xs">' +
      '<p class="font-label-md text-label-md text-primary">心靈天賦：【' + m.skillName + '】</p>' +
      '<p class="font-body-sm text-body-sm text-on-surface-variant">' + m.skillDesc + '</p>' +
      '</div>' +
      '<p class="font-body-sm text-body-sm text-on-surface-variant" id="hatch-fairy-desc"></p>' +
      '<button class="w-full h-14 rounded-full bg-primary text-on-primary font-label-md text-label-md" onclick="closeModal()">🤝 開始守護</button>' +
      '</div>'
    );
    var hatchPitch = hashPitch(m.fairyName);
    var hatchImg = document.getElementById('hatch-fairy-img');
    if (m.hatchFrames && !calmHatch) {
      // 播放蛻變分解動畫（去背後的影片截幀），先預先載入所有格數再播放，避免邊播邊等圖造成播放變慢
      var hf = m.hatchFrames;
      var urls = [];
      for (var fi = 1; fi <= hf.count; fi++) urls.push(hf.dir + '/f_' + String(fi).padStart(3, '0') + '.png');
      Promise.all(urls.map(function (url) {
        return new Promise(function (resolve) {
          var im = new Image();
          im.onload = im.onerror = resolve;
          im.src = url;
        });
      })).then(function () {
        var frame = 1;
        hatchImg.src = urls[0];
        var animTimer = setInterval(function () {
          frame++;
          if (frame > hf.count) {
            clearInterval(animTimer);
            hatchImg.src = m.fairyImg;
            hatchImg.classList.add('char-pop-in');
            makeCharacterInteractive(hatchImg, hatchPitch);
            return;
          }
          hatchImg.src = urls[frame - 1];
        }, 1000 / hf.fps);
      });
    } else {
      makeCharacterInteractive(hatchImg, hatchPitch);
    }
    if (!simpleHatch) typewriterVoice(document.getElementById('hatch-fairy-desc'), '很高興認識你，以後就是好夥伴了！', hatchPitch);
  }

  // ============ 情緒澆灌日記 ============
  var diarySelectedMood = null;

  // 簡單／中等難度的日記：點一張表情臉選心情。每種心情用一個簡單的詞（不是「快樂日光」這種比喻），
  // 搭配大表情；點下去會念「我覺得快樂」。第二步用語音說說今天的事（三種難度都有麥克風），獎勵規則跟困難版一致。
  var DIARY_SIMPLE = {
    sunny:  { emoji: '😊', word: '快樂' },
    storm:  { emoji: '😠', word: '生氣' },
    rain:   { emoji: '😢', word: '難過' },
    breeze: { emoji: '😌', word: '平靜' },
    fog:    { emoji: '😨', word: '害怕' }
  };
  var SIMPLE_DIARY_DROPS = 2;

  // 換難度（換學生）時，頁面上固定的標題要換回原文：第一次載入時先把 HTML 裡的原文記下來
  var DIARY_CHROME_IDS = ['diary-headline', 'diary-step1-title', 'diary-step1-note', 'diary-step2-title', 'diary-submit-title', 'diary-submit-desc', 'diary-history-title'];
  DIARY_CHROME_IDS.forEach(function (id) { var el = document.getElementById(id); el.dataset.orig = el.innerHTML; });

  function setDiaryChrome() {
    var simple = isSimplified();
    var texts = simple ? {
      'diary-headline': phoneticText('今天的心情怎麼樣？'),
      'diary-step1-title': phoneticText('選一個心情'),
      'diary-step1-note': '',
      'diary-step2-title': SpeechRec ? phoneticText('說說今天發生的事') : phoneticText('寫下今天發生的事'),
      'diary-submit-title': phoneticText('完成今天的心情'),
      'diary-submit-desc': '',
      'diary-history-title': phoneticText('我的心情紀錄')
    } : null;
    DIARY_CHROME_IDS.forEach(function (id) {
      var el = document.getElementById(id);
      el.innerHTML = simple ? texts[id] : el.dataset.orig;
    });
    // 簡單版沒有語音辨識就沒辦法輸入（孩子不用打字），這時整張卡片隱藏，獎勵維持固定 2 滴
    document.getElementById('diary-step2-card').hidden = (activeDifficulty === 'easy' && !SpeechRec);
    setupDiaryVoice();
  }

  // 日記步驟 2 的語音輸入：三種難度共用同一顆麥克風；簡單版隱藏文字框（避免出現沒有注音的國字），改用「再聽一次」確認
  var diaryDictating = false;
  function diaryMicIdleText() {
    if (activeDifficulty === 'hard') return SpeechRec ? '按下麥克風，用說的也可以' : '';
    return activeDifficulty === 'easy' ? phoneticText('按一下麥克風，說說看') : phoneticText('按一下麥克風，說說看，也可以自己打字');
  }
  function setDiaryMicStatus(html) { document.getElementById('diary-mic-status').innerHTML = html; }
  function updateDiaryReplay() {
    var text = document.getElementById('diary-journal-input').value.trim();
    var btn = document.getElementById('diary-replay-btn');
    btn.hidden = !(isSimplified() && text);
    btn.dataset.speak = text;
    document.getElementById('diary-replay-label').innerHTML = phoneticText('再聽一次');
  }
  function setupDiaryVoice() {
    stopDictation();
    diaryDictating = false;
    var easy = activeDifficulty === 'easy';
    document.getElementById('diary-voice-row').hidden = !SpeechRec;
    document.getElementById('diary-text-box').hidden = easy;
    document.getElementById('diary-mic-btn').classList.remove('listening');
    document.getElementById('diary-mic-icon').textContent = 'mic';
    document.getElementById('diary-journal-input').placeholder = isSimplified()
      ? (SpeechRec ? '按麥克風說說看，也可以自己打字' : '今天發生了什麼事？寫一點點就好')
      : '今天發生了什麼事？不用寫很多，真實就好...';
    setDiaryMicStatus(diaryMicIdleText());
    updateDiaryReplay();
  }
  document.getElementById('diary-mic-btn').addEventListener('click', function () {
    var input = document.getElementById('diary-journal-input');
    if (diaryDictating) { stopDictation(); return; }
    var easy = activeDifficulty === 'easy';
    var base = easy ? '' : input.value.trim();
    var btn = document.getElementById('diary-mic-btn');
    var started = startDictation({
      onText: function (t) {
        input.value = (base ? base + ' ' : '') + t;
        input.dispatchEvent(new Event('input'));
      },
      onEnd: function (err) {
        diaryDictating = false;
        btn.classList.remove('listening');
        document.getElementById('diary-mic-icon').textContent = 'mic';
        if (err === 'not-allowed' || err === 'service-not-allowed') {
          setDiaryMicStatus(isSimplified() ? phoneticText('麥克風不能用，請問老師') : '無法使用麥克風，請到瀏覽器設定允許使用，或直接打字');
        } else if (err === 'no-speech') {
          setDiaryMicStatus(isSimplified() ? phoneticText('沒有聽到，再試一次') : '沒有聽到聲音，再按一次麥克風試試');
        } else if (err) {
          setDiaryMicStatus(isSimplified() ? phoneticText('沒有成功，再試一次') : '語音辨識沒有成功，再試一次，或直接打字');
        } else if (input.value.trim()) {
          setDiaryMicStatus(isSimplified() ? phoneticText('錄下來了，再按可以重說') : '已經記下來了，可以修改，或再按一次麥克風補充');
        } else {
          setDiaryMicStatus(diaryMicIdleText());
        }
        updateDiaryReplay();
        updateDiarySubmitState();
      }
    });
    if (!started) { setDiaryMicStatus(diaryMicIdleText()); return; }
    diaryDictating = true;
    btn.classList.add('listening');
    document.getElementById('diary-mic-icon').textContent = 'stop';
    setDiaryMicStatus(isSimplified() ? phoneticText('正在聽…') : '正在聽你說…');
  });

  function renderDiaryMoodPicker() {
    var wrap = document.getElementById('diary-mood-picker');
    if (isSimplified()) {
      wrap.innerHTML = MOOD_ORDER.map(function (key) {
        var d = DIARY_SIMPLE[key];
        var active = diarySelectedMood === key;
        return '<button type="button" data-mood="' + key + '" aria-label="' + d.word + '" class="diary-mood-btn flex flex-col items-center justify-center gap-space-xs p-space-md rounded-2xl border-2 transition-all duration-200 min-h-[140px] active:scale-95 ' +
          (active ? 'bg-primary-fixed/60 border-primary ring-2 ring-primary shadow-md' : 'bg-surface-container-low border-outline-variant hover:bg-surface-container-high') + '">' +
          '<span class="text-[56px] leading-none">' + d.emoji + '</span>' +
          '<span class="text-[22px] text-on-surface font-bold leading-tight">' + phoneticText(d.word) + '</span>' +
          '</button>';
      }).join('');
      wrap.querySelectorAll('.diary-mood-btn').forEach(function (btn) {
        if (state.lastEntryDate === todayStr()) { btn.disabled = true; return; } // 今天的心情已送出，不能再改
        btn.addEventListener('click', function () {
          diarySelectedMood = btn.dataset.mood;
          speak('我覺得' + DIARY_SIMPLE[diarySelectedMood].word); // 點擊當下念，iOS 需要使用者手勢
          renderDiaryMoodPicker();
          updateDiarySubmitState();
        });
      });
      return;
    }
    wrap.innerHTML = MOOD_ORDER.map(function (key) {
      var m = MOODS[key];
      var active = diarySelectedMood === key;
      return '<button type="button" data-mood="' + key + '" class="diary-mood-btn group flex flex-col items-center justify-center p-space-sm rounded-lg transition-all duration-200 text-center min-h-[96px] active:scale-95 ' +
        (active ? 'bg-primary-fixed/60 ring-2 ring-primary shadow-sm' : 'bg-surface-container-low hover:bg-surface-container-high') + '">' +
        '<span class="material-symbols-outlined text-[36px] ' + (active ? 'text-primary' : 'text-on-surface-variant') + '">' + m.icon + '</span>' +
        '<span class="font-label-md text-label-md mt-space-xxs ' + (active ? 'text-primary font-bold' : 'text-on-surface') + '">' + m.label + '</span>' +
        '<span class="font-label-sm text-label-sm text-on-surface-variant">' + m.sub + '</span>' +
        '</button>';
    }).join('');
    wrap.querySelectorAll('.diary-mood-btn').forEach(function (btn) {
      if (state.lastEntryDate === todayStr()) { btn.disabled = true; return; } // 今天的心情已送出，不能再改
      btn.addEventListener('click', function () {
        diarySelectedMood = btn.dataset.mood;
        renderDiaryMoodPicker();
        updateDiarySubmitState();
      });
    });
  }

  // 今天已經送出的那一筆日記（心情送出後，還可以回來補寫今天的小事）
  function todayEntry() {
    if (state.lastEntryDate !== todayStr()) return null;
    for (var i = state.diaryEntries.length - 1; i >= 0; i--) {
      if (state.diaryEntries[i].date === todayStr()) return state.diaryEntries[i];
    }
    return null;
  }
  // 步驟 2 有沒有地方可以輸入：簡單版沒有語音辨識時整張卡片隱藏
  function diaryTextInputAvailable() { return !(activeDifficulty === 'easy' && !SpeechRec); }

  function updateDiarySubmitState() {
    var btn = document.getElementById('diary-submit-btn');
    var label = document.getElementById('diary-submit-label');
    var alreadyToday = state.lastEntryDate === todayStr();
    if (alreadyToday && todayEntry() && diaryTextInputAvailable()) {
      // 心情已送出，但還能補寫（第一次補寫再得 1 滴）或修改今天的日記
      var entry = todayEntry();
      var t = document.getElementById('diary-journal-input').value.trim();
      var firstAdd = entry.drops < 2;
      btn.disabled = !t || (!firstAdd && t === entry.text);
      if (isSimplified()) label.innerHTML = firstAdd ? phoneticText('補寫完成，再得一滴甘露') : phoneticText('儲存修改');
      else label.textContent = firstAdd ? '補寫完成，再獲得 1 滴甘露' : '儲存修改';
      return;
    }
    if (isSimplified()) {
      btn.disabled = alreadyToday || !diarySelectedMood;
      var hasText = !!document.getElementById('diary-journal-input').value.trim() || (activeDifficulty === 'easy' && !SpeechRec);
      label.innerHTML = alreadyToday ? phoneticText('今天完成了') : (!diarySelectedMood ? phoneticText('先選一個心情') : (hasText ? phoneticText('完成，得到兩滴甘露') : phoneticText('完成，得到一滴甘露')));
      return;
    }
    if (alreadyToday) {
      btn.disabled = true;
      label.textContent = '今天已經澆灌過囉，明天再來';
      return;
    }
    if (!diarySelectedMood) {
      btn.disabled = true;
      label.textContent = '先選一個心情吧';
      return;
    }
    var text = document.getElementById('diary-journal-input').value.trim();
    var drops = 1 + (text.length > 0 ? 1 : 0);
    btn.disabled = false;
    label.textContent = '完成澆灌，獲得 ' + drops + ' 滴甘露';
  }

  function renderDiaryHistory() {
    var list = document.getElementById('diary-history-list');
    var entries = state.diaryEntries.slice(-7).reverse();
    if (isSimplified()) {
      list.innerHTML = entries.length ? entries.map(function (e) {
        var d = DIARY_SIMPLE[e.mood];
        return '<article class="bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex items-center gap-space-md">' +
          '<span class="text-[40px] leading-none">' + d.emoji + '</span>' +
          '<span class="text-[22px] text-on-surface font-bold flex-1">' + phoneticText(d.word) +
          (e.text ? (activeDifficulty === 'medium' ? ' <span class="text-[16px] font-normal text-on-surface-variant">' + escapeHtml(e.text) + '</span>' : ' <span class="material-symbols-outlined text-[20px] align-middle text-primary">mic</span>') : '') + '</span>' +
          '<span class="font-label-sm text-label-sm text-on-surface-variant">' + e.date + '</span>' +
          '<span class="font-label-sm text-label-sm text-tertiary flex items-center flex-shrink-0"><span class="material-symbols-outlined text-[14px]">water_drop</span>+' + e.drops + '</span>' +
          '</article>';
      }).join('') : '<p class="text-[20px] text-on-surface-variant p-space-md">' + phoneticText('還沒有紀錄') + '</p>';
      return;
    }
    if (!entries.length) {
      list.innerHTML = '<p class="font-body-sm text-body-sm text-on-surface-variant p-space-md">還沒有紀錄，寫下今天的第一篇日記吧！</p>';
      return;
    }
    list.innerHTML = entries.map(function (e) {
      var m = MOODS[e.mood];
      return '<article class="bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex items-start gap-space-md">' +
        '<div class="w-10 h-10 rounded-full ' + m.swatch + ' flex items-center justify-center flex-shrink-0"><span class="material-symbols-outlined text-[20px]">' + m.icon + '</span></div>' +
        '<div class="flex-1 min-w-0">' +
        '<div class="flex items-center justify-between gap-space-xs">' +
        '<span class="font-label-md text-label-md text-on-surface font-bold">' + m.label + ' · ' + e.date + '</span>' +
        '<span class="font-label-sm text-label-sm text-tertiary flex items-center flex-shrink-0"><span class="material-symbols-outlined text-[14px]">water_drop</span>+' + e.drops + '</span>' +
        '</div>' +
        (e.text ? '<p class="font-body-sm text-body-sm text-on-surface-variant mt-space-xxs line-clamp-2">' + escapeHtml(e.text) + '</p>' : '') +
        '</div></article>';
    }).join('');
  }

  function escapeHtml(str) {
    var div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function setDiaryCharCount(n) {
    var el = document.getElementById('diary-char-count');
    if (isSimplified()) el.innerHTML = phoneticText('已記錄') + ' ' + n + ' ' + phoneticText('字');
    else el.textContent = '已記錄 ' + n + ' 字';
  }

  function renderDiary() {
    refreshDewBadges();
    diarySelectedMood = null;
    setDiaryChrome();
    var alreadyToday = state.lastEntryDate === todayStr();
    var entry = todayEntry();
    if (entry) diarySelectedMood = entry.mood; // 今天已送出的心情：顯示選好的樣子，不能再改
    var prefill = (entry && diaryTextInputAvailable()) ? (entry.text || '') : '';
    document.getElementById('diary-journal-input').value = prefill;
    setDiaryCharCount(prefill.length);
    renderDiaryMoodPicker();
    updateDiaryReplay();
    var canAddText = !!entry && entry.drops < 2 && diaryTextInputAvailable(); // 心情已送出但還沒補寫小事
    if (isSimplified()) {
      document.getElementById('diary-stage-badge').textContent = '💧 ' + state.growthStage + ' / 6';
      document.getElementById('diary-lock-msg').innerHTML = !alreadyToday ? '' : (canAddText ? phoneticText('想補寫今天的事，再得一滴甘露！') : phoneticText('今天完成了，明天再來！'));
    } else {
      document.getElementById('diary-stage-badge').textContent = '目前小樹進度 · ' + state.growthStage + '/6 滴甘霖';
      document.getElementById('diary-lock-msg').textContent = !alreadyToday
        ? '每一次坦率面對自己的感受，都在滋養心靈裡最勇敢的種子。'
        : (canAddText ? '今天的心情已經記錄好了！想補寫今天發生的事，可以在下面寫，再獲得 1 滴甘露。' : '今天已經完成澆灌了，明天再一起繼續記錄心情吧！');
    }
    updateDiarySubmitState();
    renderDiaryHistory();
  }

  document.getElementById('diary-journal-input').addEventListener('input', function (e) {
    setDiaryCharCount(e.target.value.trim().length);
    updateDiaryReplay();
    updateDiarySubmitState();
  });

  document.getElementById('diary-submit-btn').addEventListener('click', function () {
    var simple = isSimplified();
    if (state.lastEntryDate === todayStr()) {
      // 今天的心情已經送出：這裡是補寫（第一次補寫再得 1 滴）或修改今天的日記
      var entry = todayEntry();
      if (!entry || !diaryTextInputAvailable()) return;
      var newText = document.getElementById('diary-journal-input').value.trim();
      if (!newText || newText === entry.text) return;
      stopDictation();
      var gained = entry.drops < 2;
      entry.text = newText;
      if (gained) { entry.drops += 1; state.waterInventory += 1; }
      saveState();
      renderDiary();
      refreshDewBadges();
      if (gained) playSuccess();
      if (simple) {
        speak(gained ? '寫好了！再得一滴甘露！' : '日記已更新');
        showModal(
          '<div class="text-center space-y-space-sm">' +
          '<span class="material-symbols-outlined text-tertiary" style="font-size:48px;">' + (gained ? 'celebration' : 'check_circle') + '</span>' +
          '<h2 class="text-[26px] font-bold text-primary">' + (gained ? phoneticText('寫好了！') + ' ' + phoneticText('再得一滴甘露！') : phoneticText('日記已更新')) + '</h2>' +
          '<button class="w-full h-14 rounded-full bg-primary text-on-primary text-[20px]" onclick="closeModal()">' + phoneticText('好') + '</button>' +
          '</div>'
        );
      } else {
        showModal(
          '<div class="text-center space-y-space-sm">' +
          '<span class="material-symbols-outlined text-tertiary" style="font-size:48px;">' + (gained ? 'celebration' : 'check_circle') + '</span>' +
          '<h2 class="font-headline-sm text-headline-sm text-primary">' + (gained ? '補寫成功！又獲得 1 滴甘露' : '今天的日記已更新') + '</h2>' +
          '<button class="w-full h-12 rounded-full bg-primary text-on-primary font-label-md text-label-md" onclick="closeModal()">好的</button>' +
          '</div>'
        );
      }
      return;
    }
    if (!diarySelectedMood) return;
    stopDictation();
    var text = document.getElementById('diary-journal-input').value.trim();
    // 三種難度規則一致：選心情 +1 滴、說（或寫）了小事再 +1 滴。唯一例外：簡單版的瀏覽器不支援語音辨識時，沒辦法輸入，直接給 2 滴
    var drops = (activeDifficulty === 'easy' && !SpeechRec) ? SIMPLE_DIARY_DROPS : 1 + (text.length > 0 ? 1 : 0);
    state.waterInventory += drops;
    state.diaryEntries.push({ date: todayStr(), mood: diarySelectedMood, text: text, drops: drops });
    state.lastEntryDate = todayStr();
    saveState();
    renderDiary();
    refreshDewBadges();
    playSuccess();
    if (simple) {
      speak('今天得到' + drops + '滴甘露。回花園，幫小樹澆水吧！');
      showModal(
        '<div class="text-center space-y-space-sm">' +
        '<span class="material-symbols-outlined text-tertiary" style="font-size:48px;">celebration</span>' +
        '<h2 class="text-[26px] font-bold text-primary">' + phoneticText('今天得到') + ' ' + drops + ' ' + phoneticText('滴甘露！') + '</h2>' +
        '<p class="text-[22px] text-on-surface-variant">' + phoneticText('回花園，幫小樹澆水吧！') + '</p>' +
        '<button class="w-full h-14 rounded-full bg-primary text-on-primary text-[20px]" onclick="closeModal(); location.hash=\'garden\'; window.__switchView(\'garden\');">' + phoneticText('去我的花園') + '</button>' +
        '</div>'
      );
      return;
    }
    showModal(
      '<div class="text-center space-y-space-sm">' +
      '<span class="material-symbols-outlined text-tertiary" style="font-size:48px;">celebration</span>' +
      '<h2 class="font-headline-sm text-headline-sm text-primary">今天獲得了 ' + drops + ' 滴甘露！</h2>' +
      '<p class="font-body-md text-body-md text-on-surface-variant">帶著這些甘露，回花園幫小樹澆水吧！</p>' +
      '<button class="w-full h-12 rounded-full bg-primary text-on-primary font-label-md text-label-md" onclick="closeModal(); location.hash=\'garden\'; window.__switchView(\'garden\');">前往我的心靈花園</button>' +
      '</div>'
    );
  });

  // ============ 成長六階圖鑑 ============
  function renderGrowth() {
    var simple = isSimplified();
    if (simple) {
      document.getElementById('growth-unlocked-count').innerHTML = state.unlockedFairies.length + ' / 5 ' + phoneticText('隻');
      document.getElementById('growth-harvest-count').innerHTML = state.harvestCount + ' ' + phoneticText('次');
    } else {
      document.getElementById('growth-unlocked-count').textContent = state.unlockedFairies.length + ' / 5 隻';
      document.getElementById('growth-harvest-count').textContent = state.harvestCount + ' 次';
    }

    var dom = dominantMood();
    var grid = document.getElementById('fairy-gallery-grid');
    grid.innerHTML = MOOD_ORDER.map(function (key) {
      var m = MOODS[key];
      var unlocked = state.unlockedFairies.indexOf(key) !== -1;
      var isInProgress = !unlocked && dom === key && state.moodHistory.length > 0;
      var progressPct = isInProgress ? Math.round((state.growthStage / 6) * 100) : 0;
      if (simple) {
        var d = DIARY_SIMPLE[key];
        var imgStyle = unlocked ? '' : 'filter:grayscale(1);opacity:.55;';
        return '<div class="flex flex-col justify-between rounded-lg bg-surface-container-lowest p-space-lg shadow-sm">' +
          '<div>' +
          '<div class="flex items-center justify-between mb-space-md">' +
          '<span class="inline-flex items-center gap-space-xxs px-space-sm py-space-xxs rounded-full ' + m.swatch + ' font-bold text-[18px]">' + d.emoji + ' ' + phoneticText(d.word) + '</span>' +
          (unlocked
            ? '<span class="flex items-center gap-1 text-primary text-[18px]"><span class="material-symbols-outlined text-[22px]">verified</span>' + phoneticText('是好朋友') + '</span>'
            : '<span class="text-secondary font-bold text-[18px]">' + phoneticText('正在長大') + ' ' + progressPct + '%</span>') +
          '</div>' +
          '<div class="relative w-full h-40 rounded-xl overflow-hidden mb-space-md bg-surface-container flex items-center justify-center shadow-inner">' +
          '<img src="' + m.fairyImg + '" alt="' + escapeHtml(m.fairyName) + '" class="w-28 h-28 object-contain" style="' + imgStyle + '" /></div>' +
          '<h3 class="text-[26px] font-bold text-on-surface mb-space-xs">' + phoneticText(m.fairyName) + '</h3>' +
          '<p class="text-[20px] text-on-surface-variant mb-space-sm">' + phoneticText(m.simpleDesc) + '</p>' +
          '<button type="button" class="simplified-speak-btn flex items-center gap-1.5 px-space-md py-space-xs rounded-full bg-primary-fixed text-primary mb-space-md" data-speak="' + escapeHtml(m.fairyName + '。' + m.simpleDesc + '本領是' + m.simpleSkill + '。' + m.simpleSkillDesc) + '">' +
          '<span class="material-symbols-outlined text-[22px]">volume_up</span><span class="text-[18px]">' + phoneticText('聽一聽') + '</span></button>' +
          '<div class="rounded-DEFAULT bg-surface-container p-space-md mb-space-md space-y-space-xxs">' +
          '<p class="text-[20px] text-primary font-bold">' + phoneticText('本領：') + phoneticText(m.simpleSkill) + '</p>' +
          '<p class="text-[18px] text-on-surface-variant">' + phoneticText(m.simpleSkillDesc) + '</p>' +
          '</div></div>' +
          (unlocked
            ? '<div class="p-space-sm rounded-DEFAULT bg-surface-container-high text-center text-[20px] text-primary">' + phoneticText('是你的好朋友！') + '</div>'
            : '<a href="#diary" data-view="jump" data-target="diary" class="w-full h-12 rounded-full bg-primary-fixed text-on-primary-fixed text-[20px] flex items-center justify-center">' + phoneticText('去寫心情日記') + '</a>') +
          '</div>';
      }
      return '<div class="flex flex-col justify-between rounded-lg bg-surface-container-lowest p-space-lg shadow-sm">' +
        '<div>' +
        '<div class="flex items-center justify-between mb-space-md">' +
        '<span class="inline-flex items-center gap-space-xxs px-space-sm py-space-xxs rounded-full ' + m.swatch + ' font-label-sm text-label-sm font-bold"><span class="material-symbols-outlined text-[16px]">' + m.icon + '</span> ' + m.label + '</span>' +
        (unlocked
          ? '<div class="flex items-center gap-space-xxs text-primary font-label-sm text-label-sm"><span class="material-symbols-outlined text-[18px]">verified</span><span>已常駐守護</span></div>'
          : '<div class="flex items-center gap-space-xxs text-secondary font-label-sm text-label-sm font-bold"><span class="material-symbols-outlined text-[18px]">timelapse</span><span>培育中 ' + progressPct + '%</span></div>') +
        '</div>' +
        '<div class="relative w-full h-40 rounded-xl overflow-hidden mb-space-md bg-surface-container flex items-center justify-center shadow-inner">' +
        '<img src="' + m.fairyImg + '" alt="' + m.fairyName + '" class="w-28 h-28 object-contain" style="' + (unlocked ? '' : 'filter:grayscale(1);opacity:.55;') + '" />' +
        '</div>' +
        '<h3 class="font-headline-sm text-headline-sm text-on-surface mb-space-xs">' + m.fairyName + '</h3>' +
        '<p class="font-body-sm text-body-sm text-on-surface-variant mb-space-md leading-relaxed">' + m.fairyDesc + '</p>' +
        '<div class="rounded-DEFAULT bg-surface-container p-space-md mb-space-md">' +
        '<div class="flex items-center gap-space-xs text-primary mb-space-xxs"><span class="font-label-md text-label-md">心靈天賦：【' + m.skillName + '】</span></div>' +
        '<p class="font-body-sm text-body-sm text-on-surface-variant">' + m.skillDesc + '</p>' +
        '</div></div>' +
        (unlocked
          ? '<div class="p-space-sm rounded-DEFAULT bg-surface-container-high text-center font-label-sm text-label-sm text-primary">已經是你的心靈夥伴囉！</div>'
          : '<a href="#diary" data-view="jump" data-target="diary" class="w-full h-11 rounded-full bg-primary-fixed text-on-primary-fixed font-label-md text-label-md flex items-center justify-center gap-space-xs">前往情緒日記繼續培育</a>') +
        '</div>';
    }).join('');
    // re-bind jump links generated dynamically
    grid.querySelectorAll('[data-view="jump"]').forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        location.hash = el.dataset.target;
        switchView(el.dataset.target);
      });
    });

    var timeline = document.getElementById('growth-stage-timeline');
    timeline.innerHTML = STAGE_INFO.map(function (info, idx) {
      var achieved = idx <= state.growthStage;
      var isCurrent = idx === state.growthStage;
      if (simple) {
        return '<div class="flex flex-col items-center text-center p-space-md rounded-lg bg-surface-container-lowest shadow-sm ' + (isCurrent ? 'ring-2 ring-primary shadow-md' : '') + '">' +
          '<div class="w-10 h-10 rounded-full flex items-center justify-center text-[16px] font-bold mb-space-xs ' + (isCurrent ? 'bg-primary text-on-primary' : 'bg-surface-container text-on-surface-variant') + '">💧 ' + idx + '</div>' +
          '<div class="w-16 h-16 rounded-full flex items-center justify-center mb-space-xs ' + (achieved ? 'bg-primary-fixed text-primary' : 'bg-surface-container-low text-on-surface-variant') + '"><span class="material-symbols-outlined text-[32px]">' + info.icon + '</span></div>' +
          '<span class="text-[20px] ' + (isCurrent ? 'text-primary font-bold' : 'text-on-surface') + ' mb-space-xxs">' + phoneticText(info.label) + '</span>' +
          '<span class="text-[16px] text-on-surface-variant">' + phoneticText(info.simple) + '</span>' +
          '<div class="mt-space-sm inline-flex items-center gap-1 text-[16px] ' + (achieved ? 'text-primary' : 'text-on-surface-variant') + '">' +
          '<span class="material-symbols-outlined text-[18px]">' + (achieved ? 'check_circle' : 'lock') + '</span>' + (achieved ? phoneticText('到了') : phoneticText('還沒到')) +
          '</div></div>';
      }
      return '<div class="flex flex-col items-center text-center p-space-md rounded-lg bg-surface-container-lowest shadow-sm ' + (isCurrent ? 'ring-2 ring-primary shadow-md' : '') + '">' +
        '<div class="w-10 h-10 rounded-full flex items-center justify-center font-label-sm text-label-sm font-bold mb-space-xs ' + (isCurrent ? 'bg-primary text-on-primary' : 'bg-surface-container text-on-surface-variant') + '">💧 ' + idx + '</div>' +
        '<div class="w-16 h-16 rounded-full flex items-center justify-center mb-space-xs ' + (achieved ? 'bg-primary-fixed text-primary' : 'bg-surface-container-low text-on-surface-variant') + '"><span class="material-symbols-outlined text-[32px]">' + info.icon + '</span></div>' +
        '<span class="font-label-md text-label-md ' + (isCurrent ? 'text-primary font-bold' : 'text-on-surface') + ' mb-space-xxs">' + info.label + '</span>' +
        '<span class="font-body-sm text-[13px] text-on-surface-variant leading-snug">' + info.desc + '</span>' +
        '<div class="mt-space-sm inline-flex items-center gap-1 text-[12px] ' + (achieved ? 'text-primary' : 'text-on-surface-variant') + '">' +
        '<span class="material-symbols-outlined text-[14px]">' + (achieved ? 'check_circle' : 'lock') + '</span> ' + (achieved ? '已達成' : '尚未到達') +
        '</div></div>';
    }).join('');
  }

  // ============ 靜心呼吸小島 ============
  var breathInterval = null;
  var audioCtx = null, breathOsc = null, breathGain = null;

  function ensureAudio() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }

  // 呼吸引導語：簡單／中等難度用注音，而且每次換階段會念出來（一開始的那一句在點「開始」的當下念，之後計時器接著念）
  function breathMsg(kind) {
    if (kind === 'ready') return isSimplified() ? phoneticText('準備好了嗎？') : '準備好了嗎？';
    if (kind === 'in') return isSimplified() ? phoneticText('慢慢吸氣…') : '慢慢吸氣……';
    return isSimplified() ? phoneticText('慢慢吐氣…') : '慢慢吐氣……';
  }
  function breathSpeak(kind) { if (isSimplified()) speak(kind === 'in' ? '慢慢吸氣' : '慢慢吐氣'); }

  function startBreathing() {
    var ring = document.getElementById('breath-ring');
    var text = document.getElementById('breath-text');
    var phase = 'inhale';
    ring.classList.add('inhale');
    text.innerHTML = breathMsg('in');
    breathSpeak('in');
    if (soundEnabled) {
      var ctx = ensureAudio();
      breathOsc = ctx.createOscillator();
      breathGain = ctx.createGain();
      breathOsc.type = 'sine';
      breathOsc.frequency.setValueAtTime(196, ctx.currentTime);
      breathGain.gain.setValueAtTime(0, ctx.currentTime);
      breathGain.gain.linearRampToValueAtTime(0.05, ctx.currentTime + 1);
      breathOsc.connect(breathGain);
      breathGain.connect(ctx.destination);
      breathOsc.start();
    }
    breathInterval = setInterval(function () {
      if (phase === 'inhale') {
        ring.classList.remove('inhale'); ring.classList.add('exhale');
        text.innerHTML = breathMsg('out');
        breathSpeak('out');
        phase = 'exhale';
      } else {
        ring.classList.remove('exhale'); ring.classList.add('inhale');
        text.innerHTML = breathMsg('in');
        breathSpeak('in');
        phase = 'inhale';
      }
    }, 4000);
    document.getElementById('breath-start-btn').classList.add('hidden');
    document.getElementById('breath-stop-btn').classList.remove('hidden');
  }

  function stopBreathing() {
    if (breathInterval && 'speechSynthesis' in window) window.speechSynthesis.cancel(); // 結束練習就別再念了
    if (breathInterval) { clearInterval(breathInterval); breathInterval = null; }
    if (breathOsc) {
      try {
        var ctx = audioCtx;
        breathGain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.3);
        (function (osc) { setTimeout(function () { try { osc.stop(); } catch (e) {} }, 350); })(breathOsc);
      } catch (e) {}
      breathOsc = null;
    }
    var ring = document.getElementById('breath-ring');
    if (ring) { ring.classList.remove('inhale', 'exhale'); }
    var text = document.getElementById('breath-text');
    if (text) text.innerHTML = breathMsg('ready');
    var startBtn = document.getElementById('breath-start-btn');
    var stopBtn = document.getElementById('breath-stop-btn');
    if (startBtn) startBtn.classList.remove('hidden');
    if (stopBtn) stopBtn.classList.add('hidden');
  }

  document.getElementById('breath-start-btn').addEventListener('click', startBreathing);
  document.getElementById('breath-stop-btn').addEventListener('click', stopBreathing);

  // ---------- 音效系統（也控制右上角「音效開關」，預設關閉，適合教室情境） ----------
  var soundEnabled = false;

  function playTap() {
    if (!soundEnabled) return;
    var ctx = ensureAudio();
    var now = ctx.currentTime;
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(360, now + 0.08);
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.start(now); osc.stop(now + 0.1);
  }

  function playWater() {
    if (!soundEnabled) return;
    var ctx = ensureAudio();
    var now = ctx.currentTime;
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(180, now);
    osc.frequency.exponentialRampToValueAtTime(720, now + 0.18);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.start(now); osc.stop(now + 0.22);
  }

  function playSuccess() {
    if (!soundEnabled) return;
    var ctx = ensureAudio();
    var now = ctx.currentTime;
    [523.25, 659.25, 783.99].forEach(function (freq, i) {
      var t = now + i * 0.09;
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.12, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
      osc.start(t); osc.stop(t + 0.35);
    });
  }

  function playWrong() {
    if (!soundEnabled) return;
    var ctx = ensureAudio();
    var now = ctx.currentTime;
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(160, now + 0.2);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    osc.start(now); osc.stop(now + 0.25);
  }

  // ---------- 角色語助聲＋打字機效果（動物森友會風格：邊打字邊發出可愛短音） ----------
  function charBlip(basePitch) {
    if (!soundEnabled) return;
    var ctx = ensureAudio();
    var now = ctx.currentTime;
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.type = 'triangle';
    var pitch = basePitch * (0.94 + Math.random() * 0.12);
    osc.frequency.setValueAtTime(pitch, now);
    osc.frequency.exponentialRampToValueAtTime(pitch * 0.85, now + 0.06);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
    osc.start(now); osc.stop(now + 0.07);
  }

  function hashPitch(str) {
    var h = 0;
    for (var i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) % 10000;
    return 340 + (h % 220); // 340~560Hz 之間，讓每個角色聲音略有不同
  }

  // 打字機逐字顯示＋每隔幾個字發出語助音，el 為容器、text 為要顯示的文字
  function typewriterVoice(el, text, basePitch) {
    if (!el) return;
    if (el._typewriterTimer) clearInterval(el._typewriterTimer); // 避免連續切換時，舊的打字機還在跑造成文字疊字
    el.textContent = '';
    var i = 0;
    el._typewriterTimer = setInterval(function () {
      if (i >= text.length) { clearInterval(el._typewriterTimer); el._typewriterTimer = null; return; }
      el.textContent += text[i];
      if (i % 2 === 0 && text[i] !== '，' && text[i] !== '。' && text[i] !== ' ') charBlip(basePitch);
      i++;
    }, 45);
  }

  var REACTION_LINES = ['嗨嗨！', '一起加油！', '咻咻咻～', '今天也要開心喔！', '抱抱～', '嘿嘿嘿', '呼呼～', '要不要一起玩？'];
  var RESIDENT_GREETINGS = ['嗨，很高興見到你！', '今天心情還好嗎？', '要不要一起深呼吸？', '你今天也很棒喔！', '謝謝你來看我～', '一起加油吧！', '你是我的好朋友！', '記得也要照顧自己喔！'];

  function spawnSparkles(container) {
    for (var i = 0; i < 6; i++) {
      var s = document.createElement('span');
      s.className = 'char-sparkle';
      s.textContent = '✨';
      s.style.left = '50%';
      s.style.top = '50%';
      s.style.fontSize = (10 + Math.random() * 10) + 'px';
      var angle = Math.random() * Math.PI * 2;
      var dist = 30 + Math.random() * 30;
      s.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
      s.style.setProperty('--dy', Math.sin(angle) * dist + 'px');
      container.appendChild(s);
      (function (el) { setTimeout(function () { el.remove(); }, 720); })(s);
    }
  }

  // 幫任何角色圖片（.char-portrait）加上「點一下就有反應」：Q 彈跳動＋語助音＋隨機可愛台詞泡泡
  function makeCharacterInteractive(imgEl, voicePitch) {
    if (!imgEl || imgEl.dataset.charBound) return;
    imgEl.dataset.charBound = '1';
    var calm = !!(state && state.reducedMotion);
    if (!calm) imgEl.classList.add('char-portrait');
    var wrapper = imgEl.parentElement;
    if (wrapper && getComputedStyle(wrapper).position === 'static') wrapper.style.position = 'relative';
    imgEl.addEventListener('click', function (e) {
      e.stopPropagation();
      if (!calm) {
        imgEl.classList.remove('char-tap-fx');
        void imgEl.offsetWidth; // 強制 reflow 讓動畫可以重新觸發
        imgEl.classList.add('char-tap-fx');
      }
      charBlip(voicePitch || 440);
      setTimeout(function () { charBlip((voicePitch || 440) * 1.15); }, 90);
      if (wrapper) {
        if (!calm) spawnSparkles(wrapper);
        var bubble = document.createElement('div');
        bubble.className = 'char-speech-bubble';
        var line = REACTION_LINES[Math.floor(Math.random() * REACTION_LINES.length)];
        if (isSimplified()) bubble.innerHTML = phoneticText(line); else bubble.textContent = line;
        wrapper.appendChild(bubble);
        setTimeout(function () { bubble.remove(); }, 1400);
      }
    });
  }

  // 觸控回饋：任何按鈕點擊都給一個小小的漣漪 + 音效
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('button, a.nav-link, a.nav-link-mobile, a[data-view="jump"]');
    if (!btn) return;
    playTap();
    if (state && state.reducedMotion) return; // 簡化動畫模式下不做漣漪擴散效果，但音效照常
    var rect = btn.getBoundingClientRect();
    var ripple = document.createElement('span');
    var size = Math.max(rect.width, rect.height) * 0.9;
    ripple.className = 'tap-ripple';
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = ((e.clientX - rect.left) - size / 2) + 'px';
    ripple.style.top = ((e.clientY - rect.top) - size / 2) + 'px';
    ripple.style.opacity = '0.25';
    var cs = getComputedStyle(btn);
    if (cs.position === 'static') btn.style.position = 'relative';
    btn.style.overflow = btn.style.overflow || 'hidden';
    btn.appendChild(ripple);
    setTimeout(function () { ripple.remove(); }, 500);
  }, true);

  // 右上角「音效開關」：控制所有 UI 音效 + 靜心呼吸小島的環境音
  document.getElementById('ambient-toggle-btn').addEventListener('click', function () {
    var icon = document.getElementById('ambient-toggle-icon');
    soundEnabled = !soundEnabled;
    if (soundEnabled) {
      ensureAudio();
      icon.textContent = 'volume_up';
      playTap();
    } else {
      if (breathOsc) {
        var ctx2 = audioCtx;
        breathGain.gain.linearRampToValueAtTime(0, ctx2.currentTime + 0.3);
        (function (osc) { setTimeout(function () { try { osc.stop(); } catch (e) {} }, 350); })(breathOsc);
        breathOsc = null;
      }
      icon.textContent = 'volume_off';
    }
  });

  // ---------- 朗讀開關（學生自己決定要不要自動念出文字題目） ----------
  function renderVoiceToggle() {
    var btn = document.getElementById('voice-toggle-btn');
    var icon = document.getElementById('voice-toggle-icon');
    voiceEnabled = !state || state.voiceOn !== false;
    icon.textContent = voiceEnabled ? 'record_voice_over' : 'voice_over_off';
    btn.classList.toggle('bg-primary-fixed', voiceEnabled);
    btn.setAttribute('aria-pressed', voiceEnabled ? 'true' : 'false');
    btn.title = voiceEnabled ? '朗讀：開。點一下關閉（影片聲音不受影響）' : '朗讀：關。點一下打開；想聽時可按「聽一聽」';
  }
  document.getElementById('voice-toggle-btn').addEventListener('click', function () {
    if (!state) return;
    state.voiceOn = state.voiceOn === false; // false → true，其餘 → false
    saveState();
    if ('speechSynthesis' in window) window.speechSynthesis.cancel(); // 關掉時，正在念的那句也停下來
    renderVoiceToggle();
    if (voiceEnabled) speak(isSimplified() ? '朗讀打開了' : '朗讀已開啟', true);
  });

  // ---------- 感官調節：簡化動畫開關 ----------
  function renderMotionToggle() {
    var btn = document.getElementById('motion-toggle-btn');
    var icon = document.getElementById('motion-toggle-icon');
    if (!state) return;
    icon.textContent = state.reducedMotion ? 'motion_photos_paused' : 'animation';
    document.body.classList.toggle('reduced-motion', !!state.reducedMotion);
    btn.classList.toggle('bg-primary-fixed', !!state.reducedMotion);
    btn.title = state.reducedMotion ? '已簡化動畫，點一下恢復正常動畫' : '簡化動畫（適合感官敏感的孩子）';
  }
  document.getElementById('motion-toggle-btn').addEventListener('click', function () {
    state.reducedMotion = !state.reducedMotion;
    saveState();
    renderMotionToggle();
    meadowInitialized = false;
    if (document.getElementById('view-garden') && !document.getElementById('view-garden').hidden) renderGarden();
  });

  // ---------- 隨時可用的深呼吸快捷鍵 ----------
  var quickBreathInterval = null;
  var quickBreathOsc = null, quickBreathGain = null;
  function openQuickBreathing() {
    var qSimple = isSimplified();
    showModal(
      '<div class="text-center space-y-space-lg">' +
      '<h2 class="font-headline-sm text-headline-sm text-primary flex items-center justify-center gap-space-xs"><span class="material-symbols-outlined">self_improvement</span> ' + (qSimple ? phoneticText('深呼吸一下') : '深呼吸一下') + '</h2>' +
      '<div class="breath-ring mx-auto" id="quick-breath-ring"><span class="font-headline-md text-headline-md text-primary" id="quick-breath-text">' + breathMsg('ready') + '</span></div>' +
      '<button class="w-full h-14 rounded-full bg-primary text-on-primary font-label-md text-label-md" onclick="closeModal()">👍 ' + (qSimple ? phoneticText('好多了') : '好多了，關閉') + '</button>' +
      '</div>'
    );
    var ring = document.getElementById('quick-breath-ring');
    var text = document.getElementById('quick-breath-text');
    var phase = 'inhale';
    ring.classList.add('inhale');
    text.innerHTML = breathMsg('in');
    breathSpeak('in');
    if (soundEnabled) {
      var ctx = ensureAudio();
      quickBreathOsc = ctx.createOscillator();
      quickBreathGain = ctx.createGain();
      quickBreathOsc.type = 'sine';
      quickBreathOsc.frequency.setValueAtTime(196, ctx.currentTime);
      quickBreathGain.gain.setValueAtTime(0, ctx.currentTime);
      quickBreathGain.gain.linearRampToValueAtTime(0.05, ctx.currentTime + 1);
      quickBreathOsc.connect(quickBreathGain);
      quickBreathGain.connect(ctx.destination);
      quickBreathOsc.start();
    }
    quickBreathInterval = setInterval(function () {
      if (phase === 'inhale') {
        ring.classList.remove('inhale'); ring.classList.add('exhale');
        text.innerHTML = breathMsg('out');
        breathSpeak('out');
        phase = 'exhale';
      } else {
        ring.classList.remove('exhale'); ring.classList.add('inhale');
        text.innerHTML = breathMsg('in');
        breathSpeak('in');
        phase = 'inhale';
      }
    }, 4000);
  }
  window.__stopQuickBreathing = function () {
    if (quickBreathInterval && 'speechSynthesis' in window) window.speechSynthesis.cancel();
    if (quickBreathInterval) { clearInterval(quickBreathInterval); quickBreathInterval = null; }
    if (quickBreathOsc) {
      try {
        var ctx = audioCtx;
        quickBreathGain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.3);
        (function (osc) { setTimeout(function () { try { osc.stop(); } catch (e) {} }, 350); })(quickBreathOsc);
      } catch (e) {}
      quickBreathOsc = null;
    }
  };
  document.getElementById('quick-breath-btn').addEventListener('click', openQuickBreathing);

  // ============ 智慧圖書館 ============
  var libInitialized = false;
  var FRUITS = [
    { id: 'durian', img: 'assets/fruits/durian.png', emotion: '生氣', short: '生氣 · 榴槤寶', icon: 'park', role: '界線守護者', roleIcon: 'shield',
      name: '刺刺蓮寶 · 榴槤守護精靈', slogan: '「生氣不是壞脾氣，而是保護柔軟內心的尖刺外殼！」',
      desc: '外殼長滿尖刺，像在警告外界『不要靠近我』。這層充滿防備的硬刺，其實是為了守護內部極度柔軟的果肉——當底線被侵犯時，為了保護脆弱自尊而豎起防衛小鎧甲。',
      need: '「尊重、公平與界線」', needDesc: '我不是故意要大發雷霆，我只是希望自己的原則被認真看待，渴望被尊重、被平等溫柔地對待。',
      inner: '「我感覺自己的底線被侵犯了，我需要你尊重並認真看待我。」', innerNote: '★ 標註：當榴槤精靈豎起尖刺時，這是內心發出的最真實呼求。',
      wisdom: '「刺是用來立界線，不是用來扎傷人」', wisdomDesc: '就像榴槤的尖刺，是為了守護珍貴柔軟的果肉。我們學會溫和而堅定地說出自己的界線，不刺傷他人，也能護住自己。',
      brainTitle: '大腦小知識：杏仁核警鈴', brainDesc: '當感覺底線受侵犯時，大腦小衛兵「杏仁核」會敲響警鑼，讓身體瞬間充滿警備能量。這是完全健康且正常的自我保護生理信號！',
      spells: [
        { t: '清晰說出界線：', s: '「當你這樣做時，我感到很生氣，因為我需要被尊重。請你現在停止這樣做。」', n: '適合場景：朋友沒問過就拿走你的文具、或開玩笑超過分寸時。' },
        { t: '暫停給予冷靜空間：', s: '「我現在心裡的火球很大，我需要先去平靜角落做 3 次深呼吸，等我平靜後再談。」', n: '適合場景：感覺自己快要忍不住想吼叫或摔東西時。' },
        { t: '尋求公平合作：', s: '「我希望能一起找到公平的解決辦法，而不是互相指責大聲吼叫。」', n: '適合場景：玩遊戲規則起爭執，或分工合作意見不合時。' }
      ] },
    { id: 'coconut', img: 'assets/fruits/coconut.png', emotion: '冷漠', short: '冷漠 · 椰子寶', icon: 'security', role: '心靈防空洞', roleIcon: 'security',
      name: '靜靜椰寶 · 椰子守護精靈', slogan: '「厚殼不是拒絕愛，是給心靈一個安靜修復的防空洞！」',
      desc: '外表包裹著厚重堅硬的殼，敲打時難以得到回應。看似與外界徹底隔絕、毫不在乎，但只要有耐心剖開硬殼，裡面其實藏著純淨豐富的水分，代表著為了自我保護而需要的安全空間。',
      need: '「空間、安全感與自我保護」', needDesc: '外面的聲音與刺激太多了，我需要暫時退回堅硬的外殼裡，給自己一段不被打擾的寧靜時光來平復心情。',
      inner: '「現在的狀況讓我無法負荷，我需要拉開距離來保護自己不受傷。」', innerNote: '★ 標註：冷淡並不是討厭你，而是心靈能量不足時的充電模式。',
      wisdom: '「厚殼不是拒絕愛，是給心靈一個安靜修復的防空洞」', wisdomDesc: '允許自己有縮回硬殼的權利。等水分蓄滿、力量恢復了，就會再次微笑探出頭來。',
      brainTitle: '大腦小知識：心理自我防禦機制', brainDesc: '當外在壓力超負荷時，大腦神經會啟動「暫停感知保護膜」，避免心靈被過度刺激壓垮，這是一種自然的自我修復調節。',
      spells: [
        { t: '溫和表達需要暫停：', s: '「我現在需要一點安靜時間，我想自己坐在這裡看會書。」', n: '適合場景：被許多人圍著問問題，感到不知所措甚至想逃跑時。' },
        { t: '給出預計回歸時間：', s: '「請給我半小時沉澱一下，等我平靜放鬆後再來找你。」', n: '適合場景：大人或同學急著找你討論，而你心裡還很混亂時。' },
        { t: '真誠說明並非針對：', s: '「我不是不在乎你，我只是現在需要整理自己的情緒。」', n: '適合場景：朋友誤以為你在生他的氣、不理他時。' }
      ] },
    { id: 'strawberry', img: 'assets/fruits/strawberry.png', emotion: '害怕', short: '害怕 · 草莓寶', icon: 'spa', role: '敏感小天線', roleIcon: 'spa',
      name: '莓莓怯寶 · 草莓守護精靈', slogan: '「承認害怕是勇敢的第一步，柔軟的心值得被溫柔抱抱！」',
      desc: '沒有任何堅硬的外皮保護，果肉直接外露且極度脆弱，稍微遇到碰撞或擠壓就會受傷。象徵著失去掌控感與預測能力時，那種亟需柔軟環境與安全感包覆的狀態。',
      need: '「安全感、可預測性與保護」', needDesc: '我面對陌生和未知時會心跳好快，我需要確定的安全環境、熟悉的陪伴，以及溫柔的鼓勵支持。',
      inner: '「這個情況超出了我的掌控，我需要確認環境是安全的。」', innerNote: '★ 標註：害怕是天生的小雷達，提醒我們要小心謹慎、尋找依靠。',
      wisdom: '「承認害怕是勇敢的第一步，柔軟的心值得被溫柔抱抱」', wisdomDesc: '即使外表脆弱像草莓，只要找到願意托住你的柔軟果盤，就能安全且安心地散發出甜美香氣。',
      brainTitle: '大腦小知識：恐懼與預測迴路', brainDesc: '當大腦預測不到下一步會發生什麼時，會本能地讓肌肉繃緊。這時溫暖的肢體接觸能迅速帶來安心感！',
      spells: [
        { t: '說出自己的不確定感：', s: '「我對接下來要做的事感到不安，心裡噗通噗通跳得好快。」', n: '適合場景：即將上台發言、進入新班級或嘗試新事物時。' },
        { t: '請求實體陪伴支援：', s: '「你可以牽著我的手，或是陪我一起走過去嗎？」', n: '適合場景：走進昏暗房間、去看牙醫或面對不熟悉的人事物時。' },
        { t: '請求具體清晰的步驟：', s: '「請告訴我接下來會發生什麼事，這樣我就能準備好了。」', n: '適合場景：行程臨時變動或不知道接下來該做什麼時。' }
      ] },
    { id: 'passionfruit', img: 'assets/fruits/passionfruit.png', emotion: '焦慮', short: '焦慮 · 百香果寶', icon: 'cyclone', role: '未來預警機', roleIcon: 'cyclone',
      name: '果果思寶 · 百香果守護精靈', slogan: '「思緒像百香果籽一樣多，一顆一顆理清就不慌了！」',
      desc: '外皮會隨著時間漸漸緊繃、皺縮，切開後裡面是密密麻麻、彼此糾結不清的籽與酸汁。就像面對未知與失控時，腦中紛亂無序、急需理出頭緒的思緒。',
      need: '「確定感、秩序與掌控感」', needDesc: '腦海裡有幾千個『萬一』在打轉，我需要把事情拆解成一小步一小步，重拾心裡的秩序感。',
      inner: '「面對未知我感到很慌亂，我需要一些明確的資訊或計畫來讓我安心。」', innerNote: '★ 標註：皺縮的外皮下，藏著希望把事情做好的認真與責任心。',
      wisdom: '「思緒像百香果籽一樣多，一顆一顆理清就不慌了」', wisdomDesc: '焦慮代表你很在意未來的結果。把無形的擔心寫在紙上，變成看得見的步驟，力量就回來了。',
      brainTitle: '大腦小知識：工作記憶過載', brainDesc: '當我們同時擔憂太多事情時，大腦的「暫存空間」會被塞爆。拿筆寫下來能立刻為大腦釋放暫存記憶體！',
      spells: [
        { t: '具象化混亂的思緒：', s: '「我的腦袋像百香果籽一樣打了結，我需要列張清單把事情寫下來。」', n: '適合場景：考試前夕、功課很多或明天有很多計畫時。' },
        { t: '設定微小行動第一步：', s: '「我們可以一步一步慢慢來嗎？我們先只做第一件小事。」', n: '適合場景：感覺挑戰太大不知從何下手而發慌時。' },
        { t: '理性沙盤推演預案：', s: '「如果發生最壞的情況，我們有什麼應對辦法呢？」', n: '適合場景：一直反覆擔心特定意外狀況發生時。' }
      ] },
    { id: 'watermelon', img: 'assets/fruits/watermelon.png', emotion: '快樂', short: '快樂 · 西瓜寶', icon: 'mood', role: '陽光分享大使', roleIcon: 'mood',
      name: '瓜瓜樂寶 · 西瓜守護精靈', slogan: '「飽滿的甜美，分享給夥伴會變成雙倍的陽光！」',
      desc: '體積飽滿、色彩鮮豔且富含水分，切開時散發出一種暢快、豐盛且適合分享的氛圍。代表著內心渴望的連結與成就感都被充分滿足時，那種開闊且有價值的身心狀態。',
      need: '「連結、成就感與自我實現」', needDesc: '我體驗到了前所未有的滿足與喜悅，非常渴望將這份豐盛的美好傳遞給身邊重視的人！',
      inner: '「我渴望的事物得到了滿足，我感覺自己是有價值的、被愛的。」', innerNote: '★ 標註：西瓜清甜多汁，讓心靈的花園開滿燦爛的花朵。',
      wisdom: '「飽滿的甜美，分享給夥伴會變成雙倍的陽光」', wisdomDesc: '快樂不只是自己的歡呼，當我們把快樂當作甘露澆灌周遭，花園裡的每一棵植物都會跟著發光。',
      brainTitle: '大腦小知識：多巴胺與內啡肽', brainDesc: '當目標達成或與人產生深刻連結時，大腦會釋放多巴胺與內啡肽，帶來神清氣爽的滿足感。',
      spells: [
        { t: '大聲認可自己：', s: '「今天終於做到了這件事，我心裡好有成就感、好開心！」', n: '適合場景：克服難關、做出一件心愛作品或挑戰成功時。' },
        { t: '邀請好友共享喜悅：', s: '「這份好心情我想跟你們一起慶祝，我們一起去玩吧！」', n: '適合場景：有好消息想和好朋友或家人分享時。' },
        { t: '表達真摯的感謝：', s: '「謝謝你們陪我一起完成這項挑戰，有你們在太棒了！」', n: '適合場景：團隊獲勝、合作完成勞作或得到大家幫忙時。' }
      ] },
    { id: 'lemon', img: 'assets/fruits/lemon.png', emotion: '難過', short: '難過 · 檸檬寶', icon: 'water_drop', role: '心靈療癒泉', roleIcon: 'water_drop',
      name: '檬檬酸寶 · 檸檬守護精靈', slogan: '「酸澀是一杯檸檬水，加點同理的溫水就能化為甘甜！」',
      desc: '充滿強烈的酸澀感，單獨品嚐時會讓人忍不住皺眉甚至泛淚。但只要願意加入一點溫水與糖分，就能化解刺骨的酸，轉化為滋潤身心的養分。',
      need: '「安慰、陪伴、同理與接納」', needDesc: '我現在心裡沉甸甸又酸酸的，不需要大道理，只需要你坐在我身邊，陪著我一起接納這份失落。',
      inner: '「我失去了一些重要的東西或受了傷，我需要被溫柔地理解與接住。」', innerNote: '★ 標註：眼淚不是脆弱，眼淚是釋放壓力的清泉。',
      wisdom: '「酸澀是一杯檸檬水，加點同理的溫水就能化為甘甜」', wisdomDesc: '每一顆檸檬都是成長的提味劑。歷經悲傷後的溫柔與同理心，會讓你成為更懂得體貼他人的心靈園丁。',
      brainTitle: '大腦小知識：情緒排毒', brainDesc: '因情緒哭泣流出的眼淚，能幫助釋放壓力荷爾蒙。哭泣後深呼吸，身體會重新放鬆下來。',
      spells: [
        { t: '坦誠說出脆弱與渴望：', s: '「我現在心裡酸酸的好難受，你能給我一個溫暖的擁抱嗎？」', n: '適合場景：失去心愛的玩具、寵物離開或與好友鬧彆扭時。' },
        { t: '請求無聲的安靜陪伴：', s: '「請靜靜陪我坐一下，只要聽我說說話就好，不需要急著解決。」', n: '適合場景：心情極度低落，不想聽說教或大道理時。' },
        { t: '表達這件事對自己的重要性：', s: '「我受傷了，因為這件事對我來說真的很重要、很有意義。」', n: '適合場景：努力很久卻沒得到好成績、心血被忽視時。' }
      ] },
    { id: 'greenapple', img: 'assets/fruits/greenapple.png', emotion: '嫉妒', short: '嫉妒 · 青蘋果寶', icon: 'nature', role: '潛力尋寶官', roleIcon: 'nature',
      name: '青青果寶 · 青蘋果守護精靈', slogan: '「青綠也有青綠的脆甜，每顆蘋果都有自己成熟的花期！」',
      desc: '外表帶著未成熟的青綠色，口感酸中帶澀。看著別人的鮮紅與甜美，內心產生了拉扯，背後其實是渴望確認自我價值，期盼自己也能被看見、被重視。',
      need: '「自我價值、安全感與被重視」', needDesc: '我也好想成為大家眼中的焦點，害怕自己被忽視或比下去，渴望確認自己的獨特光芒也是重要的。',
      inner: '「我害怕自己不夠好、擔心被取代，我渴望確認自己是獨特且重要的。」', innerNote: '★ 標註：嫉妒就像一面鏡子，照出你心底其實有多麼想成為更好的自己。',
      wisdom: '「青綠也有青綠的脆甜，每顆蘋果都有自己成熟的花期」', wisdomDesc: '不必羨慕紅蘋果的早熟，青蘋果爽脆清新也有專屬風味。把看著別人的目光轉回自己，開始為自己澆水！',
      brainTitle: '大腦小知識：社會比較', brainDesc: '人類是群居生物，比較時大腦會發出痛感信號。把「競爭思維」轉為「欣賞學習」，能重新啟動成長心態！',
      spells: [
        { t: '勇敢承認渴望被看見：', s: '「看到他表現那麼亮眼，我也好想被看見、被真誠地稱讚。」', n: '適合場景：看到同學得獎、受到大人讚許而心裡酸酸時。' },
        { t: '肯定自我專屬亮點：', s: '「我雖然這方面還在練習，但我也擁有自己獨特的優點與專長！」', n: '適合場景：覺得自己似乎樣樣都不如別人的自我懷疑時刻。' },
        { t: '轉化為向他人學習的動力：', s: '「我願意向他的長處請教學習，同時也給自己的努力拍拍手！」', n: '適合場景：想打破嫉妒的彆扭，與優秀夥伴建立友好關係時。' }
      ] },
    { id: 'grapefruit', img: 'assets/fruits/grapefruit.png', emotion: '委屈', short: '委屈 · 葡萄柚寶', icon: 'balance', role: '真理公道伯', roleIcon: 'balance',
      name: '柚柚甘寶 · 葡萄柚守護精靈', slogan: '「微苦是希望被懂的信號，說出真相才能讓甘甜浮現！」',
      desc: '外表看起來像是一般甜美多汁的柑橘，但一口咬下卻帶著難以言喻的微苦與澀味。就像明明抱持著善意與努力，卻沒有被公平對待或理解，渴望別人能看見全貌的苦悶。',
      need: '「被理解、公平與認同」', needDesc: '我的好意被曲解了、我的努力被忽略了，我需要一個公平的機會，把真實的過程完整說清楚。',
      inner: '「我的善意或努力被誤解了，我非常渴望你能看見事情的全貌並懂我。」', innerNote: '★ 標註：含著眼淚吞下的微苦，其實是一顆想要被認真珍惜的心。',
      wisdom: '「微苦是希望被懂的信號，說出真相才能讓甘甜浮現」', wisdomDesc: '葡萄柚的苦味是果皮天然的精油。勇敢把事情的始末說出來，心中的苦澀就會化成清爽回甘。',
      brainTitle: '大腦小知識：公平感知', brainDesc: '大腦負責感知不公平與痛苦的區域，在遭遇誤會時會亮起強烈信號，這時平等的溝通是唯一的解藥！',
      spells: [
        { t: '請求還原事實全貌：', s: '「這件事的真實經過其實是這樣，希望你能撥出時間聽我說完。」', n: '適合場景：被老師或家長誤會打破東西、或者被同學冤枉時。' },
        { t: '澄清自己的真實初衷：', s: '「我真的不是故意那樣做的，請相信我最初的出發點是想幫忙。」', n: '適合場景：幫忙卻不小心幫倒忙，反而被責備時。' },
        { t: '溫和要求公平溝通機制：', s: '「我感覺自己受到了不公平的對待，希望能有平等的機會好好釐清。」', n: '適合場景：規則被隨意更改，或是雙方責任被偏頗認定時。' }
      ] },
    { id: 'peach', img: 'assets/fruits/peach.png', emotion: '得意', short: '得意 · 水蜜桃寶', icon: 'stars', role: '自信發光星', roleIcon: 'stars',
      name: '桃桃甜寶 · 水蜜桃守護精靈', slogan: '「自信綻放像水蜜桃香氣，坦蕩接受掌聲也是一種健康的力量！」',
      desc: '色澤粉嫩耀眼、香氣四溢，高調且毫無保留地散發著甜美的氣息。象徵著能力與成就被看見時，那種充滿自信、期待獲得眾人讚賞與掌聲的飽滿模樣。',
      need: '「肯定、讚賞與能力展現」', needDesc: '我付出了很多汗水才完成這項成果，我想大方地享受榮耀，並期待聽到大家的肯定與掌聲！',
      inner: '「我做到了！我希望我的能力與貢獻能被大家看見並給予掌聲。」', innerNote: '★ 標註：健康自信不是驕傲自滿，而是對自己實力與努力的全然認可。',
      wisdom: '「自信綻放像水蜜桃香氣，坦蕩接受掌聲也是一種健康的力量」', wisdomDesc: '香氣不必刻意隱藏，接受別人的讚美並大聲說謝謝，是自信花園裡最迷人的一抹芬芳。',
      brainTitle: '大腦小知識：勝任感', brainDesc: '心理學指出，體驗到勝任感能讓大腦建構強大心理韌性，在未來面對難題時更有勇氣！',
      spells: [
        { t: '大方肯定自我努力：', s: '「我在這項任務中克服了好多困難，我真的為自己的堅持感到驕傲！」', n: '適合場景：練了很久的樂器終於彈好、背下很難的課文時。' },
        { t: '坦然接受並邀請掌聲：', s: '「請為我的努力拍拍手鼓勵！謝謝你們一直為我加油！」', n: '適合場景：比賽得獎、發表結束接受眾人目光時。' },
        { t: '累積自我效能感：', s: '「這次成功的經驗讓我相信，下次遇到全新挑戰我也能發揮實力！」', n: '適合場景：完成一項大工程後，準備邁向下一個目標時。' }
      ] }
  ];

  // 簡單／中等難度的圖書館：每個情緒精靈只有三句短話（感覺、需要、可以怎麼做），每句約 10 個字、一個意思，
  // 用第一人稱、講具體的身體感覺和做法，不需要孩子自己從文字推論。困難難度仍然用上面 FRUITS 的完整長文。
  var FRUITS_SIMPLE = {
    durian:       { feeling: '生氣時，心裡像有一團火。', wish: '我需要大家尊重我。',     action: '先深呼吸，再慢慢說。' },
    coconut:      { feeling: '冷漠時，不想說話。',       wish: '我需要一個安靜的地方。', action: '我可以說：我想休息一下。' },
    strawberry:   { feeling: '害怕時，心跳變得好快。',   wish: '我需要有人陪著我。',     action: '我可以說：請你陪我。' },
    passionfruit: { feeling: '焦慮時，腦袋亂亂的。',     wish: '我需要知道要做什麼。',   action: '一件一件，慢慢做。' },
    watermelon:   { feeling: '快樂時，心裡暖暖的。',     wish: '我想跟大家分享。',       action: '我可以笑一笑，說謝謝。' },
    lemon:        { feeling: '難過時，心裡酸酸的。',     wish: '我需要有人安慰我。',     action: '我可以說：請你抱抱我。' },
    greenapple:   { feeling: '嫉妒時，覺得別人比較好。', wish: '我也想被看見。',         action: '我可以說：我也很棒！' },
    grapefruit:   { feeling: '委屈時，想哭又說不出來。', wish: '我需要有人聽我說。',     action: '我可以說：請你聽我說。' },
    peach:        { feeling: '得意時，覺得自己很棒。',   wish: '我想聽到大家的掌聲。',   action: '我可以說：謝謝你們！' }
  };

  var libCurrentId = null;

  function highlightFruitTab(id) {
    document.querySelectorAll('.lib-tab-btn').forEach(function (btn) {
      var active = btn.dataset.id === id;
      btn.classList.toggle('bg-primary', active);
      btn.classList.toggle('shadow-md', active);
      btn.classList.toggle('bg-surface-container-low', !active);
    });
  }

  // 依難度切換圖書館畫面：簡單／中等隱藏困難版的長文區塊，改顯示簡化版
  function applyLibraryMode() {
    var simple = isSimplified();
    document.getElementById('lib-hero-text').hidden = simple;
    document.getElementById('lib-pick-row').hidden = simple;
    document.getElementById('lib-detail-section').hidden = simple;
    document.getElementById('lib-simple').hidden = !simple;
    // 隱藏標題後，精靈按鈕上方不需要再留那麼大的空白
    var tabsWrap = document.getElementById('lib-fruit-tabs').parentElement;
    tabsWrap.classList.toggle('mt-space-xl', !simple);
    tabsWrap.classList.toggle('pt-space-lg', !simple);
  }

  function renderLibrarySimple(f, speakNow) {
    var t = FRUITS_SIMPLE[f.id];
    var spoken = f.emotion + '。' + t.feeling + t.wish + t.action;
    var rows = [['💭', t.feeling], ['🤲', t.wish], ['💬', t.action]].map(function (r) {
      return '<div class="flex items-center gap-space-md bg-surface-container-low rounded-xl px-space-md py-space-sm">' +
        '<span class="text-[40px] leading-none flex-shrink-0">' + r[0] + '</span>' +
        '<p class="text-[22px] text-on-surface text-left leading-snug">' + phoneticText(r[1]) + '</p></div>';
    }).join('');
    document.getElementById('lib-simple-body').innerHTML =
      '<div class="bg-surface-container-lowest rounded-xl p-space-lg lg:p-space-xl shadow-sm flex flex-col items-center gap-space-lg">' +
      '<img src="' + f.img + '" alt="' + escapeHtml(f.emotion) + '" class="w-56 h-56 object-contain drop-shadow-md" />' +
      '<h2 class="text-[34px] font-bold text-primary text-center leading-tight">' + phoneticText(f.emotion) + '</h2>' +
      '<div class="w-full max-w-xl flex flex-col gap-space-sm">' + rows + '</div>' +
      '<button type="button" class="simplified-speak-btn flex items-center gap-1.5 px-space-lg py-space-sm rounded-full bg-primary text-on-primary font-label-md text-label-md shadow-md active:scale-95" data-speak="' + escapeHtml(spoken) + '">' +
      '<span class="material-symbols-outlined text-[22px]">volume_up</span><span>' + phoneticText('播放語音') + '</span></button>' +
      '</div>';
    if (speakNow) speak(spoken); // 只在孩子點了精靈按鈕時念（iOS 需要使用者手勢）
  }

  function selectFruit(id, speakNow) {
    var f = FRUITS.filter(function (x) { return x.id === id; })[0];
    if (!f) return;
    libCurrentId = id;
    if (isSimplified()) { renderLibrarySimple(f, speakNow); highlightFruitTab(id); return; }
    document.getElementById('lib-current-tag').textContent = '目前探索：' + f.short;
    document.getElementById('lib-role-text').textContent = f.role;
    document.getElementById('lib-spirit-icon').outerHTML = '<img id="lib-spirit-icon" src="' + f.img + '" alt="' + f.name + '" class="w-full h-full object-contain drop-shadow-md" />';
    document.getElementById('lib-spirit-name').textContent = f.name;
    document.getElementById('lib-slogan').textContent = f.slogan;
    document.getElementById('lib-description').textContent = f.desc;
    document.getElementById('lib-brain-title').textContent = f.brainTitle;
    document.getElementById('lib-brain-desc').textContent = f.brainDesc;
    document.getElementById('lib-need-title').textContent = f.need;
    document.getElementById('lib-need-desc').textContent = f.needDesc;
    document.getElementById('lib-innervoice-title').textContent = f.inner;
    document.getElementById('lib-innervoice-note').textContent = f.innerNote;
    document.getElementById('lib-wisdom-title').textContent = f.wisdom;
    document.getElementById('lib-wisdom-desc').textContent = f.wisdomDesc;
    document.getElementById('lib-magic-title').textContent = '當我' + f.emotion + '時：表達需要的 3 句魔法咒語';
    document.getElementById('lib-magic-list').innerHTML = f.spells.map(function (s, i) {
      return '<div class="bg-surface-container-lowest p-space-md rounded-lg shadow-xs">' +
        '<div class="flex items-start gap-space-sm">' +
        '<span class="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-primary font-bold shrink-0">' + (i + 1) + '</span>' +
        '<div class="space-y-space-xxs">' +
        '<span class="font-label-sm text-label-sm text-on-surface-variant font-bold">' + s.t + '</span>' +
        '<p class="font-body-md text-body-md text-on-surface font-semibold">' + s.s + '</p>' +
        '<p class="font-body-sm text-body-sm text-on-surface-variant">' + s.n + '</p>' +
        '</div></div></div>';
    }).join('');

    highlightFruitTab(id);
  }

  function initLibrary() {
    libInitialized = true;
    var tabs = document.getElementById('lib-fruit-tabs');
    tabs.innerHTML = FRUITS.map(function (f, i) {
      return '<button type="button" data-id="' + f.id + '" aria-label="' + f.name + '（' + f.emotion + '）" class="lib-tab-btn flex items-center justify-center p-space-sm rounded-xl transition-all duration-200 ' +
        (i === 0 ? 'bg-primary shadow-md' : 'bg-surface-container-low') + '">' +
        '<img src="' + f.img + '" alt="' + f.emotion + '" class="w-14 h-14 object-contain drop-shadow-sm" />' +
        '</button>';
    }).join('');
    tabs.querySelectorAll('.lib-tab-btn').forEach(function (btn) {
      btn.addEventListener('click', function () { selectFruit(btn.dataset.id, true); });
    });
    selectFruit(FRUITS[0].id, false);
  }

  // ============ 叢林冒險（滿版沉浸式，文字僅作輔助，降低認知負荷） ============
  // 三大單元（處己／處人／處環境）只在程式與老師端統計裡當作內部分類，學生畫面不再出現單元名稱與入口；單元決定題目的提問方式與背景色
  var jungleInitialized = false;
  var jungleScreen = 'menu'; // 'menu'(選關卡) | 'play'(看故事／答題)
  var jungleActiveIdx = null; // 目前正在玩的關卡在 SCENARIOS 裡的索引，在 'play' 時有值
  var jungleAnswered = false;

  var UNITS = {
    self: { name: '處己', icon: '🧠', tint: 'bg-primary/30' },
    social: { name: '處人', icon: '🤝', tint: 'bg-secondary/30' },
    env: { name: '處環境', icon: '🌿', tint: 'bg-tertiary/30' }
  };

  // 15 關的社會性故事。依 Social Stories 10.4 準則（Gray et al., 2023）撰寫：
  // 標題（name）＋開頭、中間、結尾；每篇只有一句指導句，其餘是描述句。
  // 文字與 thesis-notes 的改寫稿一致，要改句子時兩邊一起改，改完重跑 node tools/zhuyin/build.mjs。
  var SCENARIOS = [
    // 第 1 關
    { unit: 'self', emoji: '📄', name: '考卷分數比我想的低',
      cards: [
        { emoji: '🏫', caption: '有時候，老師會在教室發考卷。我很想考 100 分。' },
        { emoji: '📄', caption: '拿到考卷，我發現是 58 分。分數和我想要的不一樣，我可能會覺得難過。' },
        { emoji: '🙋', caption: '我可以問老師：「這一題可以怎麼寫？」老師可能會陪我看寫錯的題目。' },
        { emoji: '🌱', caption: '考試分數有時高、有時低，看懂寫錯的題目能幫助我學習。' }
      ],
      practice: { type: 'say', caption: '我可以問老師：「這一題可以怎麼寫？」',
        feedback: '你練習了問老師問題，做得很好！' },
      emotion: '難過',
      options: [
        { label: '我很想考 100 分，結果是 58 分', correct: true },
        { label: '考卷的分數比我想的高', correct: false }
      ],
      belief: { cue: '我以為', caption: '我考 100 分', sub: '其實，是 58 分。', prompt: '我這樣想，會覺得怎麼樣？', emotion: '開心',
        feedback: '我以為考 100 分，所以覺得開心。' } },
    // 第 2 關
    { unit: 'self', emoji: '📓', name: '忘記帶作業的時候',
      cards: [
        { emoji: '📚', caption: '有些小朋友有時候會忘記帶作業。上課前，同學在教室幫忙收作業。' },
        { emoji: '🎒', caption: '我打開書包找作業。有時候，我會發現作業沒有帶。' },
        { emoji: '🙋', caption: '我不知道接下來怎麼辦，可能會覺得害怕。我可以告訴老師：「我忘記帶作業了。」' },
        { emoji: '🗓️', caption: '老師可能會告訴我什麼時候補交。' },
        { emoji: '🤝', caption: '忘記帶作業是可能發生的事，老師知道以後，可能會幫我想辦法。' }
      ],
      practice: { type: 'say', caption: '我可以告訴老師：「我忘記帶作業了。」',
        feedback: '你練習了把事情告訴老師，做得很好！' },
      emotion: '害怕',
      options: [
        { label: '作業沒有帶，我不知道怎麼辦', correct: true },
        { label: '同學在幫忙收作業，我很想收', correct: false }
      ] },
    // 第 3 關
    { unit: 'self', emoji: '📝', name: '上台報告忘了下一句',
      cards: [
        { emoji: '🎤', caption: '上課時，我有時候要上台報告。台下的同學和老師會聽我說話。' },
        { emoji: '👀', caption: '我可能會突然忘記下一句。大家看著我，我可能覺得害怕，臉也熱熱的。' },
        { emoji: '🌬️', caption: '我可以深呼吸一次，再看我的提示卡。提示卡上的字可能幫助我想起來。' },
        { emoji: '🤝', caption: '別人上台時也可能忘詞，忘詞是可能發生的事。' }
      ],
      practice: { type: 'do', caption: '我可以深呼吸一次，再看我的提示卡。',
        feedback: '你練習了深呼吸、看提示卡，做得很好！' },
      emotion: '害怕',
      options: [
        { label: '忘記下一句，大家看著我', correct: true },
        { label: '同學沒有在聽我說話', correct: false }
      ] },
    // 第 4 關
    { unit: 'self', emoji: '🎒', name: '被同學誤會的時候',
      cards: [
        { emoji: '🎒', caption: '有時候，同學的東西會不見。同學找不到東西，可能會著急。' },
        { emoji: '❓', caption: '同學可能以為是我拿的，可是我沒有拿。被誤會時，我可能會覺得難過。' },
        { emoji: '✋', caption: '我可以告訴老師：「不是我拿的，請幫幫我。」老師可能會問大家發生了什麼事。' },
        { emoji: '🤝', caption: '別人有時候會弄錯，老師知道以後，可能會幫忙弄清楚。' }
      ],
      practice: { type: 'say', caption: '我可以告訴老師：「不是我拿的，請幫幫我。」',
        feedback: '你練習了請老師幫忙，做得很好！' },
      emotion: '難過',
      options: [
        { label: '我沒有拿，同學卻以為是我', correct: true },
        { label: '同學把東西送給我', correct: false }
      ],
      belief: { cue: '同學以為', caption: '是我拿的', sub: '其實，我沒有拿。', prompt: '同學這樣想，會覺得怎麼樣？', emotion: '生氣',
        feedback: '同學以為是我拿的，所以覺得生氣。' } },
    // 第 5 關
    { unit: 'self', emoji: '🧍', name: '排隊盛午餐',
      cards: [
        { emoji: '🧍', caption: '中午的時候，大家會在學校排隊盛午餐。排隊讓大家知道誰先、誰後。' },
        { emoji: '⏳', caption: '前面的人很多時，我要等比較久。我的肚子可能很餓，心裡有一點生氣。' },
        { emoji: '🖐️', caption: '等待的時候，我可以在心裡慢慢數到十。前面的人盛好以後，隊伍可能會往前走。' },
        { emoji: '🍱', caption: '盛午餐有時要等比較久，排隊讓大家照順序盛。' }
      ],
      practice: { type: 'do', caption: '等待的時候，我可以在心裡慢慢數到十。',
        feedback: '你練習了慢慢數到十，做得很好！' },
      emotion: '生氣',
      options: [
        { label: '肚子很餓，還要等很久', correct: true },
        { label: '午餐已經拿到了', correct: false }
      ] },
    // 第 6 關
    { unit: 'social', emoji: '🛝', name: '我也想玩鞦韆',
      cards: [
        { emoji: '🛝', caption: '下課時，很多同學喜歡到操場玩鞦韆。有時候，鞦韆上已經有同學在玩。' },
        { emoji: '😠', caption: '同學皺著眉頭、抓緊鞦韆，可能還不想換人。我很想玩卻要等，可能會覺得生氣。' },
        { emoji: '🙋', caption: '我可以問同學：「我們輪流玩好嗎？」同學可能說好，也可能請我再等一下。' },
        { emoji: '🤝', caption: '鞦韆是大家一起用的，輪流讓不同的人有機會玩。' }
      ],
      practice: { type: 'say', caption: '我可以問同學：「我們輪流玩好嗎？」',
        feedback: '你練習了問同學要不要輪流玩，做得很好！' },
      emotion: '生氣',
      options: [
        { label: '我很想玩，可是要一直等', correct: true },
        { label: '操場上沒有鞦韆', correct: false }
      ] },
    // 第 7 關
    { unit: 'social', emoji: '📋', name: '分組報告的時候',
      cards: [
        { emoji: '📋', caption: '上課時，我和同學有時候要分組報告。小組裡的人可能負責不同的工作。' },
        { emoji: '😞', caption: '有一位同學低著頭、沒有說話，工作還沒開始做。這位同學可能不知道怎麼做，也可能不好意思問。' },
        { emoji: '🤔', caption: '工作還沒做完，我可能會覺得生氣。我可以問同學：「你需要幫忙嗎？」' },
        { emoji: '💬', caption: '同學可能會告訴我哪裡不懂。' },
        { emoji: '🤝', caption: '做事情有困難時，說出來能讓小組知道怎麼分工。' }
      ],
      practice: { type: 'say', caption: '我可以問同學：「你需要幫忙嗎？」',
        feedback: '你練習了關心同學，做得很好！' },
      emotion: '生氣',
      options: [
        { label: '小組的工作還沒做完', correct: true },
        { label: '報告已經全部做好了', correct: false }
      ],
      belief: { cue: '我以為', caption: '同學在偷懶', sub: '其實，同學不知道怎麼做。', prompt: '我這樣想，會覺得怎麼樣？', emotion: '生氣',
        feedback: '我以為同學在偷懶，所以覺得生氣。' } },
    // 第 8 關
    { unit: 'social', emoji: '🚗', name: '我想玩玩具車',
      cards: [
        { emoji: '🧸', caption: '下課時，同學有時候會在教室玩玩具。我看到同學正在玩我很想玩的玩具車。' },
        { emoji: '🚗', caption: '同學正玩得開心，可能還不想借別人。我現在玩不到，可能會覺得難過。' },
        { emoji: '🙋', caption: '我可以輕輕地問：「你玩完可以借我嗎？」同學可能答應，也可能還想再玩一會兒。' },
        { emoji: '🤝', caption: '我開口問過，同學才會知道我也想玩。' }
      ],
      practice: { type: 'say', caption: '我可以輕輕地問：「你玩完可以借我嗎？」',
        feedback: '你練習了開口問同學借玩具，做得很好！' },
      emotion: '難過',
      options: [
        { label: '我很想玩，現在卻玩不到', correct: true },
        { label: '玩具車壞掉了', correct: false }
      ] },
    // 第 9 關
    { unit: 'social', emoji: '👟', name: '同學笑我的鞋子',
      cards: [
        { emoji: '👟', caption: '在學校，同學有時候會注意到我穿的鞋子。有一位同學看著我的鞋子笑，說它很奇怪。' },
        { emoji: '😆', caption: '每個人覺得好看的鞋子可能不一樣。同學可能不知道，這樣說會讓我難過。' },
        { emoji: '💬', caption: '我可以告訴同學：「你這樣說，我覺得不舒服。」同學可能會停下來，也可能聽不明白。' },
        { emoji: '🧑‍🏫', caption: '老師知道以後，可能會幫忙。' },
        { emoji: '💛', caption: '我說出感覺，別人比較能知道我心裡在想什麼。' }
      ],
      practice: { type: 'say', caption: '我可以告訴同學：「你這樣說，我覺得不舒服。」',
        feedback: '你練習了說出自己的感覺，做得很好！' },
      emotion: '難過',
      options: [
        { label: '同學笑我的鞋子', correct: true },
        { label: '同學稱讚我的鞋子', correct: false }
      ] },
    // 第 10 關
    { unit: 'social', emoji: '🏃', name: '我想一起玩鬼抓人',
      cards: [
        { emoji: '🏃', caption: '下課時，同學有時候會在操場玩鬼抓人。我看到同學跑來跑去，也很想一起玩。' },
        { emoji: '👀', caption: '同學忙著玩，可能沒有注意到我。我站在旁邊，可能會覺得難過。' },
        { emoji: '🙋', caption: '我可以走過去問：「我可以一起玩嗎？」同學可能說好，我加入後可能很開心。' },
        { emoji: '🎲', caption: '同學也可能請我等下一回合。' },
        { emoji: '🤝', caption: '我說出來，同學才會知道我想一起玩。' }
      ],
      practice: { type: 'say', caption: '我可以走過去問：「我可以一起玩嗎？」',
        feedback: '你練習了開口說想一起玩，做得很好！' },
      prompt: '故事裡的我站在旁邊時，覺得怎麼樣？',
      emotion: '難過',
      options: [
        { label: '我很想玩，同學沒注意到我', correct: true },
        { label: '我不喜歡玩遊戲', correct: false }
      ],
      belief: { cue: '我以為', caption: '同學不想跟我玩', sub: '其實，他們沒看到我。', prompt: '我這樣想，會覺得怎麼樣？', emotion: '難過',
        feedback: '我以為同學不想跟我玩，所以覺得難過。' } },
    // 第 11 關
    { unit: 'env', emoji: '🎪', name: '熱鬧的園遊會',
      cards: [
        { emoji: '🎪', caption: '學校有時候會舉辦園遊會。園遊會有攤位、音樂和很多人。' },
        { emoji: '🎵', caption: '有些人覺得熱鬧很好玩。聲音很大、人很多時，我可能會頭暈，覺得害怕。' },
        { emoji: '🙋', caption: '我可以告訴老師：「我想到安靜的地方休息。」老師可能會陪我到人比較少的地方。' },
        { emoji: '🌿', caption: '熱鬧的地方有時讓人不舒服，休息是照顧自己的方法。' }
      ],
      practice: { type: 'say', caption: '我可以告訴老師：「我想到安靜的地方休息。」',
        feedback: '你練習了告訴老師想休息，做得很好！' },
      emotion: '害怕',
      options: [
        { label: '聲音很大、人很多，我頭暈', correct: true },
        { label: '園遊會取消了', correct: false }
      ] },
    // 第 12 關
    { unit: 'env', emoji: '🌧️', name: '下雨了，行程改變',
      cards: [
        { emoji: '🚌', caption: '學校有時候會安排校外教學。這次要去動物園，我很期待。' },
        { emoji: '🌧️', caption: '那一天可能突然下大雨。為了大家的安全，老師可能會改變行程。' },
        { emoji: '😢', caption: '不能照原來的計畫玩，我可能會覺得難過。我可以問老師：「接下來要做什麼？」' },
        { emoji: '🙋', caption: '老師可能會告訴大家新的安排，例如改去博物館。' },
        { emoji: '🌦️', caption: '天氣會改變，行程有時候也會跟著改變。' }
      ],
      practice: { type: 'say', caption: '我可以問老師：「接下來要做什麼？」',
        feedback: '你練習了問老師接下來的事，做得很好！' },
      emotion: '難過',
      options: [
        { label: '很期待的活動改變了', correct: true },
        { label: '天氣很好，可以出去玩', correct: false }
      ] },
    // 第 13 關
    { unit: 'env', emoji: '🔔', name: '防災演習',
      cards: [
        { emoji: '🔔', caption: '學校有時候會舉行防災演習。演習是在練習災害來的時候，怎麼保護自己。' },
        { emoji: '🔊', caption: '警報聲很大，我可能覺得耳朵不舒服，心裡害怕。' },
        { emoji: '🛡️', caption: '聽到「地震」的口令，我可以趴下、掩護、穩住。' },
        { emoji: '👆', caption: '搖晃停了，老師可能會告訴大家往哪裡走。' },
        { emoji: '🚶', caption: '大家排隊，用走的，慢慢到操場。' },
        { emoji: '😌', caption: '演習結束後，警報聲會停下來，我可能會慢慢覺得放鬆。' },
        { emoji: '🤝', caption: '防災演習是在練習保護大家的安全。' }
      ],
      practice: { type: 'do', caption: '聽到「地震」的口令，我可以趴下、掩護、穩住。',
        feedback: '你練習了趴下、掩護、穩住，做得很好！' },
      emotion: '害怕',
      options: [
        { label: '警報聲突然很大聲', correct: true },
        { label: '下課鐘聲很小聲', correct: false }
      ] },
    // 第 14 關
    { unit: 'env', emoji: '🪑', name: '換座位',
      cards: [
        { emoji: '🪑', caption: '教室的座位有時候會重新安排。老師告訴大家，明天要換座位。' },
        { emoji: '📣', caption: '我還不知道會坐在哪裡，可能覺得害怕。換座位後，旁邊的同學可能不一樣。' },
        { emoji: '🙋', caption: '我可以問老師：「我的新座位在哪裡？」老師可能現在告訴我，也可能請我等到明天。' },
        { emoji: '👫', caption: '換座位也可能讓我認識新同學。' },
        { emoji: '🏫', caption: '座位有時會改變，我們還是在同一個班級。' }
      ],
      practice: { type: 'say', caption: '我可以問老師：「我的新座位在哪裡？」',
        feedback: '你練習了問老師新座位在哪裡，做得很好！' },
      emotion: '害怕',
      options: [
        { label: '我不知道會坐在哪裡', correct: true },
        { label: '座位完全沒有改變', correct: false }
      ] },
    // 第 15 關
    { unit: 'env', emoji: '🐝', name: '蜜蜂飛進教室',
      cards: [
        { emoji: '🐝', caption: '蜜蜂有時候會從窗戶飛進教室。突然看到蜜蜂，我可能嚇一跳，覺得害怕。' },
        { emoji: '😨', caption: '蜜蜂受到驚嚇時，可能會螫人。我可以安靜坐好，舉手告訴老師：「有蜜蜂。」' },
        { emoji: '✋', caption: '老師知道以後，可能會打開窗戶。蜜蜂可能自己飛出去。' },
        { emoji: '🛡️', caption: '教室裡有蜜蜂時，老師會照顧大家的安全。' }
      ],
      practice: { type: 'do', caption: '我可以安靜坐好，舉手告訴老師：「有蜜蜂。」',
        feedback: '你練習了安靜坐好、舉手告訴老師，做得很好！' },
      emotion: '害怕',
      options: [
        { label: '蜜蜂突然飛進教室', correct: true },
        { label: '教室裡開了電風扇', correct: false }
      ],
      belief: { cue: '我以為', caption: '蜜蜂還在教室裡', sub: '其實，蜜蜂飛走了。', prompt: '我這樣想，會覺得怎麼樣？', emotion: '害怕',
        feedback: '我以為蜜蜂還在教室裡，所以覺得害怕。' } }
  ];

  var UNIT_KEYS = ['self', 'social', 'env'];

  // 取得某個單元底下所有關卡在 SCENARIOS 裡的索引（依原本陣列順序＝難度順序）
  function unitIndices(unitKey) {
    var arr = [];
    SCENARIOS.forEach(function (sc, i) { if (sc.unit === unitKey) arr.push(i); });
    return arr;
  }

  // 讀取／初始化某一關的學習紀錄（每位學生各自存一份，隨 state 一起存進 localStorage）
  function jungleProg(idx) {
    if (!state.jungleProgress) state.jungleProgress = {};
    if (!state.jungleProgress[idx]) state.jungleProgress[idx] = { completed: false, attempts: 0, wrong: 0 };
    return state.jungleProgress[idx];
  }

  // 15 關排成一條路，依序解鎖：前一關通過才能玩下一關，第一關永遠開放（SCENARIOS 的順序就是關卡順序）
  function isScenarioUnlocked(idx) {
    return idx === 0 || jungleProg(idx - 1).completed;
  }

  // 每一關的 AI 故事影片（第一人稱社會性故事）。檔案放進 assets/jungle-videos/，再在這裡填上「關卡編號: 檔名」即可，例如：
  //   1: 'assets/jungle-videos/level-01.mp4',
  // 沒填（或影片載入失敗）的關卡，直接從故事卡開始。
  // 影片本身沒有旁白時，改寫成 { src, cues }，播放時由網站即時朗讀；at＝那一句在影片裡開始的秒數。
  var JUNGLE_VIDEOS = {
    1: { src: 'assets/jungle-videos/level-01.mp4', cues: [
      { at: 0,     text: '考卷分數比我想的低' },
      { at: 2.5,   text: '有時候，老師會在教室發考卷。' },
      { at: 7.5,   text: '我很想考 100 分。' },
      { at: 12.0,  text: '拿到考卷，我發現是 58 分。' },
      { at: 17.5,  text: '分數和我想要的不一樣，我可能會覺得難過。' },
      { at: 23.5,  text: '我可以問老師：「這一題可以怎麼寫？」' },
      { at: 29.0,  text: '換你說' },
      { at: 34.5,  text: '再說一次' },
      { at: 40.0,  text: '老師可能會陪我看寫錯的題目。' },
      { at: 45.5,  text: '考試分數有時高、有時低，看懂寫錯的題目能幫助我學習。' }
    ] },
    2: { src: 'assets/jungle-videos/level-02.mp4', cues: [
      { at: 0,     text: '忘記帶作業的時候' },
      { at: 2.5,   text: '有些小朋友有時候會忘記帶作業。上課前，同學在教室幫忙收作業。' },
      { at: 10.62, text: '我打開書包找作業。有時候，我會發現作業沒有帶。' },
      { at: 16.67, text: '我不知道接下來怎麼辦，可能會覺得害怕。' },
      { at: 23.17, text: '我可以告訴老師：「我忘記帶作業了。」' },
      { at: 27.38, text: '換你說' },
      { at: 32.88, text: '再說一次' },
      { at: 38.38, text: '老師可能會告訴我什麼時候補交。' },
      { at: 43.38, text: '忘記帶作業是可能發生的事，老師知道以後，可能會幫我想辦法。' }
    ] },
    3: { src: 'assets/jungle-videos/level-03.mp4', cues: [
      { at: 0,     text: '上台報告忘了下一句' },
      { at: 2.5,   text: '上課時，我有時候要上台報告。' },
      { at: 7.5,   text: '台下的同學和老師會聽我說話。' },
      { at: 12.5,  text: '我可能會突然忘記下一句。' },
      { at: 19.0,  text: '大家看著我，我可能覺得害怕，臉也熱熱的。' },
      { at: 25.5,  text: '我可以深呼吸一次，再看我的提示卡。' },
      { at: 31.0,  text: '換你做' },
      { at: 37.5,  text: '再做一次' },
      { at: 45.0,  text: '提示卡上的字可能幫助我想起來。' },
      { at: 51.0,  text: '別人上台時也可能忘詞，忘詞是可能發生的事。' }
    ] },
    4: { src: 'assets/jungle-videos/level-04.mp4', cues: [
      { at: 0,     text: '被同學誤會的時候' },
      { at: 2.5,   text: '有時候，同學的東西會不見。' },
      { at: 7.5,   text: '同學找不到東西，可能會著急。' },
      { at: 12.5,  text: '同學可能以為是我拿的，可是我沒有拿。' },
      { at: 18.0,  text: '被誤會時，我可能會覺得難過。' },
      { at: 23.5,  text: '我可以告訴老師：「不是我拿的，請幫幫我。」' },
      { at: 29.0,  text: '換你說' },
      { at: 34.5,  text: '再說一次' },
      { at: 40.0,  text: '老師可能會問大家發生了什麼事。' },
      { at: 45.5,  text: '別人有時候會弄錯，老師知道以後，可能會幫忙弄清楚。' }
    ] },
    5: { src: 'assets/jungle-videos/level-05.mp4', cues: [
      { at: 0,     text: '排隊盛午餐' },
      { at: 2.33,  text: '中午的時候，大家會在學校排隊盛午餐。' },
      { at: 7.08,  text: '排隊讓大家知道誰先、誰後。' },
      { at: 10.96, text: '前面的人很多時，我要等比較久。' },
      { at: 15.0,  text: '我的肚子可能很餓，心裡有一點生氣。' },
      { at: 19.42, text: '等待的時候，我可以在心裡慢慢數到十。' },
      { at: 31.63, text: '前面的人盛好以後，隊伍可能會往前走。' },
      { at: 36.21, text: '盛午餐有時要等比較久，排隊讓大家照順序盛。' }
    ] },
    6: { src: 'assets/jungle-videos/level-06.mp4', cues: [
      { at: 0,     text: '我也想玩鞦韆' },
      { at: 2.5,   text: '下課時，很多同學喜歡到操場玩鞦韆。' },
      { at: 7.5,   text: '有時候，鞦韆上已經有同學在玩。' },
      { at: 12.0,  text: '同學皺著眉頭、抓緊鞦韆，可能還不想換人。' },
      { at: 18.08, text: '我很想玩卻要等，可能會覺得生氣。' },
      { at: 22.38, text: '我可以問同學：「我們輪流玩好嗎？」' },
      { at: 26.38, text: '換你說' },
      { at: 31.88, text: '再說一次' },
      { at: 36.88, text: '同學可能說好，' },
      { at: 39.08, text: '也可能請我再等一下。' },
      { at: 42.0,  text: '鞦韆是大家一起用的，輪流讓不同的人有機會玩。' }
    ] },
    7: { src: 'assets/jungle-videos/level-07.mp4', cues: [
      { at: 0,     text: '分組報告的時候' },
      { at: 2.5,   text: '上課時，我和同學有時候要分組報告。' },
      { at: 7.5,   text: '小組裡的人可能負責不同的工作。' },
      { at: 11.5,  text: '有一位同學低著頭、沒有說話，工作還沒開始做。' },
      { at: 17.5,  text: '這位同學可能不知道怎麼做，也可能不好意思問。' },
      { at: 23.0,  text: '工作還沒做完，我可能會覺得生氣。' },
      { at: 27.21, text: '我可以問同學：「你需要幫忙嗎？」' },
      { at: 31.0,  text: '換你說' },
      { at: 36.5,  text: '再說一次' },
      { at: 42.0,  text: '同學可能會告訴我哪裡不懂。' },
      { at: 46.0,  text: '做事情有困難時，說出來能讓小組知道怎麼分工。' }
    ] },
    8: { src: 'assets/jungle-videos/level-08.mp4', cues: [
      { at: 0,     text: '我想玩玩具車' },
      { at: 2.5,   text: '下課時，同學有時候會在教室玩玩具。' },
      { at: 7.5,   text: '我看到同學正在玩我很想玩的玩具車。' },
      { at: 12.0,  text: '同學正玩得開心，可能還不想借別人。' },
      { at: 17.0,  text: '我現在玩不到，可能會覺得難過。' },
      { at: 21.5,  text: '我可以輕輕地問：「你玩完可以借我嗎？」' },
      { at: 25.71, text: '換你說' },
      { at: 31.21, text: '再說一次' },
      { at: 36.71, text: '同學可能答應，' },
      { at: 39.71, text: '也可能還想再玩一會兒。' },
      { at: 43.21, text: '我開口問過，同學才會知道我也想玩。' }
    ] },
    9: { src: 'assets/jungle-videos/level-09.mp4', cues: [
      { at: 0,     text: '同學笑我的鞋子' },
      { at: 2.5,   text: '在學校，同學有時候會注意到我穿的鞋子。' },
      { at: 7.75,  text: '有一位同學看著我的鞋子笑，說它很奇怪。' },
      { at: 13.08, text: '每個人覺得好看的鞋子可能不一樣。' },
      { at: 17.58, text: '同學可能不知道，這樣說會讓我難過。' },
      { at: 23.08, text: '我可以告訴同學：「你這樣說，我覺得不舒服。」' },
      { at: 28.67, text: '換你說' },
      { at: 34.17, text: '再說一次' },
      { at: 39.67, text: '同學可能會停下來，' },
      { at: 43.67, text: '也可能聽不明白。' },
      { at: 47.17, text: '老師知道以後，可能會幫忙。' },
      { at: 52.17, text: '我說出感覺，別人比較能知道我心裡在想什麼。' }
    ] },
    10: { src: 'assets/jungle-videos/level-10.mp4', cues: [
      { at: 0,     text: '我想一起玩鬼抓人' },
      { at: 2.5,   text: '下課時，同學有時候會在操場玩鬼抓人。' },
      { at: 8.08,  text: '我看到同學跑來跑去，也很想一起玩。' },
      { at: 13.12, text: '同學忙著玩，可能沒有注意到我。' },
      { at: 18.12, text: '我站在旁邊，可能會覺得難過。' },
      { at: 23.62, text: '我可以走過去問：「我可以一起玩嗎？」' },
      { at: 28.62, text: '換你說' },
      { at: 34.12, text: '再說一次' },
      { at: 39.62, text: '同學可能說好，我加入後可能很開心。' },
      { at: 45.12, text: '同學也可能請我等下一回合。' },
      { at: 51.62, text: '我說出來，同學才會知道我想一起玩。' }
    ] },
    11: { src: 'assets/jungle-videos/level-11.mp4', ambient: true, cues: [
      { at: 0.0, text: '熱鬧的園遊會' },
      { at: 2.5, text: '學校有時候會舉辦園遊會。' },
      { at: 6.71, text: '園遊會有攤位、音樂和很多人。' },
      { at: 11.21, text: '有些人覺得熱鬧很好玩。' },
      { at: 15.42, text: '聲音很大、人很多時，我可能會頭暈，覺得害怕。' },
      { at: 23.12, text: '我可以告訴老師：「我想到安靜的地方休息。」' },
      { at: 29.92, text: '換你說' },
      { at: 35.42, text: '再說一次' },
      { at: 41.92, text: '老師可能會陪我到人比較少的地方。' },
      { at: 48.42, text: '熱鬧的地方有時讓人不舒服，休息是照顧自己的方法。' }
    ] },
    12: { src: 'assets/jungle-videos/level-12.mp4', ambient: true, cues: [
      { at: 0.0, text: '下雨了，行程改變' },
      { at: 2.5, text: '學校有時候會安排校外教學。這次要去動物園，我很期待。' },
      { at: 9.83, text: '那一天可能突然下大雨。' },
      { at: 14.04, text: '為了大家的安全，老師可能會改變行程。' },
      { at: 19.54, text: '不能照原來的計畫玩，我可能會覺得難過。' },
      { at: 25.47, text: '我可以問老師：「接下來要做什麼？」' },
      { at: 29.58, text: '換你說' },
      { at: 35.08, text: '再說一次' },
      { at: 41.58, text: '老師可能會告訴大家新的安排，例如改去博物館。' },
      { at: 47.58, text: '天氣會改變，行程有時候也會跟著改變。' }
    ] },
    13: { src: 'assets/jungle-videos/level-13.mp4', ambient: true, cues: [
      { at: 0.0, text: '防災演習' },
      { at: 2.5, text: '學校有時候會舉行防災演習。演習是在練習災害來的時候，怎麼保護自己。' },
      { at: 11.21, text: '警報聲很大，我可能覺得耳朵不舒服，心裡害怕。' },
      { at: 18.18, text: '聽到「地震」的口令，我可以趴下、掩護、穩住。' },
      { at: 23.79, text: '換你做' },
      { at: 29.29, text: '再做一次' },
      { at: 35.79, text: '搖晃停了，老師可能會告訴大家往哪裡走。' },
      { at: 41.42, text: '大家排隊，用走的，慢慢到操場。' },
      { at: 45.96, text: '演習結束後，警報聲會停下來，我可能會慢慢覺得放鬆。' },
      { at: 53.13, text: '防災演習是在練習保護大家的安全。' } ] },
    14: { src: 'assets/jungle-videos/level-14.mp4', cues: [
      { at: 0.0, text: '換座位' },
      { at: 2.5, text: '教室的座位有時候會重新安排。' },
      { at: 7.0, text: '老師告訴大家，明天要換座位。' },
      { at: 11.5, text: '我還不知道會坐在哪裡，可能覺得害怕。' },
      { at: 16.38, text: '換座位後，旁邊的同學可能不一樣。' },
      { at: 21.8, text: '我可以問老師：「我的新座位在哪裡？」' },
      { at: 26.12, text: '換你說' },
      { at: 31.62, text: '再說一次' },
      { at: 38.12, text: '老師可能現在告訴我，' },
      { at: 41.62, text: '也可能請我等到明天。' },
      { at: 45.12, text: '換座位也可能讓我認識新同學。' },
      { at: 49.62, text: '座位有時會改變，我們還是在同一個班級。' }
    ] },
    15: { src: 'assets/jungle-videos/level-15.mp4', cues: [
      { at: 0.0, text: '蜜蜂飛進教室' },
      { at: 2.5, text: '蜜蜂有時候會從窗戶飛進教室。' },
      { at: 7.0, text: '突然看到蜜蜂，我可能嚇一跳，覺得害怕。' },
      { at: 12.42, text: '蜜蜂受到驚嚇時，可能會螫人。' },
      { at: 17.72, text: '我可以安靜坐好，舉手告訴老師：「有蜜蜂。」' },
      { at: 23.25, text: '換你做' },
      { at: 28.75, text: '再做一次' },
      { at: 35.25, text: '老師知道以後，可能會打開窗戶。' },
      { at: 39.58, text: '蜜蜂可能自己飛出去。' },
      { at: 43.08, text: '教室裡有蜜蜂時，老師會照顧大家的安全。' }
    ] }
  };

  // 左上角固定顯示「第幾關」（15 關的總編號，不再顯示處己／處人／處環境這些分類名稱）
  function levelText(num) {
    if (!isSimplified()) return '第 ' + num + ' 關';
    var numerals = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
    var zh = num <= 10 ? numerals[num - 1] : '十' + numerals[num - 11]; // 11～19：十一、十二⋯
    return phoneticText('第' + zh + '關');
  }

  function renderJungleLevelBadge(idx) {
    var badge = document.getElementById('jungle-level-badge');
    if (typeof idx !== 'number') { badge.innerHTML = ''; return; }
    if (isSimplified()) {
      badge.innerHTML = '<div class="inline-flex items-center gap-2 px-space-md py-1 rounded-full bg-white/25 backdrop-blur-sm text-white text-[22px] leading-tight">' + levelText(idx + 1) + '</div>';
      return;
    }
    badge.innerHTML = '<div class="inline-flex items-center gap-1.5 px-space-sm py-1 rounded-full bg-white/25 backdrop-blur-sm text-white font-label-sm text-label-sm">' + levelText(idx + 1) + '</div>';
  }

  // 進度小圓點：只在實際玩關卡時顯示，15 關一條路，已完成的亮起來
  function renderJungleDots() {
    var dots = document.getElementById('jungle-progress-dots');
    if (jungleScreen === 'menu' || jungleActiveIdx === null) { dots.innerHTML = ''; return; }
    dots.innerHTML = SCENARIOS.map(function (_, gi) {
      var st = jungleProg(gi).completed ? 'done' : (gi === jungleActiveIdx ? 'current' : 'todo');
      var cls = st === 'done' ? 'bg-white w-2 h-2' : st === 'current' ? 'bg-white w-5 h-2' : 'bg-white/40 w-2 h-2';
      return '<span class="rounded-full transition-all ' + cls + '"></span>';
    }).join('');
  }

  function setJungleTint(cls) {
    var tint = document.getElementById('jungle-tint');
    tint.className = 'absolute inset-0 ' + (cls || '');
  }

  // 關卡列表：沒有單元入口，直接是 15 關一條路。鎖住尚未解鎖的關卡，已完成的可以重玩
  function renderJungleMenu() {
    clearJungleHintTimer();
    jungleScreen = 'menu';
    jungleActiveIdx = null;
    setJungleTint('bg-black/20');
    renderJungleLevelBadge();
    renderJungleDots();
    var totalDone = SCENARIOS.filter(function (_, gi) { return jungleProg(gi).completed; }).length;
    var allDone = totalDone === SCENARIOS.length;
    document.getElementById('jungle-content').innerHTML =
      '<h1 class="font-headline-lg text-headline-lg text-white drop-shadow-lg">' + phoneticText('叢林冒險') + '</h1>' +
      '<p class="font-body-md text-body-md text-white/90 drop-shadow">' + phoneticText('選一關開始！') + '</p>' +
      (allDone ? '<div class="inline-flex items-center gap-1.5 px-space-md py-1.5 rounded-full bg-white/90 text-primary font-label-md text-label-md shadow-md">🏆 ' + phoneticText('全部關卡都完成囉！') + '</div>' : '') +
      '<div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-space-lg gap-y-space-lg w-full max-w-5xl mt-space-md px-space-sm">' +
      SCENARIOS.map(function (_, gi) {
        var prog = jungleProg(gi);
        var unlocked = isScenarioUnlocked(gi);
        var stateCls = prog.completed ? 'bg-white text-on-surface' : unlocked ? 'bg-white/90 text-on-surface hover:bg-white active:scale-95' : 'bg-white/30 text-white/70 cursor-not-allowed';
        return '<button type="button" data-idx="' + gi + '" ' + (unlocked ? '' : 'disabled') + ' class="jungle-level-btn flex flex-col items-center justify-center gap-1 px-space-md py-space-md min-h-[104px] rounded-2xl shadow-lg transition-all ' + stateCls + '">' +
          '<span class="text-[24px] leading-none">' + (prog.completed ? '✅' : unlocked ? '▶️' : '🔒') + '</span>' +
          '<span class="font-label-md text-label-md font-bold sm:whitespace-nowrap">' + levelText(gi + 1) + '</span>' +
          (prog.completed ? '<span class="text-[12px]">' + phoneticText('重玩練習') + '</span>' : '') +
          '</button>';
      }).join('') + '</div>';
    document.querySelectorAll('.jungle-level-btn:not(:disabled)').forEach(function (btn) {
      btn.addEventListener('click', function () { startJungleLevel(parseInt(btn.dataset.idx, 10)); });
    });
  }

  function startJungleLevel(idx) {
    jungleHintSeen = {};
    delete SCENARIOS[idx]._order; // 每次進關卡都重新洗牌選項順序，重玩練習時也不會背答案位置
    jungleScreen = 'play';
    jungleActiveIdx = idx;
    jungleAnswered = false;
    enterScenario(idx);
  }

  var junglePanelIndex = 0;
  var jungleTouchStartX = null;

  // 每一關的順序：（有影片的先看影片）→ 故事卡 → 練一練 → 想一想（心情、原因；第 1、4、7、10、15 關再加一題信念）
  // 心情選項固定用紙本測驗的四種表情
  var STORY_EMOTIONS = [
    { emoji: '😊', label: '開心' },
    { emoji: '😢', label: '難過' },
    { emoji: '😠', label: '生氣' },
    { emoji: '😨', label: '害怕' }
  ];

  function storyTitleHtml(sc) {
    return '<h2 class="max-w-xl bg-white/95 rounded-full px-space-lg py-space-xs shadow-md font-headline-sm text-headline-sm text-primary text-center">' + phoneticText(sc.name) + '</h2>';
  }

  function speakBtnHtml(text) {
    return isSimplified() ? '<button type="button" class="simplified-speak-btn flex items-center gap-1.5 px-space-lg py-space-sm rounded-full bg-primary text-on-primary font-label-md text-label-md shadow-md active:scale-95" data-speak="' + escapeHtml(text) + '"><span class="material-symbols-outlined text-[22px]">volume_up</span><span>' + phoneticText('再聽一次') + '</span></button>' : '';
  }

  // 故事卡：一個畫面一張
  function renderJungleStory(idx) {
    clearJungleHintTimer();
    var sc = SCENARIOS[idx];
    var panel = sc.cards[junglePanelIndex];
    var isLast = junglePanelIndex === sc.cards.length - 1;
    var canGoBack = junglePanelIndex > 0;
    setJungleTint(UNITS[sc.unit].tint);
    renderJungleLevelBadge(idx);
    renderJungleDots();
    document.getElementById('jungle-content').innerHTML = jungleStackHtml(
      storyTitleHtml(sc) +
      // 用 div 而不是 button 當作外層容器，才能在裡面放真正可點擊的「上一格」按鈕
      '<div id="jungle-panel-frame" class="relative w-full max-w-md sm:max-w-3xl gap-space-sm px-space-xl py-space-md rounded-2xl border-4 border-white/80 bg-surface-container shadow-2xl flex flex-col items-center justify-center transition-all active:scale-[0.98] cursor-pointer select-none" style="touch-action: pan-y;">' +
      '<span class="absolute top-4 left-4 px-space-md py-1 rounded-full bg-white/90 text-on-surface font-label-md text-label-md font-bold">' + (junglePanelIndex + 1) + ' / ' + sc.cards.length + '</span>' +
      '<span class="text-[48px] leading-tight text-center drop-shadow-lg">' + panel.emoji + '</span>' +
      '<div class="w-full max-w-2xl min-h-[4.5rem] flex items-center justify-center bg-white/95 rounded-xl px-space-lg py-space-md shadow-md">' +
      '<p class="font-headline-md text-headline-md text-on-surface text-center leading-relaxed">' + phoneticText(panel.caption) + '</p>' +
      '</div>' +
      '<div class="flex flex-wrap items-center justify-center gap-space-sm">' +
      speakBtnHtml(panel.caption) +
      (isLast
        ? '<button type="button" id="jungle-panel-replay" class="px-space-lg h-14 rounded-full bg-white text-on-surface font-label-md text-label-md shadow-lg flex items-center gap-1.5">🔄 ' + phoneticText('再看一次') + '</button>' +
          '<button type="button" id="jungle-panel-practice" class="px-space-lg h-14 rounded-full bg-primary text-on-primary font-label-md text-label-md shadow-lg flex items-center gap-1.5">✏️ ' + phoneticText('練一練') + '</button>'
        : '<span class="flex items-center gap-1 text-on-surface-variant font-label-md text-label-md pointer-events-none">' + phoneticText('滑動或點一下繼續') + ' <span class="material-symbols-outlined text-[22px]">arrow_forward</span></span>') +
      '</div>' +
      (canGoBack ? '<button type="button" id="jungle-panel-prev" aria-label="上一格" class="absolute left-3 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-lg z-10"><span class="material-symbols-outlined text-[26px] text-on-surface">chevron_left</span></button>' : '') +
      (isLast ? '' : '<button type="button" id="jungle-panel-next" aria-label="下一格" class="absolute right-3 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-lg z-10"><span class="material-symbols-outlined text-[26px] text-on-surface">chevron_right</span></button>') +
      '</div>');
    if (isSimplified()) speak(panel.caption);

    function goNext() {
      if (isLast) return; // 最後一張由「再看一次／練一練」兩顆按鈕決定下一步
      junglePanelIndex += 1;
      renderJungleStory(idx);
    }
    function goPrev() {
      if (canGoBack) { junglePanelIndex -= 1; renderJungleStory(idx); }
    }

    var frame = document.getElementById('jungle-panel-frame');
    frame.addEventListener('click', goNext);
    var prevBtn = document.getElementById('jungle-panel-prev');
    if (prevBtn) prevBtn.addEventListener('click', function (e) { e.stopPropagation(); goPrev(); });
    var nextBtn = document.getElementById('jungle-panel-next');
    if (nextBtn) nextBtn.addEventListener('click', function (e) { e.stopPropagation(); goNext(); });
    var replayBtn = document.getElementById('jungle-panel-replay');
    if (replayBtn) replayBtn.addEventListener('click', function (e) { e.stopPropagation(); junglePanelIndex = 0; renderJungleStory(idx); });
    var practiceBtn = document.getElementById('jungle-panel-practice');
    if (practiceBtn) practiceBtn.addEventListener('click', function (e) { e.stopPropagation(); renderJunglePractice(idx); });

    frame.addEventListener('touchstart', function (e) {
      jungleTouchStartX = e.touches[0].clientX;
    }, { passive: true });
    frame.addEventListener('touchend', function (e) {
      if (jungleTouchStartX === null) return;
      var dx = e.changedTouches[0].clientX - jungleTouchStartX;
      jungleTouchStartX = null;
      if (Math.abs(dx) < 40) return; // 太短當作點擊，交給 click 事件處理，避免重複觸發
      e.preventDefault();
      if (dx < 0) goNext(); else goPrev();
    });
  }

  // 叢林舞台預設的間距較大，故事、練習、題目畫面包一層緊一點的容器，平板橫放時才放得下
  function jungleStackHtml(inner) {
    return '<div class="w-full flex flex-col items-center gap-space-sm">' + inner + '</div>';
  }

  function backToStoryHtml() {
    return '<button type="button" id="jungle-back-story" class="px-space-md py-space-sm rounded-full bg-white/90 text-on-surface font-label-md text-label-md shadow-md active:scale-95">📖 ' + phoneticText('再看故事') + '</button>';
  }
  function toolRowHtml(inner) {
    return '<div class="flex flex-wrap items-center justify-center gap-space-sm">' + inner + '</div>';
  }
  function bindBackToStory(idx) {
    var b = document.getElementById('jungle-back-story');
    if (b) b.addEventListener('click', function () { jungleAnswered = false; junglePanelIndex = 0; renderJungleStory(idx); });
  }

  // 練一練：看（聽）故事裡的指導句，再自己說或做一次，老師在旁邊回應。不錄音、不計分
  function renderJunglePractice(idx) {
    var sc = SCENARIOS[idx];
    var pr = sc.practice;
    var isSay = pr.type === 'say';
    setJungleTint(UNITS[sc.unit].tint);
    renderJungleLevelBadge(idx);
    renderJungleDots();
    document.getElementById('jungle-content').innerHTML = jungleStackHtml(
      storyTitleHtml(sc) +
      '<div class="inline-flex bg-primary rounded-xl px-space-lg py-space-sm shadow-lg"><p class="font-headline-sm text-headline-sm text-on-primary text-center font-bold">✏️ ' + phoneticText('練一練') + '</p></div>' +
      '<div class="max-w-2xl bg-white/95 rounded-xl px-space-xl py-space-lg shadow-md"><p class="font-headline-md text-headline-md text-on-surface text-center leading-relaxed">' + phoneticText(pr.caption) + '</p></div>' +
      '<p id="jungle-practice-cue" class="font-headline-sm text-headline-sm text-white drop-shadow-lg">' + (isSay ? '🗣️ ' + phoneticText('換我說說看') : '🙌 ' + phoneticText('換我做做看')) + '</p>' +
      '<div id="jungle-feedback"><button type="button" id="jungle-practice-done" class="px-space-xl h-14 rounded-full bg-primary text-on-primary font-label-md text-label-md shadow-xl">' + phoneticText('我練習好了') + '</button></div>' +
      toolRowHtml(speakBtnHtml(pr.caption) + backToStoryHtml()));
    bindBackToStory(idx);
    // 練習完先肯定學生做了什麼，再往下一題。系統不判斷說得對不對，所以只肯定「有練習」
    document.getElementById('jungle-practice-done').addEventListener('click', function () {
      playSuccess();
      if (isSimplified()) speak(pr.feedback);
      document.getElementById('jungle-practice-cue').remove(); // 讓出位置，平板橫放時「下一題」才不會被擠到畫面外
      document.getElementById('jungle-feedback').innerHTML =
        '<div class="inline-flex px-space-lg py-space-sm rounded-full bg-white/95 shadow-xl"><span class="font-headline-sm text-headline-sm text-on-surface">🌟 ' + phoneticText(pr.feedback) + '</span></div>' +
        '<div class="mt-space-sm"><button type="button" id="jungle-question-btn" class="px-space-lg h-14 rounded-full bg-primary text-on-primary font-label-md text-label-md shadow-xl">' + phoneticText('下一題') + ' →</button></div>';
      var nextBtn = document.getElementById('jungle-question-btn');
      nextBtn.addEventListener('click', function () { renderJungleQuestion(idx, 1); });
      nextBtn.scrollIntoView({ block: 'nearest' });
    });
    if (isSimplified()) speak(pr.caption);
  }

  function pickAssistFairy() {
    var pool = state.unlockedFairies.length ? state.unlockedFairies : ['sunny'];
    var key = pool[Math.floor(Math.random() * pool.length)];
    return MOODS[key];
  }

  // 打亂選項顯示順序，避免正確答案總是固定在同一邊讓學生用猜的；同一關重試時順序保持不變，只有重新進入才會再洗牌
  function getOptionOrder(sc) {
    if (!sc._order) {
      var order = sc.options.map(function (_, i) { return i; });
      for (var i = order.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = order[i]; order[i] = order[j]; order[j] = tmp;
      }
      sc._order = order;
    }
    return sc._order;
  }

  // ---------- 等太久就提示：題目一段時間沒作答，把正確答案框起來，再念一次題目 ----------
  // 老師在「老師專用」裡調整；整台平板共用，跟學生資料分開存
  var HINT_SETTINGS_KEY = 'eg_jungle_hint_v1';
  var HINT_SECONDS_CHOICES = [5, 10, 15, 20, 30];
  function loadHintSettings() {
    var settings = { enabled: true, seconds: 10 };
    try {
      var saved = JSON.parse(localStorage.getItem(HINT_SETTINGS_KEY));
      if (saved && typeof saved.enabled === 'boolean') settings.enabled = saved.enabled;
      if (saved && HINT_SECONDS_CHOICES.indexOf(saved.seconds) !== -1) settings.seconds = saved.seconds;
    } catch (e) {}
    return settings;
  }
  function saveHintSettings(settings) {
    try { localStorage.setItem(HINT_SETTINGS_KEY, JSON.stringify(settings)); } catch (e) {}
  }

  var jungleHintTimer = null;
  var jungleHintSeen = {}; // 這次進關卡已經看過提示的題目：按「再看故事」再回來作答，仍算「提示後」
  function clearJungleHintTimer() { clearInterval(jungleHintTimer); jungleHintTimer = null; }

  // 開始替目前這一題計時。只算畫面看得到的時間（切到別的頁面、換學生、螢幕關掉時暫停）
  function watchJungleAnswer(correctBtn, seenKey, reminder) {
    clearJungleHintTimer();
    var settings = loadHintSettings();
    var waited = 0, last = Date.now(), shown = false;
    function advance() {
      var now = Date.now();
      if (!document.hidden && correctBtn.getClientRects().length) waited += Math.min(now - last, 1000);
      last = now;
    }
    jungleHintTimer = setInterval(function () {
      if (!correctBtn.isConnected) { clearJungleHintTimer(); return; }
      advance();
      if (shown || !settings.enabled || waited < settings.seconds * 1000) return;
      shown = true;
      jungleHintSeen[seenKey] = true;
      correctBtn.classList.add('jungle-hint');
      speak(reminder); // 朗讀開關關掉時只框、不念
    }, 250);
    return {
      stop: function () {
        advance();
        clearJungleHintTimer();
        correctBtn.classList.remove('jungle-hint');
        return { seconds: Math.round(waited / 100) / 10, hinted: !!jungleHintSeen[seenKey] };
      }
    };
  }

  function logJungleAnswer(idx, step, attempt, correct, timing) {
    if (!Array.isArray(state.jungleLog)) state.jungleLog = [];
    state.jungleLog.push({
      at: new Date().toISOString(), level: idx + 1, step: step, attempt: attempt,
      result: !correct ? 'wrong' : (timing.hinted ? 'hinted' : 'self'),
      seconds: timing.seconds, hinted: timing.hinted
    });
  }

  // 想一想：step 1 問心情（四種表情），step 2 問原因
  function renderJungleQuestion(idx, step, excludedOis) {
    excludedOis = excludedOis || [];
    jungleAnswered = false;
    var sc = SCENARIOS[idx];
    setJungleTint(UNITS[sc.unit].tint);
    renderJungleLevelBadge(idx);
    renderJungleDots();
    var isFeeling = step === 1;
    var promptText = isFeeling ? (sc.prompt || '故事裡的我覺得怎麼樣？') : '為什麼？';
    var choices = isFeeling
      ? STORY_EMOTIONS.map(function (e) { return { emoji: e.emoji, label: e.label, correct: e.label === sc.emotion }; })
      : sc.options;
    var order = isFeeling ? [0, 1, 2, 3] : getOptionOrder(sc);
    var spoken = promptText + order.map(function (oi) { return choices[oi].label; }).join('。');
    var html = storyTitleHtml(sc) +
      '<div class="inline-flex bg-primary rounded-xl px-space-lg py-space-sm shadow-lg"><p class="font-headline-sm text-headline-sm text-on-primary text-center font-bold">❓ ' + (isFeeling ? (sc.prompt ? phoneticText(sc.prompt) : phoneticText('故事裡的我覺得怎麼樣？')) : phoneticText('為什麼？')) + '</p></div>' +
      '<div class="' + (isFeeling ? 'grid grid-cols-2 sm:grid-cols-4' : 'flex flex-col sm:flex-row') + ' gap-space-md w-full max-w-2xl" id="jungle-options">' +
      order.map(function (oi) {
        var o = choices[oi];
        var isOut = excludedOis.indexOf(oi) !== -1;
        return '<button type="button" data-oi="' + oi + '" ' + (isOut ? 'disabled' : '') + ' class="jungle-opt flex-1 flex flex-col items-center justify-center gap-1.5 px-space-md py-space-md rounded-xl shadow-xl transition-all ' +
          (isOut ? 'bg-white/40 opacity-40 grayscale cursor-not-allowed' : 'bg-white/90 hover:bg-white active:scale-95') + '">' +
          (o.emoji ? '<span class="text-[48px] leading-none">' + o.emoji + '</span>' : '') +
          '<span class="font-label-lg text-label-lg text-on-surface text-center">' + phoneticText(o.label) + '</span>' +
          (isOut ? '<span class="text-[13px] text-on-surface-variant">' + phoneticText('已經試過囉') + '</span>' : '') +
          '</button>';
      }).join('') + '</div>' +
      '<div id="jungle-feedback"></div>' +
      toolRowHtml(speakBtnHtml(spoken) + backToStoryHtml());
    document.getElementById('jungle-content').innerHTML = jungleStackHtml(html);
    bindBackToStory(idx);
    if (isSimplified()) speak(spoken);

    var correctOi = 0;
    choices.forEach(function (c, i) { if (c.correct) correctOi = i; });
    var watch = watchJungleAnswer(document.querySelector('.jungle-opt[data-oi="' + correctOi + '"]'), idx + '-' + step, spoken);

    document.querySelectorAll('.jungle-opt:not(:disabled)').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (jungleAnswered) return;
        jungleAnswered = true;
        var oi = parseInt(btn.dataset.oi, 10);
        var choice = choices[oi];
        var prog = jungleProg(idx);
        prog.attempts += 1;
        logJungleAnswer(idx, step, excludedOis.length + 1, choice.correct, watch.stop());
        document.querySelectorAll('.jungle-opt').forEach(function (b) { b.classList.add('opacity-50'); });
        btn.classList.remove('opacity-50');
        btn.classList.add('ring-4', choice.correct ? 'ring-primary' : 'ring-outline');
        if (choice.correct) playSuccess(); else playWrong();
        var fb = document.getElementById('jungle-feedback');
        var okHtml = '<div class="inline-flex items-center gap-space-xs px-space-md py-space-sm rounded-full bg-white/95 shadow-xl"><span class="font-label-md text-label-md text-on-surface">' + phoneticText('答對了！') + '</span></div>';

        if (choice.correct && isFeeling) {
          saveState();
          if (isSimplified()) speak('答對了！');
          fb.innerHTML = okHtml + '<div class="mt-space-sm"><button type="button" id="jungle-why-btn" class="px-space-lg h-14 rounded-full bg-primary text-on-primary font-label-md text-label-md shadow-xl">' + phoneticText('下一題') + ' →</button></div>';
          document.getElementById('jungle-why-btn').addEventListener('click', function () { renderJungleQuestion(idx, 2); });
        } else if (choice.correct) {
          if (!sc.belief) prog.completed = true; // 有信念題的關卡，答完信念題才算完成
          saveState();
          if (isSimplified()) speak('答對了！');
          fb.innerHTML = okHtml + '<div class="mt-space-sm"><button type="button" id="jungle-self-btn" class="px-space-lg h-14 rounded-full bg-primary text-on-primary font-label-md text-label-md shadow-xl">' + phoneticText('下一題') + ' →</button></div>';
          document.getElementById('jungle-self-btn').addEventListener('click', function () { if (sc.belief) renderJungleBelief(idx, 1); else renderJungleSelf(idx); });
        } else {
          prog.wrong += 1;
          saveState();
          // 花仙子組隊出動助攻：排除這個答錯的選項，縮小範圍幫學生再試一次
          var fairy = pickAssistFairy();
          var nextExcluded = excludedOis.concat([oi]);
          var hint = isFeeling ? '再想想，故事裡的我心裡覺得怎麼樣？' : '再想想，故事裡發生了什麼事？';
          if (isSimplified()) speak(fairy.fairyName + '飛來幫忙。' + hint);
          fb.innerHTML = '<div class="flex items-center gap-space-sm px-space-md py-space-sm rounded-2xl bg-white/95 shadow-xl text-left max-w-sm mx-auto">' +
            '<img src="' + fairy.fairyImg + '" alt="' + fairy.fairyName + '" class="w-14 h-14 object-contain flex-shrink-0 fairy-float" />' +
            '<div><p class="font-label-sm text-label-sm text-primary font-bold">' + phoneticText(fairy.fairyName) + ' ' + phoneticText('飛來幫忙！') + '</p>' +
            '<p class="font-body-sm text-body-sm text-on-surface">' + (isFeeling ? phoneticText('再想想，故事裡的我心裡覺得怎麼樣？') : phoneticText('再想想，故事裡發生了什麼事？')) + '</p></div></div>' +
            '<div class="mt-space-sm"><button type="button" id="jungle-retry-btn" class="px-space-lg h-14 rounded-full bg-white text-on-surface font-label-md text-label-md shadow-xl">🔄 ' + phoneticText('再試一次') + '</button></div>';
          document.getElementById('jungle-retry-btn').addEventListener('click', function () {
            renderJungleQuestion(idx, step, nextExcluded); // 重試只重來這一題
          });
        }
      });
    });
  }

  // 信念題：心情跟著「以為的事」走。分三步，一次只多一樣東西：
  // 1 想法泡泡（以為）→ 2 加上「其實」→ 3 收起「其實」，留下泡泡和四種心情
  function renderJungleBelief(idx, step, excludedOis) {
    excludedOis = excludedOis || [];
    jungleAnswered = false;
    clearJungleHintTimer();
    var sc = SCENARIOS[idx], bl = sc.belief, asking = step === 3;
    setJungleTint(UNITS[sc.unit].tint);
    renderJungleLevelBadge(idx);
    renderJungleDots();
    var thought = bl.cue + bl.caption + '。';
    var spoken = step === 1 ? thought : step === 2 ? bl.sub
      : thought + bl.prompt + STORY_EMOTIONS.map(function (e) { return e.label; }).join('。');
    var dot = function (px) { return '<i style="display:block;width:' + px + 'px;height:' + px + 'px;border-radius:50%;background:#fff;flex-shrink:0"></i>'; };
    var html = (asking ? '' : storyTitleHtml(sc)) +
      '<div class="flex items-center justify-center gap-1.5">' +
        '<span aria-hidden="true" style="font-size:56px;line-height:1">🧒</span>' + dot(9) + dot(15) +
        '<div class="bg-white shadow-xl px-space-lg py-space-xs" style="border-radius:999px">' +
          '<p class="font-body-md text-body-md text-on-surface-variant">' + phoneticText(bl.cue) + '</p>' +
          '<p class="font-headline-md text-headline-md text-on-surface font-bold">' + phoneticText(bl.caption) + '</p></div></div>' +
      (step === 2 ? '<div class="rounded-xl bg-white/90 shadow-lg px-space-lg py-space-sm"><p class="font-headline-sm text-headline-sm text-on-surface">👀 ' + phoneticText(bl.sub) + '</p></div>' : '') +
      (asking
        ? '<div class="inline-flex bg-primary rounded-xl px-space-lg py-space-sm shadow-lg"><p class="font-headline-sm text-headline-sm text-on-primary text-center font-bold">❓ ' + phoneticText(bl.prompt) + '</p></div>' +
          '<div class="grid grid-cols-2 sm:grid-cols-4 gap-space-md w-full max-w-2xl" id="jungle-options">' +
          STORY_EMOTIONS.map(function (e, oi) {
            var isOut = excludedOis.indexOf(oi) !== -1;
            return '<button type="button" data-oi="' + oi + '" ' + (isOut ? 'disabled' : '') + ' class="jungle-opt flex flex-col items-center justify-center gap-1.5 px-space-md py-space-sm rounded-xl shadow-xl transition-all ' +
              (isOut ? 'bg-white/40 opacity-40 grayscale cursor-not-allowed' : 'bg-white/90 hover:bg-white active:scale-95') + '">' +
              '<span class="text-[48px] leading-none">' + e.emoji + '</span><span class="font-label-lg text-label-lg text-on-surface text-center">' + phoneticText(e.label) + '</span></button>';
          }).join('') + '</div><div id="jungle-feedback"></div>'
        : '<button type="button" id="jungle-belief-next" class="px-space-xl h-14 rounded-full bg-primary text-on-primary font-label-md text-label-md shadow-xl">' + phoneticText('下一步') + ' →</button>') +
      '<div id="jungle-belief-tools">' + toolRowHtml(speakBtnHtml(spoken) + backToStoryHtml()) + '</div>';
    document.getElementById('jungle-content').innerHTML = jungleStackHtml(html);
    bindBackToStory(idx);
    if (isSimplified()) speak(spoken);
    if (!asking) {
      document.getElementById('jungle-belief-next').addEventListener('click', function () { renderJungleBelief(idx, step + 1); });
      return;
    }

    var correctOi = STORY_EMOTIONS.map(function (e) { return e.label; }).indexOf(bl.emotion);
    var watch = watchJungleAnswer(document.querySelector('.jungle-opt[data-oi="' + correctOi + '"]'), idx + '-3', spoken);
    document.querySelectorAll('.jungle-opt:not(:disabled)').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (jungleAnswered) return;
        jungleAnswered = true;
        var oi = parseInt(btn.dataset.oi, 10), correct = oi === correctOi;
        var prog = jungleProg(idx);
        prog.attempts += 1;
        logJungleAnswer(idx, 3, excludedOis.length + 1, correct, watch.stop());
        document.querySelectorAll('.jungle-opt').forEach(function (b) { b.classList.toggle('opacity-50', b !== btn); });
        btn.classList.add('ring-4', correct ? 'ring-primary' : 'ring-outline');
        if (correct) playSuccess(); else playWrong();
        if (correct) prog.completed = true; else prog.wrong += 1;
        saveState();
        if (isSimplified()) speak(correct ? bl.feedback : '再看看泡泡裡的想法。');
        var fb = document.getElementById('jungle-feedback');
        document.getElementById('jungle-belief-tools').remove(); // 讓出位置，平板橫放時按鈕才不會被擠到畫面外
        fb.className = 'flex flex-wrap items-center justify-center gap-space-sm';
        fb.innerHTML = '<div class="inline-flex px-space-lg py-space-sm rounded-full bg-white/95 shadow-xl"><span class="font-label-lg text-label-lg text-on-surface">' + (correct ? phoneticText(bl.feedback) : phoneticText('再看看泡泡裡的想法。')) + '</span></div>' +
          '<div><button type="button" id="jungle-belief-go" class="px-space-lg h-14 rounded-full ' + (correct ? 'bg-primary text-on-primary' : 'bg-white text-on-surface') + ' font-label-md text-label-md shadow-xl">' + (correct ? phoneticText('下一題') + ' →' : '🔄 ' + phoneticText('再試一次')) + '</button></div>';
        var go = document.getElementById('jungle-belief-go');
        go.addEventListener('click', function () {
          if (correct) renderJungleSelf(idx); else renderJungleBelief(idx, 3, excludedOis.concat([oi]));
        });
        go.scrollIntoView({ block: 'nearest' });
      });
    });
  }

  // 如果是你呢？連到自己的經驗：沒有對錯、不計分、不記錄，四種心情都接受
  function renderJungleSelf(idx) {
    var sc = SCENARIOS[idx];
    var spoken = '如果是你，會覺得怎麼樣？' + STORY_EMOTIONS.map(function (e) { return e.label; }).join('。');
    var nextIdx = idx < SCENARIOS.length - 1 ? idx + 1 : null;
    setJungleTint(UNITS[sc.unit].tint);
    renderJungleLevelBadge(idx);
    renderJungleDots();
    document.getElementById('jungle-content').innerHTML = jungleStackHtml(
      storyTitleHtml(sc) +
      '<div class="inline-flex bg-primary rounded-xl px-space-lg py-space-sm shadow-lg"><p class="font-headline-sm text-headline-sm text-on-primary text-center font-bold">💭 ' + phoneticText('如果是你，會覺得怎麼樣？') + '</p></div>' +
      '<div class="grid grid-cols-2 sm:grid-cols-4 gap-space-md w-full max-w-2xl">' +
      STORY_EMOTIONS.map(function (e, i) {
        return '<button type="button" data-ei="' + i + '" class="jungle-self flex flex-col items-center justify-center gap-1.5 px-space-md py-space-md rounded-xl shadow-xl bg-white/90 hover:bg-white active:scale-95 transition-all"><span class="text-[48px] leading-none">' + e.emoji + '</span><span class="font-label-lg text-label-lg text-on-surface">' + phoneticText(e.label) + '</span></button>';
      }).join('') + '</div>' +
      '<div id="jungle-feedback"></div>' +
      toolRowHtml(speakBtnHtml(spoken) + backToStoryHtml()));
    bindBackToStory(idx);
    if (isSimplified()) speak(spoken);

    var picked = false;
    document.querySelectorAll('.jungle-self').forEach(function (btn) {
      btn.addEventListener('click', function () {
        // 可以改選，下面的按鈕只需要放一次
        document.querySelectorAll('.jungle-self').forEach(function (b) { b.classList.toggle('opacity-50', b !== btn); b.classList.toggle('ring-4', b === btn); b.classList.toggle('ring-primary', b === btn); });
        playSuccess();
        if (isSimplified()) speak('每一種心情都可以。');
        if (picked) return;
        picked = true;
        document.getElementById('jungle-feedback').innerHTML =
          '<div class="inline-flex px-space-md py-space-sm rounded-full bg-white/95 shadow-xl"><span class="font-label-md text-label-md text-on-surface">' + phoneticText('每一種心情都可以。') + '</span></div>' +
          '<div class="mt-space-sm flex flex-wrap items-center justify-center gap-space-md">' +
          '<button type="button" id="jungle-next-btn" class="px-space-lg h-14 rounded-full bg-primary text-on-primary font-label-md text-label-md shadow-xl">' +
          (nextIdx !== null ? phoneticText('下一關') + ' →' : '🎉 ' + phoneticText('全部完成')) + '</button>' +
          '<button type="button" id="jungle-back-list-btn" class="font-label-sm text-label-sm text-white/90 underline underline-offset-2">' + phoneticText('回關卡列表') + '</button>' +
          '</div>';
        document.getElementById('jungle-next-btn').addEventListener('click', function () {
          jungleAnswered = false;
          if (nextIdx !== null) { startJungleLevel(nextIdx); } else { renderJungleMenu(); }
        });
        document.getElementById('jungle-back-list-btn').addEventListener('click', function () {
          jungleAnswered = false;
          renderJungleMenu();
        });
      });
    });
  }

  // 沒有內嵌旁白的影片：播放時由網站一句一句朗讀。某一句還沒念完，影片就停在那一幕等它。
  // 這是影片的聲音，所以不受「朗讀開關」影響。iOS 要有點按手勢才能發聲，因此一定由按鈕開始播放。
  function narrateVideo(v, cues, playBtn, ambient) {
    var next = 0, speaking = false, waiting = false, running = false;
    // 影片自帶環境音（例如園遊會人聲）時：朗讀的時候壓低、其他時間聽得到，而且不能被靜音
    function duck(on) { if (ambient) { v.muted = false; v.volume = on ? 0.25 : 0.8; } }
    var token = 0, guard = null, timer = null, utterance = null;
    var synth = ('speechSynthesis' in window) ? window.speechSynthesis : null;

    function hush() {
      token++; clearTimeout(guard); speaking = false; waiting = false;
      duck(false);
      if (synth) synth.cancel();
    }
    function label() {
      playBtn.innerHTML = running ? '⏸ ' + phoneticText('暫停') : '▶ ' + phoneticText('播放故事');
    }
    function playVideo() { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    function say(text) {
      hush();
      if (!synth) return;
      var mine = token;
      function done() {
        if (mine !== token) return;
        clearTimeout(guard); speaking = false; duck(false);
        if (waiting) { waiting = false; playVideo(); }
      }
      utterance = new SpeechSynthesisUtterance(speechText(text)); // 保留參照，避免 iOS 提早回收而收不到 onend
      utterance.lang = 'zh-TW';
      utterance.rate = 0.92;
      utterance.onend = done;
      utterance.onerror = done;
      speaking = true; duck(true);
      guard = setTimeout(done, text.length * 450 + 3000); // 萬一瀏覽器沒回報念完，影片也不會一直停住
      synth.speak(utterance);
    }
    function tick() {
      if (!v.isConnected || !v.getClientRects().length || document.hidden) { pause(); return; }
      if (next >= cues.length) return;
      if (speaking) {
        if (!waiting && next > 0 && v.currentTime >= cues[next].at - 0.15) { waiting = true; v.pause(); }
      } else if (v.currentTime >= cues[next].at) {
        say(cues[next].text); next++;
      }
    }
    function start() {
      running = true;
      label();
      clearInterval(timer);
      timer = setInterval(tick, 80);
      playVideo();
    }
    function pause() {
      if (!running) return;
      running = false;
      clearInterval(timer);
      if (speaking && next > 0) next--; // 念到一半被暫停：繼續時整句重念
      hush();
      v.pause();
      label();
    }
    function restart() {
      clearInterval(timer);
      hush();
      next = 0;
      v.currentTime = 0;
      start();
      tick(); // 在點按手勢裡念第一句
    }
    label();
    playBtn.addEventListener('click', function () {
      if (running) { pause(); return; }
      if (v.ended || next === 0) { restart(); return; }
      start();
      tick();
    });
    v.addEventListener('click', function () { if (running) pause(); });
    v.addEventListener('ended', function () { if (next >= cues.length) { running = false; clearInterval(timer); label(); } });
    return { restart: restart, stop: function () { running = false; clearInterval(timer); hush(); } };
  }

  // 有 AI 影片的關卡：影片 → 故事卡。影片下面隨時可以「再看一次」或往下一步。影片載入失敗就直接看故事卡
  function renderJungleVideo(idx) {
    var sc = SCENARIOS[idx];
    setJungleTint(UNITS[sc.unit].tint);
    renderJungleLevelBadge(idx);
    renderJungleDots();
    var entry = JUNGLE_VIDEOS[idx + 1];
    var cues = entry.cues || null;
    var videoHtml = cues
      ? '<video id="jungle-video" src="' + entry.src + '#t=0.1" playsinline' + (entry.ambient ? '' : ' muted') + ' preload="auto" class="w-full max-w-2xl rounded-2xl border-4 border-white/80 shadow-2xl bg-black"></video>'
      : '<video id="jungle-video" src="' + entry + '" controls playsinline autoplay class="w-full max-w-2xl rounded-2xl border-4 border-white/80 shadow-2xl bg-black"></video>';
    // 即時朗讀的影片不用瀏覽器的控制列，改用大按鈕播放／暫停
    var playHtml = cues
      ? '<button type="button" id="jungle-video-play" class="px-space-lg h-14 rounded-full bg-primary text-on-primary font-label-md text-label-md shadow-lg flex items-center gap-1.5"></button>'
      : '';
    document.getElementById('jungle-content').innerHTML = videoHtml +
      '<div class="flex flex-wrap items-center justify-center gap-space-sm">' + playHtml +
      '<button type="button" id="jungle-video-replay" class="px-space-lg h-14 rounded-full bg-white text-on-surface font-label-md text-label-md shadow-lg flex items-center gap-1.5">🔄 ' + phoneticText('再看一次') + '</button>' +
      '<button type="button" id="jungle-video-story" class="px-space-lg h-14 rounded-full bg-primary text-on-primary font-label-md text-label-md shadow-lg flex items-center gap-1.5">📖 ' + phoneticText('看故事') + '</button></div>';
    var v = document.getElementById('jungle-video');
    var narrator = null;
    if (cues) {
      narrator = narrateVideo(v, cues, document.getElementById('jungle-video-play'), !!entry.ambient);
      if (entry.ambient) {
        v.muted = false; v.volume = 0.8;
        v.addEventListener('volumechange', function () { if (v.muted) v.muted = false; });
      }
    } else {
      // 影片聲音永遠不能被關掉：不靜音、音量全開；播放時停掉朗讀，免得兩個聲音疊在一起；
      // 就算影片控制列的靜音鈕被按到，也立刻恢復有聲
      v.muted = false; v.volume = 1;
      v.addEventListener('play', function () { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); });
      v.addEventListener('volumechange', function () { if (v.muted) v.muted = false; });
    }
    v.addEventListener('error', function () {
      if (jungleScreen === 'play' && jungleActiveIdx === idx) { delete JUNGLE_VIDEOS[idx + 1]; enterScenario(idx); }
    });
    document.getElementById('jungle-video-replay').addEventListener('click', function () {
      if (narrator) { narrator.restart(); return; }
      v.currentTime = 0; var p = v.play(); if (p && p.catch) p.catch(function () {});
    });
    document.getElementById('jungle-video-story').addEventListener('click', function () {
      if (narrator) narrator.stop();
      v.pause();
      junglePanelIndex = 0;
      renderJungleStory(idx);
    });
  }

  function enterScenario(idx) {
    junglePanelIndex = 0;
    if (JUNGLE_VIDEOS[idx + 1]) renderJungleVideo(idx);
    else renderJungleStory(idx);
  }

  function initJungle() {
    jungleInitialized = true;
    renderJungleMenu();
  }

  // ---------- 使用者選擇畫面 ----------
  var bootstrapped = false;

  function renderProfileList() {
    var profiles = loadProfiles();
    var list = document.getElementById('profile-list');
    list.innerHTML = profiles.map(function (p) {
      return '<button type="button" data-id="' + p.id + '" class="profile-card flex flex-col items-center gap-space-xs p-space-md rounded-xl bg-surface-container-lowest hover:bg-surface-container-low shadow-sm active:scale-95 transition-all">' +
        '<span class="w-16 h-16 rounded-full bg-primary-fixed flex items-center justify-center text-[32px]">' + p.avatar + '</span>' +
        '<span class="font-label-md text-label-md text-on-surface">' + escapeHtml(p.name) + '</span>' +
        '</button>';
    }).join('');
    list.querySelectorAll('.profile-card').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var profile = profiles.filter(function (x) { return x.id === btn.dataset.id; })[0];
        if (profile) requestProfileLogin(profile);
      });
    });
  }

  // 學生登入密碼：共用平板上避免誤點/亂點進到別的小朋友的資料。沒設過密碼的舊資料，登入時先請他設定一個。
  function requestProfileLogin(p) {
    if (!p.pin) {
      showModal(
        '<div class="text-center space-y-space-md">' +
        '<span class="text-[40px] leading-none">' + p.avatar + '</span>' +
        '<h2 class="font-headline-sm text-headline-sm text-primary">' + escapeHtml(p.name) + '，請先設定密碼</h2>' +
        '<p class="font-body-sm text-body-sm text-on-surface-variant">設定 4 位數密碼，下次登入要用喔！</p>' +
        '<input type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" id="profile-pin-set-input" class="w-full h-14 px-space-md rounded-lg bg-surface-container-low text-center font-body-lg text-body-lg tracking-[0.5em] outline-none focus:ring-2 focus:ring-primary" placeholder="****" />' +
        '<p id="profile-pin-set-err" class="font-label-sm text-label-sm text-error hidden">請輸入 4 位數字</p>' +
        '<button type="button" id="profile-pin-set-btn" class="w-full h-12 rounded-full bg-primary text-on-primary font-label-md text-label-md">設定完成，開始！</button>' +
        '</div>'
      );
      var setInput = document.getElementById('profile-pin-set-input');
      setInput.focus();
      function submitSet() {
        var v = setInput.value.trim();
        if (!/^\d{4}$/.test(v)) { document.getElementById('profile-pin-set-err').classList.remove('hidden'); return; }
        var profiles = loadProfiles();
        var target = profiles.filter(function (x) { return x.id === p.id; })[0];
        if (target) { target.pin = v; saveProfiles(profiles); }
        chooseProfile(p.id);
      }
      document.getElementById('profile-pin-set-btn').addEventListener('click', submitSet);
      setInput.addEventListener('keydown', function (e) { if (e.key === 'Enter') submitSet(); });
      return;
    }
    showModal(
      '<div class="text-center space-y-space-md">' +
      '<span class="text-[40px] leading-none">' + p.avatar + '</span>' +
      '<h2 class="font-headline-sm text-headline-sm text-primary">' + escapeHtml(p.name) + '</h2>' +
      '<p class="font-body-sm text-body-sm text-on-surface-variant">請輸入你的密碼</p>' +
      '<input type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" id="profile-pin-check-input" class="w-full h-14 px-space-md rounded-lg bg-surface-container-low text-center font-body-lg text-body-lg tracking-[0.5em] outline-none focus:ring-2 focus:ring-primary" placeholder="****" />' +
      '<p id="profile-pin-check-err" class="font-label-sm text-label-sm text-error hidden">密碼不對，再試一次</p>' +
      '<button type="button" id="profile-pin-check-btn" class="w-full h-12 rounded-full bg-primary text-on-primary font-label-md text-label-md">登入</button>' +
      '<button type="button" id="profile-pin-forgot-btn" class="font-label-sm text-label-sm text-on-surface-variant underline underline-offset-2">忘記密碼？請老師協助</button>' +
      '</div>'
    );
    var checkInput = document.getElementById('profile-pin-check-input');
    checkInput.focus();
    function submitCheck() {
      if (checkInput.value.trim() === p.pin) { chooseProfile(p.id); }
      else {
        document.getElementById('profile-pin-check-err').classList.remove('hidden');
        checkInput.value = '';
        checkInput.focus();
      }
    }
    document.getElementById('profile-pin-check-btn').addEventListener('click', submitCheck);
    checkInput.addEventListener('keydown', function (e) { if (e.key === 'Enter') submitCheck(); });
    document.getElementById('profile-pin-forgot-btn').addEventListener('click', function () {
      requestTeacherResetForProfile(p);
    });
  }

  // 忘記密碼時，讓老師用自己的密碼驗證身分後，幫這位小朋友重設一組新密碼
  function requestTeacherResetForProfile(p) {
    var teacherPin = localStorage.getItem(TEACHER_PIN_KEY);
    if (!teacherPin) {
      showModal('<div class="text-center space-y-space-md"><p class="font-body-md text-body-md text-on-surface">老師還沒設定過老師密碼，請老師先點「🔒 老師專用」設定一次，才能協助重設學生密碼。</p><button class="w-full h-12 rounded-full bg-primary text-on-primary font-label-md text-label-md" onclick="closeModal()">好的</button></div>');
      return;
    }
    showModal(
      '<div class="text-center space-y-space-md">' +
      '<h2 class="font-headline-sm text-headline-sm text-primary">🔒 老師協助重設密碼</h2>' +
      '<p class="font-body-sm text-body-sm text-on-surface-variant">請老師輸入老師密碼，確認後可以幫「' + escapeHtml(p.name) + '」設定新密碼。</p>' +
      '<input type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" id="teacher-reset-verify-input" class="w-full h-14 px-space-md rounded-lg bg-surface-container-low text-center font-body-lg text-body-lg tracking-[0.5em] outline-none focus:ring-2 focus:ring-primary" placeholder="****" />' +
      '<p id="teacher-reset-verify-err" class="font-label-sm text-label-sm text-error hidden">密碼不對，再試一次</p>' +
      '<button type="button" id="teacher-reset-verify-btn" class="w-full h-12 rounded-full bg-primary text-on-primary font-label-md text-label-md">確認</button>' +
      '</div>'
    );
    var verifyInput = document.getElementById('teacher-reset-verify-input');
    verifyInput.focus();
    function submitVerify() {
      if (verifyInput.value.trim() !== teacherPin) {
        document.getElementById('teacher-reset-verify-err').classList.remove('hidden');
        verifyInput.value = '';
        verifyInput.focus();
        return;
      }
      showModal(
        '<div class="text-center space-y-space-md">' +
        '<h2 class="font-headline-sm text-headline-sm text-primary">為「' + escapeHtml(p.name) + '」設定新密碼</h2>' +
        '<input type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" id="teacher-reset-new-input" class="w-full h-14 px-space-md rounded-lg bg-surface-container-low text-center font-body-lg text-body-lg tracking-[0.5em] outline-none focus:ring-2 focus:ring-primary" placeholder="****" />' +
        '<p id="teacher-reset-new-err" class="font-label-sm text-label-sm text-error hidden">請輸入 4 位數字</p>' +
        '<button type="button" id="teacher-reset-new-btn" class="w-full h-12 rounded-full bg-primary text-on-primary font-label-md text-label-md">設定並登入</button>' +
        '</div>'
      );
      var newInput = document.getElementById('teacher-reset-new-input');
      newInput.focus();
      function submitNew() {
        var v = newInput.value.trim();
        if (!/^\d{4}$/.test(v)) { document.getElementById('teacher-reset-new-err').classList.remove('hidden'); return; }
        var profiles = loadProfiles();
        var target = profiles.filter(function (x) { return x.id === p.id; })[0];
        if (target) { target.pin = v; saveProfiles(profiles); }
        chooseProfile(p.id);
      }
      document.getElementById('teacher-reset-new-btn').addEventListener('click', submitNew);
      newInput.addEventListener('keydown', function (e) { if (e.key === 'Enter') submitNew(); });
    }
    document.getElementById('teacher-reset-verify-btn').addEventListener('click', submitVerify);
    verifyInput.addEventListener('keydown', function (e) { if (e.key === 'Enter') submitVerify(); });
  }

  function renderAvatarPicker() {
    var wrap = document.getElementById('profile-avatar-picker');
    wrap.dataset.selected = AVATAR_CHOICES[0];
    wrap.innerHTML = AVATAR_CHOICES.map(function (a, i) {
      return '<button type="button" data-avatar="' + a + '" class="avatar-choice w-12 h-12 rounded-full flex items-center justify-center text-[24px] transition-all ' +
        (i === 0 ? 'bg-primary-fixed ring-2 ring-primary' : 'bg-surface-container-low') + '">' + a + '</button>';
    }).join('');
    wrap.querySelectorAll('.avatar-choice').forEach(function (btn) {
      btn.addEventListener('click', function () {
        wrap.dataset.selected = btn.dataset.avatar;
        wrap.querySelectorAll('.avatar-choice').forEach(function (b) { b.classList.remove('bg-primary-fixed', 'ring-2', 'ring-primary'); b.classList.add('bg-surface-container-low'); });
        btn.classList.remove('bg-surface-container-low'); btn.classList.add('bg-primary-fixed', 'ring-2', 'ring-primary');
      });
    });
  }

  // 難易度選擇卡片：獨立的全螢幕步驟，故意不預選第一個，一定要自己點過一次才能按下確認
  function renderDifficultyPicker() {
    var wrap = document.getElementById('difficulty-step-picker');
    var confirmBtn = document.getElementById('difficulty-step-confirm-btn');
    wrap.dataset.selected = '';
    confirmBtn.disabled = true;
    wrap.innerHTML = DIFFICULTY_CHOICES.map(function (d) {
      return '<button type="button" data-difficulty="' + d.id + '" class="difficulty-choice flex flex-col items-center gap-space-xs p-space-lg rounded-2xl bg-surface-container-lowest border-2 border-outline-variant shadow-sm transition-all">' +
        '<span class="text-[72px] leading-none">' + d.icon + '</span>' +
        '<span class="font-headline-sm text-headline-sm text-on-surface">' + d.label + '</span>' +
        '</button>';
    }).join('');
    wrap.querySelectorAll('.difficulty-choice').forEach(function (btn) {
      btn.addEventListener('click', function () {
        wrap.dataset.selected = btn.dataset.difficulty;
        confirmBtn.disabled = false;
        wrap.querySelectorAll('.difficulty-choice').forEach(function (b) { b.classList.remove('bg-primary-fixed', 'border-primary', 'ring-2', 'ring-primary'); b.classList.add('bg-surface-container-lowest', 'border-outline-variant'); });
        btn.classList.remove('bg-surface-container-lowest', 'border-outline-variant'); btn.classList.add('bg-primary-fixed', 'border-primary', 'ring-2', 'ring-primary');
      });
    });
  }

  function enterApp(id) {
    activeProfileId = id;
    state = loadState(id);
    setActiveProfileId(id);
    meadowInitialized = false; // 換了使用者，花園居民要換成這位小朋友自己解鎖的仙子
    jungleInitialized = false; // 換了使用者，叢林冒險要換成這位小朋友自己的關卡進度
    document.getElementById('profile-gate').hidden = true;
    document.getElementById('app-shell').hidden = false;
    var p = loadProfiles().filter(function (x) { return x.id === id; })[0];
    activeDifficulty = (p && p.difficulty) || 'hard'; // 舊資料沒有 difficulty 欄位時，維持原本完整版行為
    applyChromeZhuyin();
    if (p) {
      document.getElementById('profile-switch-name').textContent = p.name;
      document.getElementById('profile-switch-avatar').textContent = p.avatar;
    }
    if (!bootstrapped) {
      bootstrapped = true;
      initNav();
    } else {
      currentView = null; // 強制重新渲染目前畫面，換上新使用者的資料
      switchView(location.hash.replace('#', '') || 'garden');
    }
    refreshDewBadges();
    renderMotionToggle();
    renderVoiceToggle();
  }

  function chooseProfile(id) { closeModal(); enterApp(id); } // 登入／設定密碼的彈窗要先關掉，不然會蓋在進入後的畫面上

  // 步驟一：填名字/頭像/密碼 → 驗證通過後不直接建立資料，先跳到步驟二（獨立全螢幕選難度）
  document.getElementById('profile-create-btn').addEventListener('click', function () {
    var nameInput = document.getElementById('profile-name-input');
    var name = nameInput.value.trim();
    if (!name) { nameInput.focus(); return; }
    var pinInput = document.getElementById('profile-pin-input');
    var pin = pinInput.value.trim();
    var pinErr = document.getElementById('profile-pin-err');
    if (!/^\d{4}$/.test(pin)) { pinErr.classList.remove('hidden'); pinInput.focus(); return; }
    pinErr.classList.add('hidden');
    renderDifficultyPicker();
    document.getElementById('profile-gate').hidden = true;
    document.getElementById('profile-difficulty-step').hidden = false;
  });

  document.getElementById('difficulty-step-back-btn').addEventListener('click', function () {
    document.getElementById('profile-difficulty-step').hidden = true;
    document.getElementById('profile-gate').hidden = false;
  });

  // 步驟二：選定難度後才真正建立學生資料
  document.getElementById('difficulty-step-confirm-btn').addEventListener('click', function () {
    var difficulty = document.getElementById('difficulty-step-picker').dataset.selected;
    if (!difficulty) return;
    var nameInput = document.getElementById('profile-name-input');
    var name = nameInput.value.trim();
    var pinInput = document.getElementById('profile-pin-input');
    var pin = pinInput.value.trim();
    var avatar = document.getElementById('profile-avatar-picker').dataset.selected || AVATAR_CHOICES[0];
    var profiles = loadProfiles();
    var id = 'p_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
    profiles.push({ id: id, name: name, avatar: avatar, createdAt: todayStr(), pin: pin, difficulty: difficulty });
    saveProfiles(profiles);
    nameInput.value = '';
    pinInput.value = '';
    document.getElementById('profile-difficulty-step').hidden = true;
    chooseProfile(id);
  });

  document.getElementById('profile-switch-btn').addEventListener('click', function () {
    document.getElementById('app-shell').hidden = true;
    document.getElementById('profile-gate').hidden = false;
    renderProfileList();
  });

  // ---------- 老師專用：匯出所有學生資料（本機備份 + 研究記錄用） ----------
  function csvEscape(val) {
    var s = (val === undefined || val === null) ? '' : String(val);
    if (/[",\n]/.test(s)) s = '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function downloadBlob(filename, mime, content) {
    var blob = new Blob([content], { type: mime + ';charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
  }

  // 統計某位學生的叢林冒險學習成效：各單元完成關數、累計答題/錯誤次數、錯誤率
  function computeJungleStats(st) {
    var prog = st.jungleProgress || {};
    var perUnit = {};
    var totalDone = 0, totalAttempts = 0, totalWrong = 0;
    var log = st.jungleLog || [];
    var hintShown = log.filter(function (r) { return r.hinted; }).length;
    var hintedCorrect = log.filter(function (r) { return r.result === 'hinted'; }).length;
    UNIT_KEYS.forEach(function (key) {
      var indices = unitIndices(key);
      var done = 0, attempts = 0, wrong = 0;
      indices.forEach(function (gi) {
        var p = prog[gi];
        if (p) {
          if (p.completed) done++;
          attempts += p.attempts || 0;
          wrong += p.wrong || 0;
        }
      });
      perUnit[key] = { done: done, total: indices.length, attempts: attempts, wrong: wrong };
      totalDone += done; totalAttempts += attempts; totalWrong += wrong;
    });
    return {
      perUnit: perUnit,
      totalDone: totalDone,
      totalScenarios: SCENARIOS.length,
      totalAttempts: totalAttempts,
      totalWrong: totalWrong,
      errorRate: totalAttempts ? Math.round(totalWrong / totalAttempts * 100) : 0,
      hintShown: hintShown,
      hintedCorrect: hintedCorrect
    };
  }

  function exportAllStudentData() {
    var profiles = loadProfiles();
    if (!profiles.length) {
      showModal('<div class="text-center space-y-space-md"><p class="font-body-md text-body-md text-on-surface">目前還沒有任何學生資料可以匯出。</p><button class="w-full h-12 rounded-full bg-primary text-on-primary font-label-md text-label-md" onclick="closeModal()">好的</button></div>');
      return;
    }
    var today = todayStr();
    var fullBackup = buildFullBackup();
    var diaryRows = [['學生姓名', '日期', '心情', '日記內容', '獲得水滴']];
    var summaryRows = [['學生姓名', '目前盆栽階段(0-6)', '目前甘露庫存', '已解鎖仙子數(共5)', '累計孵化次數', '日記篇數', '建立日期']];
    var jungleRows = [['學生姓名', '總完成關卡(共' + SCENARIOS.length + ')'].concat(
      UNIT_KEYS.map(function (k) { return UNITS[k].name + '完成'; })
    ).concat(['累計答題次數', '累計錯誤次數', '錯誤率(%)', '提示出現次數', '提示後答對次數'])];
    var answerRows = [['學生姓名', '作答時間', '關卡', '關卡名稱', '題目', '第幾次嘗試', '結果', '作答秒數', '出現提示']];
    var resultLabels = { self: '自己答對', hinted: '提示後答對', wrong: '答錯' };

    profiles.forEach(function (p) {
      var st = loadState(p.id);
      st.diaryEntries.forEach(function (e) {
        var moodLabel = (MOODS[e.mood] && MOODS[e.mood].label) || e.mood;
        diaryRows.push([p.name, e.date, moodLabel, e.text || '', e.drops]);
      });
      summaryRows.push([p.name, st.growthStage, st.waterInventory, st.unlockedFairies.length, st.harvestCount, st.diaryEntries.length, p.createdAt]);
      var js = computeJungleStats(st);
      jungleRows.push([p.name, js.totalDone + '/' + js.totalScenarios].concat(
        UNIT_KEYS.map(function (k) { return js.perUnit[k].done + '/' + js.perUnit[k].total; })
      ).concat([js.totalAttempts, js.totalWrong, js.errorRate, js.hintShown, js.hintedCorrect]));
      (st.jungleLog || []).forEach(function (r) {
        var sc = SCENARIOS[r.level - 1];
        answerRows.push([p.name, new Date(r.at).toLocaleString('zh-TW', { hour12: false }), r.level, sc ? sc.name : '',
          r.step === 1 ? '心情' : r.step === 3 ? '信念' : '原因', r.attempt, resultLabels[r.result] || r.result, r.seconds, r.hinted ? '有' : '無']);
      });
    });

    var sections = diaryRows
      .concat(summaryRows.length ? [[], ['— 學生總覽 —']].concat(summaryRows) : [])
      .concat(jungleRows.length > 1 ? [[], ['— 叢林學習成效 —']].concat(jungleRows) : [])
      .concat(answerRows.length > 1 ? [[], ['— 叢林作答與提示紀錄 —']].concat(answerRows) : []);
    var diaryCsv = '﻿' + sections.map(function (row) { return row.map(csvEscape).join(','); }).join('\r\n');

    var jsonText = JSON.stringify(fullBackup, null, 2);
    var jsonName = '心靈植癒園_完整備份_' + today + '.json';
    downloadBlob('心靈植癒園_學生資料_' + today + '.csv', 'text/csv', diaryCsv);
    setTimeout(function () { downloadBlob(jsonName, 'application/json', jsonText); }, 400);
    markBackedUp();

    var canShare = false;
    try { canShare = !!(navigator.share && navigator.canShare && navigator.canShare({ files: [new File(['{}'], 'a.json', { type: 'application/json' })] })); } catch (e) {}
    showModal(
      '<div class="text-center space-y-space-md">' +
      '<span class="material-symbols-outlined text-primary" style="font-size:48px;">download_done</span>' +
      '<h2 class="font-headline-sm text-headline-sm text-primary">已匯出 ' + profiles.length + ' 位學生的資料</h2>' +
      '<p class="font-body-sm text-body-sm text-on-surface-variant text-left">下載了兩個檔案：<br>' +
      '・CSV(可用 Excel 開啟，含日記內容、總覽與叢林學習成效)<br>' +
      '・JSON(完整備份，含密碼與難度，可用「從備份還原」匯回)<br>' +
      '請再把 JSON 存一份到電腦或雲端硬碟，不要只留在平板上。</p>' +
      (canShare ? '<button type="button" id="backup-share-btn" class="w-full h-12 rounded-full bg-secondary-fixed text-secondary font-label-md text-label-md">☁️ 傳到雲端硬碟／檔案／AirDrop</button>' : '') +
      '<button class="w-full h-12 rounded-full bg-primary text-on-primary font-label-md text-label-md" onclick="closeModal()">好的</button>' +
      '</div>'
    );
    var shareBtn = document.getElementById('backup-share-btn');
    if (shareBtn) shareBtn.addEventListener('click', function () {
      navigator.share({ files: [new File([jsonText], jsonName, { type: 'application/json' })], title: jsonName }).catch(function () {});
    });
  }

  // ---------- 備份、還原、學生管理、資料保護 ----------
  var LAST_BACKUP_KEY = 'eg_last_backup_v1';
  var SNAPSHOT_KEY = 'eg_pre_restore_snapshot_v1';

  // 完整備份（含密碼與難度，才能原樣還原）
  function buildFullBackup() {
    return {
      app: 'emotion-garden', version: 2, exportedAt: new Date().toISOString(),
      settings: { jungleHint: loadHintSettings() }, // 僅供研究記錄；還原時不會覆蓋目前的老師設定
      profiles: loadProfiles().map(function (p) {
        return { id: p.id, name: p.name, avatar: p.avatar, createdAt: p.createdAt, pin: p.pin || '', difficulty: p.difficulty || 'hard', state: loadState(p.id) };
      })
    };
  }
  function markBackedUp() { try { localStorage.setItem(LAST_BACKUP_KEY, new Date().toISOString()); } catch (e) {} }

  // 備份狀態：沒有學生資料 → ok；從未備份，或備份後又有新紀錄 → stale
  function backupStatus() {
    var hasData = loadProfiles().length > 0;
    var lastBackup = localStorage.getItem(LAST_BACKUP_KEY);
    var lastActivity = localStorage.getItem(LAST_ACTIVITY_KEY);
    var days = lastBackup ? Math.floor((Date.now() - new Date(lastBackup).getTime()) / 86400000) : null;
    var stale = hasData && (!lastBackup || (lastActivity && lastActivity > lastBackup));
    var text = !hasData ? '還沒有學生資料' :
      !lastBackup ? '⚠️ 還沒備份過' :
      (stale ? '⚠️ 上次備份後又有新紀錄' : '✅ 已備份') + '（' + (days === 0 ? '今天' : days + ' 天前') + '）';
    return { stale: stale, text: text, hasData: hasData };
  }
  function refreshTeacherBtnHint() {
    var btn = document.getElementById('teacher-area-btn');
    if (btn) btn.textContent = (backupStatus().stale ? '⚠️ ' : '') + '🔒 老師專用';
  }

  function modalInfo(title, bodyHtml) {
    showModal('<div class="text-center space-y-space-md"><h2 class="font-headline-sm text-headline-sm text-primary">' + title + '</h2>' +
      '<div class="font-body-sm text-body-sm text-on-surface-variant text-left space-y-space-xs">' + bodyHtml + '</div>' +
      '<button type="button" class="w-full h-12 rounded-full bg-primary text-on-primary font-label-md text-label-md" onclick="closeModal()">好的</button></div>');
  }

  // 從備份檔還原：不會動沒選到的學生；覆蓋前先在本機留一份目前資料的快照
  function openRestorePicker() {
    var input = document.createElement('input');
    input.type = 'file'; input.accept = '.json,application/json'; input.style.display = 'none';
    document.body.appendChild(input);
    input.addEventListener('change', function () {
      var file = input.files && input.files[0];
      document.body.removeChild(input);
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        var data = null;
        try { data = JSON.parse(reader.result); } catch (e) {}
        var list = data && Array.isArray(data.profiles) ? data.profiles.filter(function (bp) {
          return bp && typeof bp.id === 'string' && bp.state && typeof bp.state === 'object' && Array.isArray(bp.state.diaryEntries);
        }) : [];
        if (!list.length) { modalInfo('這個檔案不能還原', '<p>讀不到學生資料。請選「完整備份_日期.json」那個檔案（不是 CSV）。</p>'); return; }
        showRestoreConfirm(list);
      };
      reader.readAsText(file);
    });
    input.click();
  }

  function showRestoreConfirm(list) {
    var local = loadProfiles();
    var rows = list.map(function (bp, i) {
      var ex = local.filter(function (x) { return x.id === bp.id; })[0];
      var bc = bp.state.diaryEntries.length;
      var lc = ex ? loadState(ex.id).diaryEntries.length : 0;
      var newer = ex && lc > bc;
      var tag = !ex ? '新增到這台平板' : (newer ? '⚠️ 這台目前資料比備份新（日記 ' + lc + ' 篇 > 備份 ' + bc + ' 篇）' : '覆蓋這台的資料（日記 ' + lc + ' 篇 → 備份 ' + bc + ' 篇）');
      return '<label class="flex items-start gap-space-sm p-space-sm rounded-lg bg-surface-container-low text-left">' +
        '<input type="checkbox" class="restore-check mt-1 w-5 h-5" data-i="' + i + '"' + (newer ? '' : ' checked') + ' />' +
        '<span><span class="font-label-md text-label-md text-on-surface">' + escapeHtml(bp.avatar || '') + ' ' + escapeHtml(bp.name || '學生') + '</span><br>' +
        '<span class="font-label-sm text-label-sm ' + (newer ? 'text-error' : 'text-on-surface-variant') + '">' + tag + '</span></span></label>';
    }).join('');
    showModal('<div class="space-y-space-md"><h2 class="font-headline-sm text-headline-sm text-primary text-center">📤 從備份還原</h2>' +
      '<p class="font-body-sm text-body-sm text-on-surface-variant">勾選要還原的學生。沒勾的不會動。還原前會先在這台留一份目前資料的快照。</p>' +
      '<div class="space-y-space-xs">' + rows + '</div>' +
      '<button type="button" id="restore-go-btn" class="w-full h-12 rounded-full bg-primary text-on-primary font-label-md text-label-md">確定還原</button>' +
      '<button type="button" class="w-full h-10 text-on-surface-variant font-label-sm text-label-sm underline" onclick="closeModal()">取消</button></div>');
    document.getElementById('restore-go-btn').addEventListener('click', function () {
      var picked = Array.prototype.slice.call(document.querySelectorAll('.restore-check:checked')).map(function (c) { return list[+c.dataset.i]; });
      if (!picked.length) return;
      applyRestore(picked);
    });
  }

  function applyRestore(picked) {
    try { localStorage.setItem(SNAPSHOT_KEY, JSON.stringify(buildFullBackup())); } catch (e) {}
    var profiles = loadProfiles();
    var needFix = 0;
    picked.forEach(function (bp) {
      var idx = -1;
      profiles.forEach(function (x, k) { if (x.id === bp.id) idx = k; });
      var ex = idx >= 0 ? profiles[idx] : null;
      var np = {
        id: bp.id,
        name: bp.name || (ex && ex.name) || '學生',
        avatar: bp.avatar || (ex && ex.avatar) || '🌱',
        createdAt: bp.createdAt || (ex && ex.createdAt) || Date.now(),
        pin: typeof bp.pin === 'string' ? bp.pin : (ex ? ex.pin : ''),
        difficulty: bp.difficulty || (ex ? ex.difficulty : 'hard')
      };
      if (!bp.difficulty && !ex) needFix++;
      if (idx >= 0) profiles[idx] = np; else profiles.push(np);
      localStorage.setItem(stateKeyFor(bp.id), JSON.stringify(bp.state));
    });
    saveProfiles(profiles);
    renderProfileList();
    refreshTeacherBtnHint();
    modalInfo('還原完成', '<p>已還原 ' + picked.length + ' 位學生。</p>' +
      (needFix ? '<p class="text-error">其中 ' + needFix + ' 位的備份檔是舊版格式，沒有難度與密碼：難度暫設為「困難」，學生登入時會重新設定密碼。請到老師專用的「管理學生」調整難度。</p>' : ''));
  }

  // 管理學生：改難度、重設密碼
  function renderManageStudents() {
    var profiles = loadProfiles();
    if (!profiles.length) { modalInfo('管理學生', '<p>目前還沒有學生。</p>'); return; }
    var rows = profiles.map(function (p) {
      return '<div class="flex items-center gap-space-sm p-space-sm rounded-lg bg-surface-container-low" data-id="' + p.id + '">' +
        '<span class="text-[24px]">' + escapeHtml(p.avatar) + '</span>' +
        '<span class="flex-1 text-left font-label-md text-label-md text-on-surface">' + escapeHtml(p.name) + '</span>' +
        '<select class="manage-diff h-10 rounded-lg bg-surface px-2 font-label-sm text-label-sm">' +
        DIFFICULTY_CHOICES.map(function (d) { return '<option value="' + d.id + '"' + ((p.difficulty || 'hard') === d.id ? ' selected' : '') + '>' + d.icon + ' ' + d.label + '</option>'; }).join('') +
        '</select>' +
        '<button type="button" class="manage-pin h-10 px-3 rounded-lg bg-surface text-on-surface-variant font-label-sm text-label-sm">重設密碼</button></div>';
    }).join('');
    showModal('<div class="space-y-space-md"><h2 class="font-headline-sm text-headline-sm text-primary text-center">👤 管理學生</h2>' +
      '<p class="font-body-sm text-body-sm text-on-surface-variant">改難度：下次登入就會套用，日記和澆水紀錄不受影響。重設密碼：該生下次登入時重新設定。</p>' +
      '<div class="space-y-space-xs">' + rows + '</div><p id="manage-msg" class="font-label-sm text-label-sm text-primary text-center min-h-[1.25rem]"></p>' +
      '<button type="button" class="w-full h-12 rounded-full bg-primary text-on-primary font-label-md text-label-md" onclick="closeModal()">完成</button></div>');
    var body = document.getElementById('app-modal-body');
    body.querySelectorAll('.manage-diff').forEach(function (sel) {
      sel.addEventListener('change', function () {
        var id = sel.closest('[data-id]').dataset.id;
        var list = loadProfiles();
        list.forEach(function (x) { if (x.id === id) x.difficulty = sel.value; });
        saveProfiles(list);
        document.getElementById('manage-msg').textContent = '已更新難度';
      });
    });
    body.querySelectorAll('.manage-pin').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.closest('[data-id]').dataset.id;
        var list = loadProfiles();
        list.forEach(function (x) { if (x.id === id) x.pin = ''; });
        saveProfiles(list);
        document.getElementById('manage-msg').textContent = '已重設，該生下次登入時會請他設定新密碼';
      });
    });
  }

  // 資料保護狀態：一次看完「資料有沒有可能不見」的幾個關卡
  function renderDataProtection() {
    var standalone = window.navigator.standalone === true || (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
    var persisted = (navigator.storage && navigator.storage.persisted) ? navigator.storage.persisted() : Promise.resolve(false);
    persisted.then(function (ok) {
      if (ok || !(navigator.storage && navigator.storage.persist)) return ok;
      return navigator.storage.persist();
    }).catch(function () { return false; }).then(function (persistOk) {
      var est = (navigator.storage && navigator.storage.estimate) ? navigator.storage.estimate().catch(function () { return null; }) : Promise.resolve(null);
      est.then(function (e) {
        var profiles = loadProfiles();
        var diaries = profiles.reduce(function (n, p) { return n + loadState(p.id).diaryEntries.length; }, 0);
        var bs = backupStatus();
        function row(ok, label, hint) {
          return '<div class="p-space-sm rounded-lg bg-surface-container-low"><span class="font-label-md text-label-md text-on-surface">' + (ok ? '✅ ' : '⚠️ ') + label + '</span>' +
            (hint ? '<br><span class="font-label-sm text-label-sm text-on-surface-variant">' + hint + '</span>' : '') + '</div>';
        }
        modalInfo('🛡️ 資料保護狀態',
          row(standalone, standalone ? '用「主畫面 App」開啟' : '目前是在瀏覽器分頁開啟', standalone ? '' : 'Safari 分頁超過約 7 天沒開，資料可能被系統清掉。請「加入主畫面」，並從主畫面圖示開啟（要在主畫面 App 裡建學生，兩邊的資料是分開的）。') +
          row(persistOk, persistOk ? '瀏覽器已同意永久保存' : '瀏覽器尚未同意永久保存', persistOk ? '' : '不影響使用，但要更依賴備份。加入主畫面後通常比較容易被同意。') +
          row(!bs.stale && bs.hasData, '備份：' + bs.text.replace(/^(✅|⚠️) /, ''), '每堂課後到老師專用「匯出所有學生資料」，並把 JSON 存到電腦或雲端硬碟。') +
          row(true, '目前有 ' + profiles.length + ' 位學生、' + diaries + ' 篇日記', e && e.usage ? '約佔用 ' + Math.max(1, Math.round(e.usage / 1024)) + ' KB' : '') +
          '<div class="p-space-sm rounded-lg bg-surface-container-low font-label-sm text-label-sm text-on-surface-variant">平板上請不要按「清除瀏覽記錄與網站資料」、不要用無痕模式；若學校平板會定期還原系統，先確認這台不會被重置。</div>');
      });
    });
  }

  function renderTeacherDashboard() {
    var profiles = loadProfiles();
    if (!profiles.length) {
      showModal('<div class="text-center space-y-space-md"><p class="font-body-md text-body-md text-on-surface">目前還沒有任何學生資料。</p><button class="w-full h-12 rounded-full bg-primary text-on-primary font-label-md text-label-md" onclick="closeModal()">好的</button></div>');
      return;
    }
    var rows = profiles.map(function (p) {
      var st = loadState(p.id);
      var s = computeJungleStats(st);
      return '<tr class="border-b border-outline-variant">' +
        '<td class="py-space-xs px-space-sm text-left whitespace-nowrap">' + p.avatar + ' ' + escapeHtml(p.name) + '</td>' +
        '<td class="py-space-xs px-space-sm text-center">' + s.totalDone + '/' + s.totalScenarios + '</td>' +
        UNIT_KEYS.map(function (k) { return '<td class="py-space-xs px-space-sm text-center">' + s.perUnit[k].done + '/' + s.perUnit[k].total + '</td>'; }).join('') +
        '<td class="py-space-xs px-space-sm text-center">' + s.totalAttempts + '</td>' +
        '<td class="py-space-xs px-space-sm text-center">' + s.totalWrong + '</td>' +
        '<td class="py-space-xs px-space-sm text-center font-bold ' + (s.errorRate >= 50 ? 'text-error' : 'text-on-surface') + '">' + s.errorRate + '%</td>' +
        '</tr>';
    }).join('');
    showModal(
      '<div class="space-y-space-md">' +
      '<h2 class="font-headline-sm text-headline-sm text-primary text-center">📊 學生叢林學習成效</h2>' +
      '<div class="overflow-x-auto"><table class="w-full" style="border-collapse:collapse;min-width:520px;">' +
      '<thead><tr class="border-b-2 border-primary font-label-sm text-label-sm text-on-surface">' +
      '<th class="py-space-xs px-space-sm text-left">學生</th>' +
      '<th class="py-space-xs px-space-sm">總完成</th>' +
      UNIT_KEYS.map(function (k) { return '<th class="py-space-xs px-space-sm">' + UNITS[k].name + '</th>'; }).join('') +
      '<th class="py-space-xs px-space-sm">答題次數</th>' +
      '<th class="py-space-xs px-space-sm">錯誤次數</th>' +
      '<th class="py-space-xs px-space-sm">錯誤率</th>' +
      '</tr></thead><tbody class="font-body-sm text-body-sm text-on-surface">' + rows + '</tbody></table></div>' +
      '<p class="font-label-sm text-label-sm text-on-surface-variant text-center">錯誤率＝累計答錯次數 ÷ 累計作答次數（含重玩練習）</p>' +
      '<button type="button" class="w-full h-12 rounded-full bg-primary text-on-primary font-label-md text-label-md" onclick="closeModal()">關閉</button>' +
      '</div>'
    );
  }

  // 老師專用密碼鎖：避免學生在共用平板上誤按進入老師工具。第一次使用時設定密碼，之後每次都要輸入才能進入。
  var TEACHER_PIN_KEY = 'eg_teacher_pin_v1';

  function renderHintSettings() {
    var settings = loadHintSettings();
    showModal('<div class="space-y-space-md"><h2 class="font-headline-sm text-headline-sm text-primary text-center">💡 叢林提示設定</h2>' +
      '<p class="font-body-sm text-body-sm text-on-surface-variant">看完故事回答問題時，超過設定時間沒有作答，就把正確答案用橘色外框框起來，並念一次題目（學生關掉朗讀時只框不念）。這台平板上的學生共用這個設定。</p>' +
      '<label class="flex items-center justify-between p-space-sm rounded-lg bg-surface-container-low font-label-md text-label-md text-on-surface">開啟提示' +
      '<input type="checkbox" id="hint-enabled" class="w-6 h-6"' + (settings.enabled ? ' checked' : '') + ' /></label>' +
      '<label class="flex items-center justify-between p-space-sm rounded-lg bg-surface-container-low font-label-md text-label-md text-on-surface">等待秒數' +
      '<select id="hint-seconds" class="h-10 rounded-lg bg-surface px-space-md font-label-md text-label-md">' +
      HINT_SECONDS_CHOICES.map(function (n) { return '<option value="' + n + '"' + (n === settings.seconds ? ' selected' : '') + '>' + n + ' 秒</option>'; }).join('') +
      '</select></label>' +
      '<p id="hint-msg" class="font-label-sm text-label-sm text-primary text-center min-h-[1.25rem]"></p>' +
      '<button type="button" class="w-full h-12 rounded-full bg-primary text-on-primary font-label-md text-label-md" onclick="closeModal()">完成</button></div>');
    var enabled = document.getElementById('hint-enabled');
    var seconds = document.getElementById('hint-seconds');
    function save() {
      saveHintSettings({ enabled: enabled.checked, seconds: parseInt(seconds.value, 10) });
      seconds.disabled = !enabled.checked;
      document.getElementById('hint-msg').textContent = '已儲存';
    }
    seconds.disabled = !settings.enabled;
    enabled.addEventListener('change', save);
    seconds.addEventListener('change', save);
  }

  function renderTeacherMenu() {
    var bs = backupStatus();
    showModal(
      '<div class="text-center space-y-space-md">' +
      '<h2 class="font-headline-sm text-headline-sm text-primary">🔒 老師專用工具</h2>' +
      '<p class="font-label-sm text-label-sm ' + (bs.stale ? 'text-error' : 'text-on-surface-variant') + '">備份狀態：' + bs.text + '</p>' +
      '<button type="button" id="teacher-menu-dashboard-btn" class="w-full h-14 rounded-full bg-primary text-on-primary font-label-md text-label-md">📊 查看學生學習成效</button>' +
      '<button type="button" id="teacher-menu-hint-btn" class="w-full h-14 rounded-full bg-surface-container text-on-surface font-label-md text-label-md">💡 叢林提示設定</button>' +
      '<button type="button" id="teacher-menu-manage-btn" class="w-full h-14 rounded-full bg-surface-container text-on-surface font-label-md text-label-md">👤 管理學生（改難度／重設密碼）</button>' +
      '<button type="button" id="teacher-menu-export-btn" class="w-full h-14 rounded-full ' + (bs.stale ? 'bg-primary text-on-primary' : 'bg-surface-container text-on-surface') + ' font-label-md text-label-md">📥 匯出所有學生資料（備份）</button>' +
      '<button type="button" id="teacher-menu-restore-btn" class="w-full h-14 rounded-full bg-surface-container text-on-surface font-label-md text-label-md">📤 從備份還原</button>' +
      '<button type="button" id="teacher-menu-protect-btn" class="w-full h-14 rounded-full bg-surface-container text-on-surface font-label-md text-label-md">🛡️ 資料保護狀態</button>' +
      '</div>'
    );
    document.getElementById('teacher-menu-dashboard-btn').addEventListener('click', renderTeacherDashboard);
    document.getElementById('teacher-menu-manage-btn').addEventListener('click', renderManageStudents);
    document.getElementById('teacher-menu-hint-btn').addEventListener('click', renderHintSettings);
    document.getElementById('teacher-menu-export-btn').addEventListener('click', function () { exportAllStudentData(); refreshTeacherBtnHint(); });
    document.getElementById('teacher-menu-restore-btn').addEventListener('click', openRestorePicker);
    document.getElementById('teacher-menu-protect-btn').addEventListener('click', renderDataProtection);
  }

  function openTeacherArea() {
    var pin = localStorage.getItem(TEACHER_PIN_KEY);
    if (!pin) {
      showModal(
        '<div class="text-center space-y-space-md">' +
        '<h2 class="font-headline-sm text-headline-sm text-primary">🔒 設定老師專用密碼</h2>' +
        '<p class="font-body-sm text-body-sm text-on-surface-variant">第一次使用，請設定 4 位數密碼，之後開啟老師工具都需要輸入，避免學生誤按。</p>' +
        '<input type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" id="teacher-pin-set-input" class="w-full h-14 px-space-md rounded-lg bg-surface-container-low text-center font-body-lg text-body-lg tracking-[0.5em] outline-none focus:ring-2 focus:ring-primary" placeholder="****" />' +
        '<p id="teacher-pin-set-err" class="font-label-sm text-label-sm text-error hidden">請輸入 4 位數字</p>' +
        '<button type="button" id="teacher-pin-set-btn" class="w-full h-12 rounded-full bg-primary text-on-primary font-label-md text-label-md">設定完成</button>' +
        '</div>'
      );
      var setInput = document.getElementById('teacher-pin-set-input');
      setInput.focus();
      function submitSet() {
        var v = setInput.value.trim();
        if (!/^\d{4}$/.test(v)) { document.getElementById('teacher-pin-set-err').classList.remove('hidden'); return; }
        localStorage.setItem(TEACHER_PIN_KEY, v);
        renderTeacherMenu();
      }
      document.getElementById('teacher-pin-set-btn').addEventListener('click', submitSet);
      setInput.addEventListener('keydown', function (e) { if (e.key === 'Enter') submitSet(); });
      return;
    }
    showModal(
      '<div class="text-center space-y-space-md">' +
      '<h2 class="font-headline-sm text-headline-sm text-primary">🔒 老師專用</h2>' +
      '<p class="font-body-sm text-body-sm text-on-surface-variant">請輸入密碼</p>' +
      '<input type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" id="teacher-pin-input" class="w-full h-14 px-space-md rounded-lg bg-surface-container-low text-center font-body-lg text-body-lg tracking-[0.5em] outline-none focus:ring-2 focus:ring-primary" placeholder="****" />' +
      '<p id="teacher-pin-err" class="font-label-sm text-label-sm text-error hidden">密碼不對，再試一次</p>' +
      '<button type="button" id="teacher-pin-submit-btn" class="w-full h-12 rounded-full bg-primary text-on-primary font-label-md text-label-md">進入</button>' +
      '</div>'
    );
    var pinInput = document.getElementById('teacher-pin-input');
    pinInput.focus();
    function submitCheck() {
      if (pinInput.value.trim() === pin) { renderTeacherMenu(); } else {
        document.getElementById('teacher-pin-err').classList.remove('hidden');
        pinInput.value = '';
        pinInput.focus();
      }
    }
    document.getElementById('teacher-pin-submit-btn').addEventListener('click', submitCheck);
    pinInput.addEventListener('keydown', function (e) { if (e.key === 'Enter') submitCheck(); });
  }

  document.getElementById('teacher-area-btn').addEventListener('click', openTeacherArea);

  // ---------- 啟動 ----------
  window.__switchView = switchView;
  window.addEventListener('hashchange', function () {
    var key = location.hash.replace('#', '') || 'garden';
    switchView(key);
  });

  renderAvatarPicker();
  // 一台平板給多位學生共用：每次打開都先回到「選名字」畫面，不自動進入上一位的資料，
  // 避免下一位小朋友直接寫進前一位的日記、澆到前一位的水。各人資料仍分開存。
  renderProfileList();
  refreshTeacherBtnHint();
})();
