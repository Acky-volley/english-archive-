/**
 * 共通テスト英語Rデータベース - 英語長文読解・84ルール解説アーカイブ
 * Application Logic (steave 4-section format + 84-rule catalog native support)
 */

// ==========================================================
// 定数 & 84ルール形式サンプルデータ
// ==========================================================
const STORAGE_KEY = 'english_archive_questions_v1';
const STATUS_STORAGE_KEY = 'english_archive_status_v1';
const THEME_STORAGE_KEY = 'english_archive_theme_v1';
const GITHUB_CONFIG_KEY = 'english_archive_github_config_v1';
const TTS_PREFS_KEY = 'english_archive_tts_prefs_v1';

const FALLBACK_QUESTIONS = [
  {
    id: 'en-lesson-sample-1',
    title: 'Lesson 1｜過去と現在の対比・強調構文で読む科学と失敗（サンプル）',
    category: '長文読解',
    difficulty: 4,
    tags: ['評論文', '科学', '84ルール形式'],
    rules: ['R21', 'R24', 'R32', 'R46', 'R60', 'R72', 'R75'],
    problem:
      '次の英文を読み、あとの問いに答えなさい。\n\n```passage\nFor many years, it was commonly assumed that scientific progress is a smooth, unbroken climb toward truth. Viewed from the outside, major discoveries often appear to be the work of lone geniuses who never make mistakes.\n\nToday, however, researchers emphasize that it is not flawless planning but a series of unexpected failures that actually drives discovery, forcing scientists to abandon comfortable assumptions and ask sharper questions.\n```\n\n**問1**　本文の内容に合致するものを1つ選びなさい。\n(1) 科学的発見は、一切のミスをしない天才だけによって成し遂げられる。\n(2) 予期せぬ失敗の連続こそが、研究者に思い込みを捨てさせ発見を前進させる。\n(3) 外から見ると、科学の進歩は常に失敗だらけの険しい道に見える。\n(4) 完璧な計画があれば、予想外の失敗を経験せずに真理へ到達できる。\n\n**問2**　第2段落の `it is not flawless planning but a series of unexpected failures that actually drives discovery` を日本語に訳しなさい。',
    answerList: '- 問1：(2)\n- 問2：実際に発見を突き動かしているのは、完璧な計画ではなく、一連の予期せぬ失敗である。',
    explanations:
      '#### 問1　［内容一致］\n**答え**：(2)\n**主ルール**：読解 R24｜過去と現在の対比をつかむ\n**根拠**：A1 `For many years, it was commonly assumed that ~`（過去・一般論）と B1 `Today, however, researchers emphasize that it is not flawless planning but a series of unexpected failures that actually drives discovery, forcing scientists to abandon comfortable assumptions...`（現在・主張）。\n**解き方**：A1 の `For many years` と `commonly assumed`（読解 R21｜一般論と主張）を見て「従来の思い込みだ」と印を付けます。続く B1 の `Today, however,` で現在の主張に切り替わるため、ここを本文の核心として押さえると、「予期せぬ失敗が思い込みを捨てさせ発見を進める」と述べる(2)が根拠と一致します。\n**選択肢を切る**：\n- (1) ×：`だけ（only系）`の言い切り（解法 R46｜過剰選択肢）であり、A2 は「外からそう見える」という前振りにすぎません。\n- (3) ×：A2 は外から見ると「滑らかな上昇（`smooth climb`）」に見えるとしており、本文と真逆です。\n- (4) ×：B1 の `not flawless planning but ~` と矛盾します。\n**＋αのアドバイス**：A12｜`For many years`＋`assumed`→`Today, however` のコンボに反応できると、従来の常識が覆る展開を先読みして素早く根拠を掴めます。\n\n#### 問2　［下線部和訳］\n**答え**：実際に発見を突き動かしているのは、完璧な計画ではなく、一連の予期せぬ失敗である。\n**主ルール**：構文 R75｜強調構文の即断パターンを見抜く\n**根拠**：B1 の `it is not flawless planning but a series of unexpected failures that actually drives discovery`。\n**解き方**：`It is not A but B that ~` の対比型パターンを見た瞬間に強調構文と即断します。`It is` と `that` を外すと `not flawless planning but a series of unexpected failures` が動詞 `drives` の主語として文が成立することを確認し、強調されている B を際立たせて訳します。\n**構造を取る**：`It is` 〈not flawless planning but a series of unexpected failures〉 `that`（強調構文） → 復元：〈not flawless planning but a series of unexpected failures〉 (S) (actually) drives (V) discovery (O)。\n**＋αのアドバイス**：A4｜下線部和訳では単語の訳よりもまず強調構文の骨格を正確に反映させることが最優先です。',
    structureGuide:
      '- **3-1. 本文文字起こし**\nA1 For many years, it was commonly assumed that scientific progress is a smooth, unbroken climb toward truth.\nA2 Viewed from the outside, major discoveries often appear to be the work of lone geniuses who never make mistakes.\nB1 Today, however, researchers emphasize that it is not flawless planning but a series of unexpected failures that actually drives discovery, forcing scientists to abandon comfortable assumptions and ask sharper questions.\n\nA1 長年、科学の進歩とは真理へと向かう滑らかで途切れのない上昇なのだと一般に思い込まれてきた。\nA2 外から見ると、大きな発見は決して間違いを犯さない孤高の天才たちの仕事であるように見えることが多い。\nB1 しかし今日では、研究者たちは、実際に発見を突き動かしているのは完璧な計画ではなく一連の予期せぬ失敗であり、その失敗によって科学者たちは心地よい思い込みを捨て、より鋭い問いを立てざるを得なくなるのだと強調している。\n\n- **3-2. 構造確認**\nA1 (For many years), it (仮S) was commonly assumed (V) 〈that scientific progress (S\') is (V\') a smooth, unbroken climb [toward truth] (C\')〉 (真S). ※構文 R70｜It is p.p. that ~（〜と思われている）\nA2 (Viewed from the outside), major discoveries (S) (often) appear (V) to be the work [of lone geniuses [who (S\') never make (V\') mistakes (O\')]] (C). ※構文 R72｜文頭の過去分詞による分詞構文\nB1 (Today), (however), researchers (S) emphasize (V) 〈that it is not flawless planning but a series of unexpected failures that (actually) drives (V\') discovery (O\'), (forcing scientists (O\'\') to abandon comfortable assumptions and ask sharper questions (C\'\'))〉 (O). ※構文 R75｜強調構文 ＋ 構文 R72｜文末分詞構文（そして〜させる）＋ 構文 R82｜force O to 原形（読解 R32 無生物主語の発想で「〜によって…せざるを得なくなる」）',
    editorMemo:
      '- このLessonで導入する新規ルール：読解 R24｜過去と現在の対比、構文 R75｜強調構文の即断パターン\n- 既出として再登場させるルール：読解 R21｜一般論と主張、解法 R46｜過剰選択肢、構文 R72｜分詞構文\n- 紙面制作で注意する点：第3文の強調構文と文末分詞構文のつながりが視覚的に分かるよう、構造確認でカッコの階層を明示する。',
    createdAt: '2026-12-08T09:00:00.000Z',
    updatedAt: '2026-12-08T09:00:00.000Z'
  }
];

// ==========================================================
// アプリケーションクラス
// ==========================================================
class EnglishArchiveApp {
  constructor() {
    this.questions = [];
    this.statusMap = {}; // { [questionId]: 'unlearned' | 'review' | 'mastered' }
    this.currentMode = 'view'; // 'view' | 'detail' | 'admin'
    this.currentQuestionId = null;
    this.activeTag = null;
    this.editingId = null;
    this.debounceTimers = {};
    this.activeImages = {};
    this.lastActiveTextarea = null;
    this.detailAllOpen = false;

    // ChatGPT取込ワークフロー状態
    this.chatgptParsedItems = [];
    this.chatgptAttachedImages = [];

    // 84ルール辞典モーダル状態
    this.rulesModalCat = 'all';

    // PDFページピッカー状態
    this.pdfState = {
      doc: null,
      fileName: '',
      totalPages: 0,
      selectedPages: new Set(),
      batchStart: 1,
      batchSize: 12,
      targetMode: 'editor', // 'editor' | 'chatgpt'
      targetTextarea: null,
      cropPageNum: null,
      cropRect: null, // { x, y, w, h } in canvas display coords
      cropDragging: false,
      cropStart: null,
      cropFullCanvas: null
    };

    // 音声読み上げ (TTS) 状態
    this.ttsPrefs = this.loadTtsPrefs();
    this.availableVoices = [];
    this.currentSpeakBtn = null;

    this.init();
  }

  getRulesCatalog() {
    return window.ENGLISH_RULES_CATALOG || {};
  }

  // 旧フォーマット（hint/syntax/solution/alternative）との完全後方互換アクセサ
  getNormalizedFields(q) {
    const answerList = (q.answerList !== undefined ? q.answerList : q.hint) || '';
    const explanations = (q.explanations !== undefined ? q.explanations : q.solution) || '';
    const structureGuide = (q.structureGuide !== undefined ? q.structureGuide : q.syntax) || '';
    const editorMemo = (q.editorMemo !== undefined ? q.editorMemo : q.alternative) || '';
    const rules =
      Array.isArray(q.rules) && q.rules.length > 0
        ? q.rules
        : this.extractRuleIds(`${explanations}\n${structureGuide}\n${editorMemo}\n${answerList}`);
    return {
      problem: q.problem || '',
      answerList,
      explanations,
      structureGuide,
      editorMemo,
      rules
    };
  }

  async init() {
    this.initTheme();
    this.initSpeechVoices();
    this.loadGitHubConfig();
    await this.loadData();
    this.bindEvents();
    this.render();
    this.handleHashChange();
  }

  // --------------------------------------------------------
  // テーマ初期化 (ダーク / ライト)
  // --------------------------------------------------------
  initTheme() {
    const savedTheme =
      localStorage.getItem(THEME_STORAGE_KEY) ||
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    this.setTheme(savedTheme);
  }

  setTheme(theme) {
    if (theme === 'dark') {
      document.body.classList.add('theme-dark');
      document.body.classList.remove('theme-light');
      document.getElementById('theme-icon')?.setAttribute('data-lucide', 'sun');
    } else {
      document.body.classList.add('theme-light');
      document.body.classList.remove('theme-dark');
      document.getElementById('theme-icon')?.setAttribute('data-lucide', 'moon');
    }
    localStorage.setItem(THEME_STORAGE_KEY, theme);
    this.refreshIcons();
  }

  toggleTheme() {
    const isDark = document.body.classList.contains('theme-dark');
    this.setTheme(isDark ? 'light' : 'dark');
  }

  // --------------------------------------------------------
  // 英文音声読み上げ (Web Speech API)
  // --------------------------------------------------------
  loadTtsPrefs() {
    try {
      const raw = localStorage.getItem(TTS_PREFS_KEY);
      if (raw) return { rate: 1.0, lang: 'en-US', voiceURI: '', ...JSON.parse(raw) };
    } catch (e) {
      // ignore
    }
    return { rate: 1.0, lang: 'en-US', voiceURI: '' };
  }

  saveTtsPrefs() {
    localStorage.setItem(TTS_PREFS_KEY, JSON.stringify(this.ttsPrefs));
  }

  initSpeechVoices() {
    this.speechSessionId = 0;
    this.speechQueue = [];
    if (!('speechSynthesis' in window)) return;
    const loadVoices = () => {
      this.availableVoices = window.speechSynthesis.getVoices() || [];
      this.refreshVoiceSelectorsInDom();
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  scoreEnglishVoice(v, langCode = 'en-US') {
    if (!v) return -999;
    const vLang = (v.lang || '').toLowerCase().replace('_', '-');
    if (!vLang.startsWith('en')) return -999;

    const target = (langCode || 'en-US').toLowerCase().replace('_', '-');
    const name = v.name || '';
    let score = 0;

    if (vLang === target) score += 120;
    else if (vLang.startsWith('en-us') || vLang.startsWith('en-gb') || vLang.startsWith('en-au')) score += 40;
    else score += 10;

    // 最優先: Edge の Azure Neural Natural / Multilingual 音声
    if (/online\s*\(natural\)|natural|neural/i.test(name)) score += 90;
    if (/aria|andrew|ava|emma|brian|jenny|guy|sonia|ryan|libby|natasha|william/i.test(name)) score += 20;

    // 高品質: Chrome の Google クラウド音声 / Apple の Siri・Enhanced・Premium
    if (/google\s+(us|uk)\s+english/i.test(name)) score += 75;
    else if (/google/i.test(name)) score += 60;
    if (/premium|enhanced|siri/i.test(name)) score += 70;
    if (/samantha|daniel|karen|moira|tessa|alex|allison|ava/i.test(name)) score += 35;

    // クラウド音声はローカル旧音声より優先
    if (v.localService === false) score += 25;

    // 旧世代の機械的な Windows SAPI5 Desktop 音声は大きく減点
    if (/desktop/i.test(name)) score -= 50;
    if (/\b(zira|david|mark|hazel|george|susan|heera|ravi)\b/i.test(name) && !/natural|neural/i.test(name)) {
      score -= 40;
    }
    return score;
  }

  getRankedEnglishVoices(langCode = 'en-US') {
    if ((!this.availableVoices || this.availableVoices.length === 0) && 'speechSynthesis' in window) {
      this.availableVoices = window.speechSynthesis.getVoices() || [];
    }
    return (this.availableVoices || [])
      .filter(v => (v.lang || '').toLowerCase().replace('_', '-').startsWith('en'))
      .map(v => ({ voice: v, score: this.scoreEnglishVoice(v, langCode) }))
      .sort((a, b) => b.score - a.score)
      .map(x => x.voice);
  }

  isLegacyRoboticVoice(voice) {
    if (!voice) return true;
    const name = voice.name || '';
    if (/natural|neural|google|premium|enhanced|siri/i.test(name)) return false;
    if (voice.localService === false) return false;
    return /desktop|\b(zira|david|mark|hazel|george|susan)\b/i.test(name);
  }

  formatVoiceLabel(v) {
    if (!v) return '自動選択';
    let short = (v.name || '')
      .replace(/^Microsoft\s+/i, '')
      .replace(/\s*Online\s*\(Natural\)\s*-\s*English\s*\([^)]+\)/i, ' (AI自然)')
      .replace(/\s*-\s*English\s*\([^)]+\)/i, '')
      .replace(/\s*Desktop$/i, ' (旧機械音)');
    if (short.length > 26) short = short.slice(0, 25) + '…';
    return `${short} [${v.lang}]`;
  }

  pickEnglishVoice(langCode = 'en-US') {
    const ranked = this.getRankedEnglishVoices(langCode);
    if (ranked.length === 0) return null;

    if (this.ttsPrefs.voiceURI) {
      const manual = ranked.find(v => v.voiceURI === this.ttsPrefs.voiceURI || v.name === this.ttsPrefs.voiceURI);
      if (manual) return manual;
    }
    return ranked[0];
  }

  refreshVoiceSelectorsInDom(root = document) {
    const scope = root || document;
    const lang = this.ttsPrefs.lang || 'en-US';
    const ranked = this.getRankedEnglishVoices(lang);
    const chosen = this.pickEnglishVoice(lang);
    const isRobotic = this.isLegacyRoboticVoice(chosen);

    scope.querySelectorAll('.tts-voice-select').forEach(sel => {
      const currentVal = this.ttsPrefs.voiceURI || '';
      const opts = [`<option value="">自動 (${chosen ? this.formatVoiceLabel(chosen) : '英語音声なし'})</option>`];
      ranked.slice(0, 15).forEach(v => {
        const selected = currentVal && (v.voiceURI === currentVal || v.name === currentVal) ? 'selected' : '';
        opts.push(`<option value="${this.escapeHtml(v.voiceURI || v.name)}" ${selected}>${this.escapeHtml(this.formatVoiceLabel(v))}</option>`);
      });
      sel.innerHTML = opts.join('');
    });

    scope.querySelectorAll('.tts-voice-notice').forEach(el => {
      if (isRobotic) {
        el.style.display = 'inline-flex';
        el.innerHTML = `<i data-lucide="info"></i> このブラウザは旧機械音声のみ対応です。<strong>Microsoft Edge</strong> または <strong>Chrome</strong> で開くと自然なAIネイティブ音声で再生できます。`;
      } else {
        el.style.display = 'none';
      }
    });
    this.refreshIcons();
  }

  stopSpeech() {
    this.speechSessionId = (this.speechSessionId || 0) + 1;
    this.speechQueue = [];
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (this.currentSpeakBtn) {
      this.currentSpeakBtn.classList.remove('playing');
      const label = this.currentSpeakBtn.querySelector('.tts-label');
      if (label && this.currentSpeakBtn.dataset.idleLabel) {
        label.textContent = this.currentSpeakBtn.dataset.idleLabel;
      }
      this.currentSpeakBtn = null;
    }
  }

  splitSpeechChunks(text, maxLen = 175) {
    if (!text) return [];
    // 文末 (. ! ?) や改行で自然に分割し、Chrome の長文途切れ＆単調読みを防止
    const rawParts = text
      .split(/(?<=[.!?]["”’']?)\s+|\n+/)
      .map(s => s.trim())
      .filter(Boolean);

    const chunks = [];
    for (const part of rawParts) {
      if (part.length <= maxLen) {
        chunks.push(part);
        continue;
      }
      // 長すぎる1文はカンマ・セミコロン・コロンで安全分割
      const subParts = part.split(/(?<=[,;:])\s+/);
      let buf = '';
      for (const sp of subParts) {
        if (!buf) {
          buf = sp;
        } else if ((buf + ' ' + sp).length <= maxLen) {
          buf += ' ' + sp;
        } else {
          chunks.push(buf);
          buf = sp;
        }
      }
      if (buf) chunks.push(buf);
    }
    return chunks;
  }

  speakEnglish(text, triggerBtn = null) {
    if (!('speechSynthesis' in window)) {
      this.showToast('⚠️ このブラウザは音声読み上げに対応していません');
      return;
    }

    const cleaned = this.cleanTextForSpeech(text);
    if (!cleaned) {
      this.showToast('読み上げできる英文が見つかりませんでした');
      return;
    }

    if (triggerBtn && this.currentSpeakBtn === triggerBtn && window.speechSynthesis.speaking) {
      this.stopSpeech();
      return;
    }

    this.stopSpeech();
    const sessionId = ++this.speechSessionId;
    const chunks = this.splitSpeechChunks(cleaned);
    if (chunks.length === 0) return;

    const lang = this.ttsPrefs.lang || 'en-US';
    const rate = Number(this.ttsPrefs.rate) || 1.0;
    const voice = this.pickEnglishVoice(lang);

    if (this.isLegacyRoboticVoice(voice) && !this._roboticNoticeShown) {
      this._roboticNoticeShown = true;
      this.showToast('💡 より自然な発音で聴くには Edge または Chrome で開いてください');
    }

    if (triggerBtn) {
      this.currentSpeakBtn = triggerBtn;
      triggerBtn.classList.add('playing');
      const label = triggerBtn.querySelector('.tts-label');
      if (label) {
        if (!triggerBtn.dataset.idleLabel) {
          triggerBtn.dataset.idleLabel = label.textContent;
        }
        label.textContent = '停止';
      }
    }

    let idx = 0;
    const speakNext = () => {
      if (sessionId !== this.speechSessionId) return;
      if (idx >= chunks.length) {
        if (this.currentSpeakBtn === triggerBtn) this.stopSpeech();
        return;
      }

      const utterance = new SpeechSynthesisUtterance(chunks[idx]);
      utterance.lang = voice ? voice.lang : lang;
      utterance.rate = rate;
      utterance.pitch = 1.0;
      if (voice) utterance.voice = voice;

      utterance.onend = () => {
        if (sessionId !== this.speechSessionId) return;
        idx++;
        speakNext();
      };
      utterance.onerror = () => {
        if (sessionId !== this.speechSessionId) return;
        if (this.currentSpeakBtn === triggerBtn) this.stopSpeech();
      };

      window.speechSynthesis.speak(utterance);
    };

    speakNext();
  }

  stripSyntaxMarkup(raw) {
    if (!raw) return '';
    let s = String(raw);
    s = s.replace(/\{note:([^|{}]+)\|[^}]*\}/g, '$1');
    let prev;
    let guard = 0;
    do {
      prev = s;
      s = s.replace(/\{(?:S|V|O|C|M|S'|V'|O'|C'|M'|O1|O2|N|Adj|Adv):([^{}]*)\}/g, '$1');
      guard++;
    } while (s !== prev && guard < 12);
    // 文要素タグや文章番号 (A1, A2, B1, [A1], (1) 等) を除去
    s = s.replace(/\((?:S|V|O|C|M|S'|V'|O'|C'|M'|O1|O2|仮S|真S|仮O|真O|O欠け|S欠け|S→M'?|O→S'?|C→V'?)\)/g, '');
    s = this.stripSentenceNumbersFromPassage(s);
    // 見出しラベル・装飾記号・チェックボックス・メールアドレス等の誤読要因を除去
    s = s.replace(/[◆◇■□●○★☆※・•]/g, ' ');
    s = s.replace(/\[\s*(?:Book\s*\d+|Step\s*\d+|Note|●| )?\s*\]/gi, ' ');
    s = s.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.*-]+\.[A-Za-z]{2,}/g, '');
    s = s.replace(/[〈〉\[\]]/g, '');
    s = s.replace(/==([^=]+)==/g, '$1');
    s = s.replace(/(^|\s)\/\/(\s|$)/g, ' ');
    s = s.replace(/!\[[^\]]*\]\([^)]*\)/g, '');
    s = s.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1');
    s = s.replace(/\s*[—–]\s*/g, ', ');
    s = s.replace(/\s*[|｜]\s*/g, '. ');
    s = s.replace(/[*_`#>~]/g, '');
    return s;
  }

  cleanTextForSpeech(raw) {
    if (!raw) return '';
    let s = this.stripSyntaxMarkup(raw);
    s = s.replace(/[（(][\s　_＿]+[)）]/g, ' ... ');
    s = s.replace(/\r\n?/g, '\n');
    s = s
      .split('\n')
      .map(line => line.replace(/[ \t]+/g, ' ').trim())
      .filter(Boolean)
      .join('\n');
    return s.trim();
  }

  extractEnglishFromMarkdown(markdown) {
    if (!markdown) return '';
    const text = markdown.replace(/\r\n?/g, '\n');

    const passages = [];
    const passageRegex = /```passage[ \t]*\n([\s\S]*?)```/gi;
    let m;
    while ((m = passageRegex.exec(text)) !== null) {
      const cleaned = this.cleanTextForSpeech(m[1]);
      if (cleaned) passages.push(cleaned);
    }
    if (passages.length > 0) return passages.join(' ');

    const withoutVocab = text.replace(/```vocab[ \t]*\n[\s\S]*?```/gi, '');
    const lines = withoutVocab.split('\n');
    const englishLines = [];
    for (const line of lines) {
      const stripped = this.cleanTextForSpeech(line);
      if (!stripped) continue;
      const latinCount = (stripped.match(/[A-Za-z]/g) || []).length;
      const jpCount = (stripped.match(/[\u3040-\u30FF\u4E00-\u9FFF]/g) || []).length;
      if (latinCount >= 10 && latinCount > jpCount * 1.6) {
        englishLines.push(stripped);
      }
    }
    return englishLines.join(' ');
  }

  // --------------------------------------------------------
  // 84ルール抽出 & 辞典モーダル
  // --------------------------------------------------------
  extractRuleIds(text) {
    if (!text) return [];
    const catalog = this.getRulesCatalog();
    const found = new Set();

    // R1〜R84
    const rRegex = /\bR(\d{1,2})\b/g;
    let m;
    while ((m = rRegex.exec(text)) !== null) {
      const num = parseInt(m[1], 10);
      if (num >= 1 && num <= 84) {
        found.add(`R${num}`);
      }
    }

    // コラム A1〜A15, G1〜G16, V1〜V3 は、文章番号 (A1, A2等) との誤爆を防ぐため
    // 明示的にコラムとして書かれた箇所のみ抽出（例: A12｜..., コラム A12, ＋αのアドバイス：A4）
    const explicitColRegex = /(?:(?:コラム\s*|[＋+]αのアドバイス(?:（[^）]*）)?\*{0,2}\s*[：:]\s*)((?:A(?:1[0-5]|[1-9])|G(?:1[0-6]|[1-9])|V[1-3]))(?![0-9])|(?<![A-Za-z0-9])((?:A(?:1[0-5]|[1-9])|G(?:1[0-6]|[1-9])|V[1-3]))\s*[｜|])/g;
    while ((m = explicitColRegex.exec(text)) !== null) {
      const colId = m[1] || m[2];
      if (colId && catalog[colId]) found.add(colId);
    }

    return Array.from(found).sort((a, b) => {
      const order = id => {
        if (id.startsWith('R')) return parseInt(id.slice(1), 10);
        if (id.startsWith('A')) return 100 + parseInt(id.slice(1), 10);
        if (id.startsWith('G')) return 200 + parseInt(id.slice(1), 10);
        if (id.startsWith('V')) return 300 + parseInt(id.slice(1), 10);
        return 999;
      };
      return order(a) - order(b);
    });
  }

  getRuleBadgeClass(ruleId) {
    const info = this.getRulesCatalog()[ruleId];
    if (info) {
      if (info.category === '読解') return 'rule-badge-reading';
      if (info.category === '解法') return 'rule-badge-solving';
      if (info.category === '構文') return 'rule-badge-syntax';
      return 'rule-badge-column';
    }
    if (ruleId.startsWith('R')) {
      const n = parseInt(ruleId.slice(1), 10);
      if (n <= 40) return 'rule-badge-reading';
      if (n <= 65) return 'rule-badge-solving';
      return 'rule-badge-syntax';
    }
    return 'rule-badge-column';
  }

  openRulesModal(focusRuleId = null) {
    const modal = document.getElementById('rules-modal');
    if (!modal) return;

    const searchEl = document.getElementById('rules-modal-search');
    if (focusRuleId) {
      this.rulesModalCat = 'all';
      if (searchEl) searchEl.value = '';
      document.querySelectorAll('#rules-cat-tabs .rules-cat-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-cat') === 'all');
      });
    }

    this.renderRulesDictionary(focusRuleId);
    modal.classList.add('active');
    this.refreshIcons();

    if (focusRuleId) {
      setTimeout(() => {
        const target = document.getElementById(`dict-item-${focusRuleId}`);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 60);
    }
  }

  closeRulesModal() {
    document.getElementById('rules-modal')?.classList.remove('active');
  }

  renderRulesDictionary(highlightId = null) {
    const listEl = document.getElementById('rules-modal-list');
    if (!listEl) return;

    const catalog = this.getRulesCatalog();
    const searchVal = (document.getElementById('rules-modal-search')?.value || '').toLowerCase().trim();

    const entries = Object.entries(catalog).filter(([id, item]) => {
      if (this.rulesModalCat !== 'all' && item.category !== this.rulesModalCat) return false;
      if (searchVal) {
        const hay = `${id} ${item.category} ${item.title} ${item.summary}`.toLowerCase();
        if (!hay.includes(searchVal)) return false;
      }
      return true;
    });

    if (entries.length === 0) {
      listEl.innerHTML = `<p style="text-align:center; color:var(--text-muted); padding:2rem;">該当するルールが見つかりませんでした</p>`;
      return;
    }

    listEl.innerHTML = `<div class="rules-dict-list">
      ${entries
        .map(([id, item]) => {
          const badgeCls = this.getRuleBadgeClass(id);
          const isHl = highlightId === id ? 'highlighted' : '';
          return `
            <div class="rules-dict-item ${isHl}" id="dict-item-${this.escapeHtml(id)}">
              <div class="rules-dict-head">
                <span class="rule-badge ${badgeCls}">${this.escapeHtml(item.category)} ${this.escapeHtml(id)}</span>
                <span class="rules-dict-title">${this.escapeHtml(item.title)}</span>
              </div>
              <div class="rules-dict-summary">${this.escapeHtml(item.summary)}</div>
            </div>`;
        })
        .join('')}
    </div>`;
  }

  // --------------------------------------------------------
  // データ読み込み & 保存 (GitHub自動同期対応)
  // --------------------------------------------------------
  async loadData() {
    if (!this.remoteQuestionsMap) {
      this.remoteQuestionsMap = new Map();
    }

    try {
      const storedStatus = localStorage.getItem(STATUS_STORAGE_KEY);
      this.statusMap = storedStatus ? JSON.parse(storedStatus) : {};
    } catch (e) {
      this.statusMap = {};
    }

    let localQuestions = null;
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          localQuestions = parsed;
        }
      } catch (e) {
        console.warn('LocalStorage data parse failed:', e);
      }
    }

    try {
      const res = await fetch('questions.json?t=' + Date.now(), { cache: 'no-store' });
      if (res.ok) {
        const remoteData = await res.json();
        if (Array.isArray(remoteData) && remoteData.length > 0) {
          this.remoteQuestionsMap.clear();
          remoteData.forEach(rq => {
            if (rq && rq.id) {
              this.remoteQuestionsMap.set(rq.id, rq.updatedAt || rq.createdAt || '');
            }
          });

          if (!localQuestions) {
            this.questions = remoteData;
          } else {
            const remoteById = new Map();
            remoteData.forEach(rq => remoteById.set(rq.id, rq));

            const localOnlyNew = [];
            const mergedRemote = remoteData.map(rq => {
              const lq = localQuestions.find(item => item.id === rq.id);
              if (lq && new Date(lq.updatedAt || 0) > new Date(rq.updatedAt || 0)) {
                return lq;
              }
              return rq;
            });

            localQuestions.forEach(lq => {
              if (!remoteById.has(lq.id)) {
                localOnlyNew.push(lq);
              }
            });

            this.questions = [...localOnlyNew, ...mergedRemote];
          }
          this.saveQuestions(false);
          this.updateUnsyncedBanner();
          return;
        }
      }
    } catch (e) {
      console.warn('Fetch questions.json skipped or failed:', e);
    }

    if (localQuestions) {
      this.questions = localQuestions;
      this.updateUnsyncedBanner();
      return;
    }

    this.questions = [...FALLBACK_QUESTIONS];
    this.saveQuestions(false);
    this.updateUnsyncedBanner();
  }

  async reloadFromCloud() {
    try {
      this.showToast('🔄 最新の問題データを同期中...');
      await this.loadData();
      this.render();
      if (this.currentMode === 'admin') {
        this.renderAdminTable();
        this.updateAdminCount();
      }
      this.showToast(`☁️ 最新データを同期しました！（全 ${this.questions.length} 問）`);
    } catch (e) {
      this.showToast('⚠️ 同期に失敗しました');
    }
  }

  updateUnsyncedBanner() {
    const banner = document.getElementById('unsynced-alert-banner');
    const countEl = document.getElementById('unsynced-count');
    if (!banner || !countEl) return;

    if (!this.remoteQuestionsMap || this.remoteQuestionsMap.size === 0) {
      banner.style.display = 'none';
      return;
    }

    let unsynced = 0;
    for (const q of this.questions) {
      if (!q || !q.id) continue;
      if (!this.remoteQuestionsMap.has(q.id)) {
        unsynced++;
      } else {
        const remUpdated = this.remoteQuestionsMap.get(q.id);
        if (q.updatedAt && remUpdated && new Date(q.updatedAt) > new Date(remUpdated)) {
          unsynced++;
        }
      }
    }

    if (unsynced > 0) {
      countEl.textContent = String(unsynced);
      banner.style.display = 'flex';
      this.refreshIcons();
    } else {
      banner.style.display = 'none';
    }
  }

  saveQuestions(triggerAutoSync = false) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.questions));
    this.updateUnsyncedBanner();
    if (
      triggerAutoSync &&
      this.githubConfig?.autoSync &&
      this.githubConfig?.repo &&
      this.githubConfig?.token
    ) {
      this.pushToGitHub(true);
    }
  }

  saveStatus() {
    localStorage.setItem(STATUS_STORAGE_KEY, JSON.stringify(this.statusMap));
  }

  // --------------------------------------------------------
  // イベント登録
  // --------------------------------------------------------
  bindEvents() {
    document.querySelector('.logo-area')?.addEventListener('click', () => {
      this.navigateTo('view');
    });

    window.addEventListener('hashchange', () => this.handleHashChange());

    // ページ全体のルールバッジクリックを委任処理（辞典モーダルを開く）
    document.addEventListener('click', e => {
      const badge = e.target.closest('.rule-badge[data-rule-id]');
      if (badge) {
        e.stopPropagation();
        const ruleId = badge.getAttribute('data-rule-id');
        if (ruleId) this.openRulesModal(ruleId);
      }
    });

    // テーマ切り替え
    document.getElementById('btn-theme-toggle')?.addEventListener('click', () => this.toggleTheme());

    // ビュー / 管理モード切り替え
    document.getElementById('btn-toggle-view')?.addEventListener('click', () => this.toggleMode());

    // 84ルール辞典モーダル
    document.getElementById('btn-open-rules')?.addEventListener('click', () => this.openRulesModal());
    document.getElementById('btn-close-rules-modal')?.addEventListener('click', () => this.closeRulesModal());
    document.getElementById('rules-modal-backdrop')?.addEventListener('click', () => this.closeRulesModal());
    document.querySelectorAll('#rules-cat-tabs .rules-cat-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#rules-cat-tabs .rules-cat-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.rulesModalCat = btn.getAttribute('data-cat') || 'all';
        this.renderRulesDictionary();
      });
    });
    document.getElementById('rules-modal-search')?.addEventListener('input', () => {
      this.renderRulesDictionary();
    });

    // 検索 & フィルター
    const searchInput = document.getElementById('global-search');
    const clearBtn = document.getElementById('clear-search');
    searchInput.addEventListener('input', e => {
      clearBtn.style.display = e.target.value ? 'flex' : 'none';
      if (this.currentMode !== 'view') {
        this.setMode('view', false);
      }
      this.renderQuestionList();
    });
    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      clearBtn.style.display = 'none';
      this.renderQuestionList();
      searchInput.focus();
    });

    document.getElementById('filter-category')?.addEventListener('change', () => this.renderQuestionList());
    document.getElementById('filter-rule')?.addEventListener('change', () => this.renderQuestionList());
    document.getElementById('filter-difficulty')?.addEventListener('change', () => this.renderQuestionList());
    document.getElementById('filter-status')?.addEventListener('change', () => this.renderQuestionList());
    document.getElementById('sort-order')?.addEventListener('change', () => this.renderQuestionList());

    // 単問閲覧ページ内のボタン
    document.getElementById('btn-back-to-list')?.addEventListener('click', () => this.navigateTo('view'));
    document.getElementById('btn-back-to-list-bottom')?.addEventListener('click', () => this.navigateTo('view'));
    document.getElementById('btn-detail-random')?.addEventListener('click', () => this.openRandomQuestionPage());
    document.getElementById('btn-detail-toggle-all')?.addEventListener('click', () => this.toggleAllSectionsInDetail());
    document.getElementById('btn-detail-edit')?.addEventListener('click', () => {
      if (this.currentQuestionId) this.editQuestion(this.currentQuestionId);
    });

    // ヘッダーアクション
    document.getElementById('btn-open-chatgpt')?.addEventListener('click', () => {
      this.navigateTo('admin');
      this.setAdminTab('chatgpt-import');
    });
    document.getElementById('btn-sync-reload')?.addEventListener('click', () => this.reloadFromCloud());
    document.getElementById('btn-random')?.addEventListener('click', () => this.openRandomQuestionPage());

    // 未同期バナーボタン
    document.getElementById('btn-banner-export-upload')?.addEventListener('click', () => {
      this.exportGitHubJson();
      const repo = (this.githubConfig?.repo || 'acky-volley/english-archive').trim();
      const branch = (this.githubConfig?.branch || 'main').trim();
      window.open(`https://github.com/${repo}/upload/${branch}`, '_blank', 'noopener');
    });
    document.getElementById('btn-banner-open-sync')?.addEventListener('click', () => {
      this.navigateTo('admin');
      this.setAdminTab('data-transfer');
    });

    // 空状態からの追加ボタン
    document.getElementById('btn-empty-add')?.addEventListener('click', () => {
      this.navigateTo('admin');
      this.setAdminTab('chatgpt-import');
    });

    // 管理モードのタブ切り替え
    document.querySelectorAll('.admin-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        const tabName = tab.getAttribute('data-tab');
        this.setAdminTab(tabName);
      });
    });

    // 構文ツールバーボタン
    document.querySelectorAll('.btn-syntax').forEach(btn => {
      if (btn.id === 'btn-insert-image' || btn.id === 'btn-insert-pdf') return;
      btn.addEventListener('click', () => {
        const wrapBefore = btn.getAttribute('data-wrap-before');
        const wrapAfter = btn.getAttribute('data-wrap-after');
        const placeholder = btn.getAttribute('data-placeholder') || '';
        const insertText = btn.getAttribute('data-insert');
        if (wrapBefore !== null && wrapAfter !== null) {
          this.wrapOrInsertSnippet(wrapBefore, wrapAfter, placeholder);
        } else if (insertText) {
          this.insertSnippet(insertText);
        }
      });
    });

    // 画像挿入ボタン & ファイル選択
    const imgBtn = document.getElementById('btn-insert-image');
    const imgInput = document.getElementById('editor-image-input');
    if (imgBtn && imgInput) {
      imgBtn.addEventListener('click', () => imgInput.click());
      imgInput.addEventListener('change', async e => {
        if (e.target.files && e.target.files.length > 0) {
          await this.handleImageFilesInsert(e.target.files, this.lastActiveTextarea);
          e.target.value = '';
        }
      });
    }

    // エディタのリアルタイムプレビュー
    this.bindEditorPreview('form-problem', 'preview-problem', 'problem');
    this.bindEditorPreview('form-answer-list', 'preview-answer-list', 'plain');
    this.bindEditorPreview('form-explanations', 'preview-explanations', 'explanations');
    this.bindEditorPreview('form-structure', 'preview-structure', 'structure');
    this.bindEditorPreview('form-editor-memo', 'preview-editor-memo', 'plain');

    // フォーム送信 & キャンセル
    document.getElementById('question-form')?.addEventListener('submit', e => {
      e.preventDefault();
      this.handleFormSubmit();
    });

    document.getElementById('btn-cancel-edit')?.addEventListener('click', () => {
      const targetId = this.editingId;
      this.resetForm();
      if (targetId) {
        this.openQuestionDetail(targetId);
      } else {
        this.navigateTo('view');
      }
    });

    // データ管理ボタン群
    document.getElementById('btn-save-gh-config')?.addEventListener('click', () => this.saveGitHubConfig());
    document.getElementById('btn-push-gh')?.addEventListener('click', () => this.pushToGitHub(false));
    document.getElementById('btn-pull-gh')?.addEventListener('click', () => this.pullFromGitHub());
    document.getElementById('btn-export-github-json')?.addEventListener('click', () => this.exportGitHubJson());
    document.getElementById('btn-backup-export')?.addEventListener('click', () => this.exportBackup());
    document.getElementById('file-import-json')?.addEventListener('change', e => this.importBackup(e));
    document.getElementById('btn-reload-samples')?.addEventListener('click', () => this.reloadSamples());
    document.getElementById('btn-reset-all')?.addEventListener('click', () => this.resetAllData());

    // ChatGPT出力そのまま取り込みのイベント
    this.bindChatGptEvents();

    // PDFページ選択＆切り抜きピッカーのイベント
    this.bindPdfPickerEvents();
  }

  // --------------------------------------------------------
  // 画面遷移 & URLハッシュルーティング
  // --------------------------------------------------------
  handleHashChange() {
    this.stopSpeech();
    const hash = window.location.hash || '';
    if (hash.startsWith('#question/')) {
      const qId = decodeURIComponent(hash.replace('#question/', ''));
      this.openQuestionDetail(qId, false);
    } else if (hash === '#admin') {
      this.setMode('admin', false);
    } else {
      this.setMode('view', false);
    }
  }

  navigateTo(mode, questionId = null) {
    this.stopSpeech();
    if (mode === 'detail' && questionId) {
      const targetHash = `#question/${encodeURIComponent(questionId)}`;
      if (window.location.hash === targetHash) {
        this.openQuestionDetail(questionId, false);
      } else {
        window.location.hash = targetHash;
      }
    } else if (mode === 'admin') {
      if (window.location.hash === '#admin') {
        this.setMode('admin', false);
      } else {
        window.location.hash = '#admin';
      }
    } else {
      if (window.location.hash) {
        history.pushState('', document.title, window.location.pathname + window.location.search);
      }
      this.setMode('view', false);
    }
  }

  setMode(mode, updateHash = true) {
    if (updateHash) {
      this.navigateTo(mode, this.currentQuestionId);
      return;
    }

    this.stopSpeech();
    this.currentMode = mode;
    const viewSection = document.getElementById('view-mode');
    const detailSection = document.getElementById('detail-mode');
    const adminSection = document.getElementById('admin-mode');
    const modeIcon = document.getElementById('mode-icon');
    const modeText = document.getElementById('mode-text');

    viewSection?.classList.remove('active');
    detailSection?.classList.remove('active');
    adminSection?.classList.remove('active');

    if (mode === 'admin') {
      adminSection?.classList.add('active');
      modeIcon?.setAttribute('data-lucide', 'arrow-left');
      if (modeText) modeText.textContent = '一覧に戻る';
      this.renderAdminTable();
      this.updateAdminCount();
    } else if (mode === 'detail') {
      detailSection?.classList.add('active');
      modeIcon?.setAttribute('data-lucide', 'plus-circle');
      if (modeText) modeText.textContent = '追加・管理';
    } else {
      viewSection?.classList.add('active');
      modeIcon?.setAttribute('data-lucide', 'plus-circle');
      if (modeText) modeText.textContent = '追加・管理';
      this.render();
    }
    this.refreshIcons();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  toggleMode() {
    if (this.currentMode === 'admin') {
      this.navigateTo('view');
    } else {
      this.navigateTo('admin');
    }
  }

  setAdminTab(tabName) {
    document.querySelectorAll('.admin-tab').forEach(t => {
      t.classList.toggle('active', t.getAttribute('data-tab') === tabName);
    });
    document.querySelectorAll('.tab-pane').forEach(p => {
      p.classList.toggle('active', p.id === `tab-${tabName}`);
    });
    if (tabName === 'manage-list') {
      this.renderAdminTable();
    }
    this.refreshIcons();
  }

  // --------------------------------------------------------
  // 英語Markdown・プロンプト準拠構文マークアップ・ルールバッジ描画エンジン
  // --------------------------------------------------------
  applySyntaxMarkup(html, options = {}) {
    if (!html) return '';
    const {
      structureMode = false,
      enableRuleBadges = true,
      isAdviceField = false,
      isRuleField = false,
      highlightSentenceNumbers = false
    } = options;
    let out = html;

    // 1. コード・既存HTMLタグを一時保護しつつ処理
    const protectedBlocks = [];
    const protect = str => {
      const idx = protectedBlocks.length;
      protectedBlocks.push(str);
      return `%%PROTBLOCK${idx}%%`;
    };
    out = out.replace(/<(pre|code)\b[^>]*>[\s\S]*?<\/\1>/gi, m => protect(m));

    // 1.5 解説ページ（3-1 / 3-2）の行頭にある文章番号（A1, A2, B1, [A1], 【A1】, (1) 等）を
    //     コラムバッジや形容詞カッコに誤爆しない控えめな文番号タグへ保護変換
    if (highlightSentenceNumbers) {
      out = out.replace(
        /(^|<p>|<br\s*\/?>|<li>)(\s*)(?:<strong>)?(?:[【\[(（]([A-Z]{1,2}\d{1,2}(?:-[A-Z]?\d{1,2})?|\d{1,2}-\d{1,2}|\d{1,2})[】\])）][.:：]?(?:<\/strong>)?[.:：]?[\s　]*|([A-Z]{1,2}\d{1,2}(?:-[A-Z]?\d{1,2})?|\d{1,2}-\d{1,2})[.:：)）]?(?:<\/strong>)?[.:：)）]?[\s　]+|([①-⑳])(?:<\/strong>)?[\s　]*)/gm,
        (m, prefix, ws, bracketed, bareAlpha, circled) => {
          const label = bracketed || bareAlpha || circled;
          if (!label) return m;
          return `${prefix}${ws}${protect(`<span class="sent-num-tag">${label}</span>`)} `;
        }
      );
    }

    // 2. ルビ注釈 {note:英単語|意味}
    out = out.replace(/\{note:([^{}|]+)\|([^{}]+)\}/g, (_, word, note) => {
      return `<ruby class="syn-ruby">${word.trim()}<rt>${note.trim()}</rt></ruby>`;
    });

    // 3. 従来の {S:...} / {N:...} / {Adj:...} / {Adv:...} 記法（入れ子対応・完全互換）
    const synRegex = /\{((?:S|V|O|C|M)(?:'|&#39;)|O1|O2|S|V|O|C|M|N|Adj|Adv):([^{}]*)\}/g;
    let prev;
    let guard = 0;
    do {
      prev = out;
      out = out.replace(synRegex, (_, rawTag, content) => {
        const tag = rawTag.replace(/&#39;/g, "'");
        if (tag === 'N') {
          return `<span class="syn-clause syn-clause-n"><span class="syn-bracket">〈</span>${content}<span class="syn-bracket">〉</span></span>`;
        }
        if (tag === 'Adj') {
          return `<span class="syn-clause syn-clause-adj"><span class="syn-bracket">[</span>${content}<span class="syn-bracket">]</span></span>`;
        }
        if (tag === 'Adv') {
          return `<span class="syn-clause syn-clause-adv"><span class="syn-bracket">(</span>${content}<span class="syn-bracket">)</span></span>`;
        }
        const base = tag[0].toLowerCase();
        return `<span class="syn-unit syn-${base}"><span class="syn-tag">${tag}</span>${content}</span>`;
      });
      guard++;
    } while (out !== prev && guard < 12);

    // 4. steave 統一基準の文要素ピル: (S), (V), (O), (C), (M), (S'), (V'), (O'), (C'), (仮S), (真S), (O欠け) 等
    out = out.replace(
      /\((S'|V'|O'|C'|M'|S''|V''|O''|C''|S&#39;|V&#39;|O&#39;|C&#39;|M&#39;|O1|O2|O₁|O₂|S|V|O|C|M|仮S|真S|仮O|真O|O欠け|S欠け|S→M'?|O→S'?|C→V'?)\)/g,
      (_, rawLabel) => {
        const label = rawLabel.replace(/&#39;/g, "'");
        let cls = 'svoc-meta';
        if (/^(?:S|仮S|真S)/.test(label)) cls = 'svoc-s';
        else if (/^V/.test(label)) cls = 'svoc-v';
        else if (/^(?:O|仮O|真O)/.test(label) && !label.includes('欠け')) cls = 'svoc-o';
        else if (/^C/.test(label)) cls = 'svoc-c';
        else if (/^M/.test(label)) cls = 'svoc-m';
        return protect(`<span class="svoc-pill ${cls}">${label}</span>`);
      }
    );

    // 5. steave 統一基準のカッコ色分け: 名詞 〈 〉 / 形容詞 [ ] / 副詞 ( )
    // 名詞 〈...〉 は解説全体で色分け（入れ子対応）
    guard = 0;
    do {
      prev = out;
      out = out.replace(/〈([^〈〉\n]+)〉/g, (_, inner) => {
        return `<span class="syn-clause syn-clause-n"><span class="syn-bracket">〈</span>${inner}<span class="syn-bracket">〉</span></span>`;
      });
      guard++;
    } while (out !== prev && guard < 8);

    // 構造確認・構造を取るモードでは、形容詞 [ ] と英語の副詞 ( ) も色分け
    if (structureMode) {
      // 形容詞 [ ... ] （数字のみの [1] や文番号 [A1]/[B2]/[P1-1] は除外）
      guard = 0;
      do {
        prev = out;
        out = out.replace(/\[([^\[\]\n]*[A-Za-z][^\[\]\n]*)\]/g, (match, inner) => {
          if (/^[A-Z]{1,2}\d{1,2}(?:-\d{1,2})?$/.test(inner.trim())) return match;
          return `<span class="syn-clause syn-clause-adj"><span class="syn-bracket">[</span>${inner}<span class="syn-bracket">]</span></span>`;
        });
        guard++;
      } while (out !== prev && guard < 8);

      // 副詞 ( ... ) （英語を含む副詞句・副詞節のみ対象。日本語注釈や文番号 (1)/(A1) は除外）
      guard = 0;
      do {
        prev = out;
        out = out.replace(/\(([^()\n]*[A-Za-z]{2,}[^()\n]*)\)/g, (match, inner) => {
          if (/^[A-Z]{1,2}\d{1,2}(?:-\d{1,2})?$/.test(inner.trim())) return match;
          // 既に日本語が主体なら単なる注釈カッコとみなしてスキップ
          const jpCount = (inner.match(/[\u3040-\u30FF\u4E00-\u9FFF]/g) || []).length;
          const enCount = (inner.match(/[A-Za-z]/g) || []).length;
          if (jpCount > enCount) return match;
          return `<span class="syn-clause syn-clause-adv"><span class="syn-bracket">(</span>${inner}<span class="syn-bracket">)</span></span>`;
        });
        guard++;
      } while (out !== prev && guard < 8);
    }

    // 6. 3層ルールバッジの自動ハイライト（クリックで84ルール辞典が開く）
    if (enableRuleBadges) {
      const catalog = this.getRulesCatalog();

      // HTMLタグの中身を壊さないよう、タグ同士の間のテキストノード部分のみ置換し、
      // 生成した <button> は protect() で保護してパターンB/Cによる二重置換を完全防止する
      out = out.replace(/(^|>)([^<]+)(?=<|$)/g, (_, prefix, textNode) => {
        let t = textNode;

        // パターンA: 「読解 R22｜対比をつかむ」「解法 R57｜設問文の求める焦点（main purpose）を正確に把握する」形式
        const patternA = isRuleField
          ? /(読解|解法|構文)\s*(R(?:\d{1,2}))(?:\s*[｜|]\s*([^\n<]+))?/g
          : /(読解|解法|構文)\s*(R(?:\d{1,2}))(?:\s*[｜|]\s*((?:[^（()\n。、）」\]]|（[^）\n]*）|\([^)\n]*\)){1,48}))?/g;

        t = t.replace(patternA, (m, cat, ruleId, shortLabel) => {
          const num = parseInt(ruleId.slice(1), 10);
          if (num < 1 || num > 84) return m;
          const cls = this.getRuleBadgeClass(ruleId);
          const label = shortLabel ? `${cat} ${ruleId}｜${shortLabel.trim()}` : `${cat} ${ruleId}`;
          return protect(`<button type="button" class="rule-badge ${cls}" data-rule-id="${ruleId}">${label}</button>`);
        });

        // パターンB: 単独の R1〜R84（直前に読解/解法/構文がないもの）
        t = t.replace(/(?<![A-Za-z0-9])(R(?:[1-9]|[1-7]\d|8[0-4]))(?![0-9])/g, (m, ruleId) => {
          const cls = this.getRuleBadgeClass(ruleId);
          return protect(`<button type="button" class="rule-badge ${cls}" data-rule-id="${ruleId}">${ruleId}</button>`);
        });

        // パターンC: コラム記号 A1〜A15 / G1〜G16 / V1〜V3
        // 文章番号の A1/A2 等に誤爆しないよう、①「＋αのアドバイス」内、②後ろに｜がある形、③直前に「コラム」がある形のみ対象
        if (isAdviceField) {
          t = t.replace(
            /(^|[\s（(｜|：:・、])((?:A(?:1[0-5]|[1-9])|G(?:1[0-6]|[1-9])|V[1-3]))(?=$|[\s｜|：:）)、。・])/g,
            (m, lead, colId) => {
              const info = catalog[colId];
              if (!info) return m;
              return `${lead}${protect(`<button type="button" class="rule-badge rule-badge-column" data-rule-id="${colId}">${colId}</button>`)}`;
            }
          );
        } else {
          t = t.replace(
            /(コラム\s*)?((?:A(?:1[0-5]|[1-9])|G(?:1[0-6]|[1-9])|V[1-3]))(?=\s*[｜|])|(コラム\s*)((?:A(?:1[0-5]|[1-9])|G(?:1[0-6]|[1-9])|V[1-3]))(?=$|[\s：:）)、。・])/g,
            (m, c1, id1, c2, id2) => {
              const colId = id1 || id2;
              const lead = c1 || c2 || '';
              const info = catalog[colId];
              if (!info) return m;
              return `${lead}${protect(`<button type="button" class="rule-badge rule-badge-column" data-rule-id="${colId}">${colId}</button>`)}`;
            }
          );
        }

        return prefix + t;
      });
    }

    // 7. 蛍光ペンハイライト ==...== & スラッシュ //
    out = out.replace(/==([^=\n][^\n]*?[^=\n]|[^=\n])==/g, '<mark class="syn-highlight">$1</mark>');
    out = out.replace(/(^|[\s>])\/\/(?=[\s<]|$)/g, '$1<span class="syn-slash">/</span>');

    // 8. 保護ブロック復元（ネスト対応）
    for (let pass = 0; pass < 6 && /%%PROTBLOCK\d+%%/.test(out); pass++) {
      out = out.replace(/%%PROTBLOCK(\d+)%%/g, (_, idx) => protectedBlocks[Number(idx)] || '');
    }

    return out;
  }

  renderEnglishMarkdown(text, targetEl, options = {}) {
    if (!targetEl) return;
    if (!text || !text.trim()) {
      targetEl.innerHTML = '';
      return;
    }

    let processed = text.replace(/\r\n?/g, '\n');

    // 1. 英文パッセージブロック (```passage ... ```) を抽出
    const passageTokens = [];
    processed = processed.replace(/```passage[ \t]*\n([\s\S]*?)```/gi, (_, body) => {
      const id = passageTokens.length;
      passageTokens.push(body.trim());
      return `\n\n%%PASSAGETOKEN${id}%%\n\n`;
    });

    // 2. 語彙リストブロック (```vocab ... ```) を抽出
    const vocabTokens = [];
    processed = processed.replace(/```vocab[ \t]*\n([\s\S]*?)```/gi, (_, body) => {
      const id = vocabTokens.length;
      vocabTokens.push(body.trim());
      return `\n\n%%VOCABTOKEN${id}%%\n\n`;
    });

    // 2.5 問題本文エリアで ```passage 外に直接貼られた英文行の英字文章番号 (A1, A2, B1 等) も省略
    //     ※設問・選択肢の (1) や 1. は消さないよう英字付き文章番号＋英文行のみ対象
    if (options.stripPassageSentenceNumbers) {
      processed = processed
        .split('\n')
        .map(line => {
          const m = line.match(
            /^(\s*)(?:[-*•・]\s*)?\*{0,2}(?:[【\[(（][A-Z]{1,2}\d{1,2}(?:-[A-Z]?\d{1,2})?[】\])）][.:：]?\*{0,2}[.:：]?[\s　]*|[A-Z]{1,2}\d{1,2}(?:-[A-Z]?\d{1,2})?[.:：)）]?\*{0,2}[.:：)）]?[\s　]+)(.+)$/
          );
          if (!m) return line;
          const rest = m[2];
          const latin = (rest.match(/[A-Za-z]/g) || []).length;
          const jp = (rest.match(/[\u3040-\u30FF\u4E00-\u9FFF]/g) || []).length;
          if (latin >= 2 && latin > jp * 2) {
            return m[1] + this.stripInlineSentenceMarkers(rest);
          }
          return line;
        })
        .join('\n');
    }

    // 3. Marked.js で Markdown → HTML
    let html = window.marked
      ? marked.parse(processed, { breaks: true, gfm: true })
      : this.escapeHtml(processed).replace(/\n/g, '<br>');

    // 4. 構文マークアップ＆ルールバッジ適用
    const isIndexPreview = targetEl.classList.contains('index-card-preview');
    html = this.applySyntaxMarkup(html, {
      structureMode: Boolean(options.structureMode),
      enableRuleBadges: !isIndexPreview && options.enableRuleBadges !== false,
      isAdviceField: Boolean(options.isAdviceField),
      isRuleField: Boolean(options.isRuleField),
      highlightSentenceNumbers: Boolean(options.highlightSentenceNumbers)
    });

    // 5. パッセージ・語彙トークンをコンテナに置換
    html = html.replace(/(?:<p>\s*)?%%PASSAGETOKEN(\d+)%%(?:\s*<\/p>)?/g, (_, idxStr) => {
      return `<div class="passage-mount" data-passage-idx="${idxStr}"></div>`;
    });
    html = html.replace(/(?:<p>\s*)?%%VOCABTOKEN(\d+)%%(?:\s*<\/p>)?/g, (_, idxStr) => {
      return `<div class="vocab-mount" data-vocab-idx="${idxStr}"></div>`;
    });

    targetEl.innerHTML = html;

    // 6. パッセージウィジェットをマウント
    targetEl.querySelectorAll('.passage-mount[data-passage-idx]').forEach(mountEl => {
      const idx = Number(mountEl.getAttribute('data-passage-idx'));
      const rawPassage = passageTokens[idx];
      if (rawPassage === undefined) return;

      // 問題本文エリアでは A1/A2/(1) 等の文章番号を省略して自然な英文パッセージとして表示
      const displayPassage = options.stripPassageSentenceNumbers
        ? this.stripSentenceNumbersFromPassage(rawPassage)
        : rawPassage;

      const block = document.createElement('div');
      block.className = 'passage-block';

      const passageHtml = this.applySyntaxMarkup(
        window.marked ? marked.parse(displayPassage, { breaks: true, gfm: true }) : this.escapeHtml(displayPassage),
        { structureMode: Boolean(options.structureMode), enableRuleBadges: false }
      );

      block.innerHTML = `
        <div class="passage-header">
          <span class="passage-label"><i data-lucide="book-open"></i> English Passage</span>
          ${
            !isIndexPreview
              ? `<button type="button" class="btn-passage-speak" title="この英文を音声読み上げ">
                  <i data-lucide="volume-2"></i> <span class="tts-label">読み上げ</span>
                </button>`
              : ''
          }
        </div>
        <div class="passage-body">${passageHtml}</div>
      `;

      const speakBtn = block.querySelector('.btn-passage-speak');
      if (speakBtn) {
        speakBtn.addEventListener('click', e => {
          e.stopPropagation();
          this.speakEnglish(displayPassage, speakBtn);
        });
      }

      mountEl.replaceWith(block);
    });

    // 7. 語彙リストウィジェットをマウント
    targetEl.querySelectorAll('.vocab-mount[data-vocab-idx]').forEach(mountEl => {
      const idx = Number(mountEl.getAttribute('data-vocab-idx'));
      const rawVocab = vocabTokens[idx];
      if (rawVocab === undefined) return;

      const rows = rawVocab
        .split('\n')
        .map(line => line.trim())
        .filter(Boolean)
        .map(line => {
          const sepMatch = line.match(/^(.*?)\s*(?:\||｜|：|:)\s*(.*)$/);
          if (sepMatch) return { term: sepMatch[1].trim(), meaning: sepMatch[2].trim() };
          return { term: line, meaning: '' };
        });

      const card = document.createElement('div');
      card.className = 'vocab-card';
      card.innerHTML = `
        <div class="vocab-card-header">
          <span class="vocab-card-title"><i data-lucide="bookmark-check"></i> 重要語彙・表現 (${rows.length})</span>
          <button type="button" class="btn-vocab-mask">意味を隠す</button>
        </div>
        <div class="vocab-list">
          ${rows
            .map(
              r => `
            <div class="vocab-row">
              <button type="button" class="btn-vocab-speak" data-term="${this.escapeHtml(r.term)}" title="発音を聴く">
                <i data-lucide="volume-2"></i>
              </button>
              <span class="vocab-term">${this.escapeHtml(r.term)}</span>
              <span class="vocab-meaning">${this.escapeHtml(r.meaning)}</span>
            </div>`
            )
            .join('')}
        </div>
      `;

      const maskBtn = card.querySelector('.btn-vocab-mask');
      maskBtn.addEventListener('click', e => {
        e.stopPropagation();
        const isMasked = card.classList.toggle('is-masked');
        maskBtn.classList.toggle('masked', isMasked);
        maskBtn.textContent = isMasked ? 'すべて表示' : '意味を隠す';
        if (!isMasked) {
          card.querySelectorAll('.vocab-meaning.revealed').forEach(el => el.classList.remove('revealed'));
        }
      });

      card.querySelectorAll('.vocab-meaning').forEach(el => {
        el.addEventListener('click', e => {
          if (!card.classList.contains('is-masked')) return;
          e.stopPropagation();
          el.classList.toggle('revealed');
        });
      });

      card.querySelectorAll('.btn-vocab-speak').forEach(btn => {
        btn.addEventListener('click', e => {
          e.stopPropagation();
          this.speakEnglish(btn.getAttribute('data-term') || '', btn);
        });
      });

      mountEl.replaceWith(card);
    });

    // 8. 画像の解決・ライトボックス
    this.enhanceRenderedImages(targetEl);
    this.refreshIcons();
  }

  // --------------------------------------------------------
  // 2. 設問解説の参考書カード分割レンダラー (問1, 問2...)
  // --------------------------------------------------------
  parseQuestionExplanationBlocks(rawText) {
    if (!rawText || !rawText.trim()) return [];
    const lines = rawText.replace(/\r\n?/g, '\n').split('\n');
    const blocks = [];
    let current = null;

    // #### 問1 ［内容一致］ / ### 問2（下線部和訳） 等を検出
    const qHeaderRegex = /^(?:#{2,5}\s+|\*\*)?(問\s*[0-9０-９A-Za-z]+)(?:[\s　]*(?:[［\[（(]([^］\]）)]+)[］\]）)]|(.+)))?\**\s*$/;

    for (const line of lines) {
      const m = line.trim().match(qHeaderRegex);
      if (m && (/^#{2,5}\s/.test(line.trim()) || /^\*\*問/.test(line.trim()) || /^問\s*[0-9０-９]+[\s　]+[［\[（(]/.test(line.trim()))) {
        if (current) blocks.push(current);
        current = {
          numLabel: m[1].replace(/\s+/g, ''),
          typeLabel: (m[2] || m[3] || '').replace(/\*\*/g, '').trim(),
          bodyLines: []
        };
      } else if (current) {
        current.bodyLines.push(line);
      } else if (line.trim()) {
        // 問ヘッダーより前の前置きテキスト
        if (!blocks.length && !current) {
          current = { numLabel: '', typeLabel: '', bodyLines: [line] };
        }
      }
    }
    if (current) blocks.push(current);
    return blocks.filter(b => b.numLabel || b.bodyLines.join('').trim());
  }

  parseExplanationFields(bodyText) {
    const fieldDefs = [
      { key: 'answer', label: '答え', cls: 'field-answer', regex: /^\*{0,2}答え\*{0,2}\s*[：:]\s*(.*)$/ },
      { key: 'rule', label: '主ルール', cls: 'field-rule', regex: /^\*{0,2}主ルール\*{0,2}\s*[：:]\s*(.*)$/ },
      { key: 'evidence', label: '根拠', cls: 'field-evidence', regex: /^\*{0,2}根拠\*{0,2}\s*[：:]\s*(.*)$/ },
      { key: 'method', label: '解き方', cls: 'field-method', regex: /^\*{0,2}解き方\*{0,2}\s*[：:]\s*(.*)$/ },
      { key: 'choices', label: '選択肢を切る', cls: 'field-choices', regex: /^\*{0,2}選択肢を切る\*{0,2}\s*[：:]\s*(.*)$/ },
      { key: 'structure', label: '構造を取る', cls: 'field-structure', regex: /^\*{0,2}構造を取る\*{0,2}\s*[：:]\s*(.*)$/ },
      { key: 'advice', label: '＋αのアドバイス', cls: 'field-advice', regex: /^\*{0,2}[＋+]αのアドバイス(?:（[^）]*）)?\*{0,2}\s*[：:]\s*(.*)$/ }
    ];

    const lines = bodyText.replace(/\r\n?/g, '\n').split('\n');
    const fields = [];
    let current = null;

    for (const line of lines) {
      const trimmed = line.trim();
      let matchedDef = null;
      let restText = '';
      for (const def of fieldDefs) {
        const m = trimmed.match(def.regex);
        if (m) {
          matchedDef = def;
          restText = m[1] || '';
          break;
        }
      }

      if (matchedDef) {
        if (current) fields.push(current);
        current = {
          ...matchedDef,
          lines: restText ? [restText] : []
        };
      } else if (current) {
        current.lines.push(line);
      } else if (trimmed) {
        current = { key: 'free', label: '', cls: '', lines: [line] };
      }
    }
    if (current) fields.push(current);
    return fields;
  }

  renderExplanationsSection(rawText, targetEl) {
    if (!targetEl) return;
    if (!rawText || !rawText.trim()) {
      targetEl.innerHTML = '';
      return;
    }

    const blocks = this.parseQuestionExplanationBlocks(rawText);
    const hasStructuredQuestions = blocks.some(b => b.numLabel);

    if (!hasStructuredQuestions) {
      this.renderEnglishMarkdown(rawText, targetEl);
      return;
    }

    targetEl.innerHTML = '';

    // 複数問ある場合は一括開閉ツールバー
    const qBlocks = blocks.filter(b => b.numLabel);
    if (qBlocks.length >= 2) {
      const toolbar = document.createElement('div');
      toolbar.className = 'explanations-toolbar';
      toolbar.innerHTML = `
        <span style="font-size:0.82rem; color:var(--text-secondary); font-weight:600;">全 ${qBlocks.length} 問の設問解説</span>
        <div style="display:flex; gap:0.4rem;">
          <button type="button" class="btn btn-sm btn-subtle btn-exp-open-all">すべて展開</button>
          <button type="button" class="btn btn-sm btn-subtle btn-exp-close-all">すべて折りたたむ</button>
        </div>
      `;
      toolbar.querySelector('.btn-exp-open-all').addEventListener('click', () => {
        targetEl.querySelectorAll('.q-item-card').forEach(c => c.classList.add('open'));
      });
      toolbar.querySelector('.btn-exp-close-all').addEventListener('click', () => {
        targetEl.querySelectorAll('.q-item-card').forEach(c => c.classList.remove('open'));
      });
      targetEl.appendChild(toolbar);
    }

    const listWrap = document.createElement('div');
    listWrap.className = 'q-item-cards';

    blocks.forEach(block => {
      if (!block.numLabel) {
        const freeDiv = document.createElement('div');
        freeDiv.className = 'english-render-target';
        this.renderEnglishMarkdown(block.bodyLines.join('\n'), freeDiv);
        listWrap.appendChild(freeDiv);
        return;
      }

      const bodyText = block.bodyLines.join('\n').trim();
      const fields = this.parseExplanationFields(bodyText);
      const ruleField = fields.find(f => f.key === 'rule');
      const headerRuleIds = ruleField ? this.extractRuleIds(ruleField.lines.join(' ')) : [];

      const card = document.createElement('div');
      card.className = 'q-item-card open';

      const rulePillsHtml = headerRuleIds
        .slice(0, 2)
        .map(rid => {
          const info = this.getRulesCatalog()[rid];
          const cls = this.getRuleBadgeClass(rid);
          const lbl = info ? `${info.category} ${rid}` : rid;
          return `<button type="button" class="rule-badge ${cls}" data-rule-id="${rid}">${lbl}</button>`;
        })
        .join('');

      card.innerHTML = `
        <div class="q-item-header">
          <div class="q-item-header-left">
            <span class="q-item-num">${this.escapeHtml(block.numLabel)}</span>
            ${block.typeLabel ? `<span class="q-item-type">${this.escapeHtml(block.typeLabel)}</span>` : ''}
            ${rulePillsHtml}
          </div>
          <i data-lucide="chevron-down" class="q-item-arrow"></i>
        </div>
        <div class="q-item-body"></div>
      `;

      card.querySelector('.q-item-header').addEventListener('click', e => {
        if (e.target.closest('.rule-badge')) return;
        card.classList.toggle('open');
      });

      const bodyEl = card.querySelector('.q-item-body');
      const hasNamedFields = fields.some(f => f.key !== 'free');

      if (!hasNamedFields) {
        this.renderEnglishMarkdown(bodyText, bodyEl);
      } else {
        const fieldList = document.createElement('div');
        fieldList.className = 'q-field-list';

        fields.forEach(f => {
          const contentStr = f.lines.join('\n').trim();
          if (!contentStr) return;

          const row = document.createElement('div');
          row.className = `q-field-row ${f.cls}`;
          row.innerHTML = `
            ${f.label ? `<div class="q-field-label">${this.escapeHtml(f.label)}</div>` : ''}
            <div class="q-field-content english-render-target"></div>
          `;
          this.renderEnglishMarkdown(contentStr, row.querySelector('.q-field-content'), {
            structureMode: f.key === 'structure',
            isAdviceField: f.key === 'advice',
            isRuleField: f.key === 'rule'
          });
          fieldList.appendChild(row);
        });

        bodyEl.appendChild(fieldList);
      }

      listWrap.appendChild(card);
    });

    targetEl.appendChild(listWrap);
    this.refreshIcons();
  }

  // --------------------------------------------------------
  // 3. 全訳・文構造の分析・構文解説ページ レンダラー (3-1 / 3-2)
  // --------------------------------------------------------
  splitStructureSubsections(rawText) {
    if (!rawText || !rawText.trim()) return { transcription: '', analysis: '', raw: '' };
    const text = rawText.replace(/\r\n?/g, '\n');

    const m31 = text.match(/(?:^|\n)[ \t]*(?:[-*•]\s*|#{2,5}\s*)?\*{0,2}3-1[\.．]?\s*本文文字起こし[^\n]*/i);
    const m32 = text.match(/(?:^|\n)[ \t]*(?:[-*•]\s*|#{2,5}\s*)?\*{0,2}3-2[\.．]?\s*構造確認[^\n]*/i);

    if (!m31 && !m32) {
      return { transcription: '', analysis: '', raw: text };
    }

    let transcription = '';
    let analysis = '';

    if (m31 && m32) {
      const idx31 = m31.index;
      const idx32 = m32.index;
      if (idx31 < idx32) {
        transcription = text.slice(idx31 + m31[0].length, idx32).trim();
        analysis = text.slice(idx32 + m32[0].length).trim();
      } else {
        analysis = text.slice(idx32 + m32[0].length, idx31).trim();
        transcription = text.slice(idx31 + m31[0].length).trim();
      }
    } else if (m31) {
      transcription = text.slice(m31.index + m31[0].length).trim();
    } else if (m32) {
      analysis = text.slice(m32.index + m32[0].length).trim();
    }

    // 先頭にコロンが残っている場合は除去
    transcription = transcription.replace(/^[：:]\s*/, '');
    analysis = analysis.replace(/^[：:]\s*/, '');

    return { transcription, analysis, raw: text };
  }

  renderStructureSection(rawText, targetEl) {
    if (!targetEl) return;
    if (!rawText || !rawText.trim()) {
      targetEl.innerHTML = '';
      return;
    }

    const { transcription, analysis } = this.splitStructureSubsections(rawText);
    if (!transcription && !analysis) {
      // 3-1 / 3-2 見出しがない場合は全体を構造確認モードで描画
      this.renderEnglishMarkdown(rawText, targetEl, { structureMode: true });
      return;
    }

    targetEl.innerHTML = '';

    // 3-1. 本文文字起こし（英文＆全訳）
    if (transcription) {
      const englishOnly = this.extractEnglishLinesFromText(transcription);
      const sub1 = document.createElement('div');
      sub1.className = 'structure-subcard';
      sub1.innerHTML = `
        <div class="structure-subcard-header">
          <span>📖 3-1. 本文文字起こし（英文・全訳）</span>
          ${
            englishOnly
              ? `<button type="button" class="btn-passage-speak btn-sub-speak">
                  <i data-lucide="volume-2"></i> <span class="tts-label">英文を読み上げ</span>
                </button>`
              : ''
          }
        </div>
        <div class="structure-subcard-body english-render-target"></div>
      `;
      this.renderEnglishMarkdown(transcription, sub1.querySelector('.structure-subcard-body'), {
        structureMode: false,
        highlightSentenceNumbers: true
      });
      const speakBtn = sub1.querySelector('.btn-sub-speak');
      if (speakBtn && englishOnly) {
        speakBtn.addEventListener('click', () => this.speakEnglish(englishOnly, speakBtn));
      }
      targetEl.appendChild(sub1);
    }

    // 3-2. 構造確認（カッコ＆SVOC自動ハイライト）
    if (analysis) {
      const sub2 = document.createElement('div');
      sub2.className = 'structure-subcard';
      sub2.innerHTML = `
        <div class="structure-subcard-header">
          <span>🧩 3-2. 構造確認（SVOC・句/節カッコ色分け）</span>
        </div>
        <div class="structure-subcard-body">
          <div class="syntax-legend-bar">
            <span class="legend-chip"><span class="svoc-pill svoc-s">S</span>主語</span>
            <span class="legend-chip"><span class="svoc-pill svoc-v">V</span>動詞</span>
            <span class="legend-chip"><span class="svoc-pill svoc-o">O</span>目的語</span>
            <span class="legend-chip"><span class="svoc-pill svoc-c">C</span>補語</span>
            <span class="legend-chip"><span class="syn-clause syn-clause-n"><span class="syn-bracket">〈</span>名詞<span class="syn-bracket">〉</span></span></span>
            <span class="legend-chip"><span class="syn-clause syn-clause-adj"><span class="syn-bracket">[</span>形容詞<span class="syn-bracket">]</span></span></span>
            <span class="legend-chip"><span class="syn-clause syn-clause-adv"><span class="syn-bracket">(</span>副詞<span class="syn-bracket">)</span></span></span>
          </div>
          <div class="structure-analysis-body english-render-target"></div>
        </div>
      `;
      this.renderEnglishMarkdown(analysis, sub2.querySelector('.structure-analysis-body'), {
        structureMode: true,
        highlightSentenceNumbers: true
      });
      targetEl.appendChild(sub2);
    }

    this.refreshIcons();
  }

  // --------------------------------------------------------
  // 文章番号（A1, A2, B1, [A1], (1) 等）の解析・除去・段落整形ヘルパー
  // --------------------------------------------------------
  parseLeadingSentenceMarker(line) {
    if (!line) return { hasMarker: false, group: null, text: '' };
    const trimmed = line.trim();

    // パターン1a: 括弧付きの英字＋数字の文章番号 ([A1], (A1), 【A1】, **[A1].** 等 ※直後スペース有無どちらでも可)
    const bracketAlphaRegex =
      /^(?:[-*•・]\s*)?\*{0,2}[【\[(（]([A-Z]{1,2}\d{1,2}(?:-[A-Z]?\d{1,2})?)[】\])）][.:：]?\*{0,2}[.:：]?[\s　]*(.+)$/;
    const mBracketAlpha = trimmed.match(bracketAlphaRegex);
    if (mBracketAlpha) {
      const code = mBracketAlpha[1];
      const rest = mBracketAlpha[2].trim();
      const group = code.includes('-') ? code.split('-')[0] : (code.match(/^([A-Z]{1,2})\d+$/) || [])[1] || null;
      return { hasMarker: true, group, marker: code, text: rest };
    }

    // パターン1b: 裸の英字＋数字の文章番号 (A1, A2, B1, P1-1, **A1**, **B2.**, A1., A1:, A1： 等)
    const bareAlphaRegex =
      /^(?:[-*•・]\s*)?\*{0,2}([A-Z]{1,2}\d{1,2}(?:-[A-Z]?\d{1,2})?)[.:：)）]?\*{0,2}(?:[.:：)）\s　]+)(.+)$/;
    const mAlpha = trimmed.match(bareAlphaRegex);
    if (mAlpha) {
      const code = mAlpha[1];
      const rest = mAlpha[2].trim();
      const group = code.includes('-') ? code.split('-')[0] : (code.match(/^([A-Z]{1,2})\d+$/) || [])[1] || null;
      return { hasMarker: true, group, marker: code, text: rest };
    }

    // パターン2: 数字ベースの文章番号 (1-1, (1), [1], 【1】, ①, 1., **1.** 等)
    const numRegex =
      /^(?:[-*•・]\s*)?\*{0,2}(?:[【\[(（]?(\d{1,2}-\d{1,2})[】\])）]?[.:：]?\*{0,2}[.:：]?[\s　]+|[【\[(（](\d{1,2})[】\])）][.:：]?\*{0,2}[.:：]?[\s　]*|([①-⑳])\*{0,2}[\s　]*|(\d{1,2})[.)．]\*{0,2}[\s　]+)(.+)$/;
    const mNum = trimmed.match(numRegex);
    if (mNum) {
      const hyph = mNum[1];
      const rest = mNum[5].trim();
      const group = hyph ? hyph.split('-')[0] : null;
      return { hasMarker: true, group, marker: hyph || mNum[2] || mNum[3] || mNum[4], text: rest };
    }

    return { hasMarker: false, group: null, text: trimmed };
  }

  // 文中にインラインで挟まった文章番号（例: "...truth. A2 Viewed from..." / "...truth. **A2.** Viewed..." / "...truth. (2) Viewed..."）を除去
  stripInlineSentenceMarkers(text) {
    if (!text) return '';
    return text.replace(
      /([.?!]["'”’）)]?[\s　]+)(?:\*{0,2}(?:[【\[(（][A-Z]{1,2}\d{1,2}(?:-[A-Z]?\d{1,2})?[】\])）][.:：]?\*{0,2}[.:：]?[\s　]*|[A-Z]{1,2}\d{1,2}(?:-[A-Z]?\d{1,2})?[.:：)）]?\*{0,2}[.:：)）]?[\s　]+|[【\[(（]\d{1,2}[】\])）]\*{0,2}[\s　]*|[①-⑳]\*{0,2}[\s　]*))(?=[A-Z"'“‘(〈\[<*])/g,
      '$1'
    );
  }

  // パッセージ全体から文章番号（A1, A2, B1, (1) 等）を除去し、段落記号の切り替わりで自然に整形
  stripSentenceNumbersFromPassage(passageText) {
    if (!passageText || !passageText.trim()) return '';
    const rawLines = passageText.replace(/\r\n?/g, '\n').split('\n');

    const paragraphs = [];
    let currentBuf = [];
    let currentGroup = null;
    let sawAnyMarker = false;

    const flush = () => {
      if (currentBuf.length > 0) {
        paragraphs.push(currentBuf.join(' '));
        currentBuf = [];
      }
    };

    for (const rawLine of rawLines) {
      const trimmed = rawLine.trim();
      if (!trimmed) {
        flush();
        currentGroup = null;
        continue;
      }

      // 段落見出し行のみ（例: "Paragraph 1", "【第1段落】", "### A", "[A]"）は段落区切りとして扱う
      if (
        /^(?:#{1,5}\s*)?(?:Paragraph\s*\d+|Para\.?\s*\d+|【?第?\d+段落】?|\[[A-Z]\]|【[A-Z]】|[A-Z]\s*段落)[：:]?$/i.test(
          trimmed
        )
      ) {
        flush();
        currentGroup = null;
        continue;
      }

      const parsed = this.parseLeadingSentenceMarker(trimmed);
      const cleanedText = this.stripInlineSentenceMarkers(parsed.text);
      if (!cleanedText) continue;

      if (parsed.hasMarker) {
        sawAnyMarker = true;
        if (parsed.group && currentGroup && parsed.group !== currentGroup) {
          flush();
        }
        if (parsed.group) {
          currentGroup = parsed.group;
        }
        currentBuf.push(cleanedText);
      } else {
        if (sawAnyMarker && currentBuf.length > 0) {
          // 既に文章番号付きでまとめ中なら、空行がない限り同じ段落に続ける
          currentBuf.push(cleanedText);
        } else {
          // 文章番号が一切ない通常テキストは元の行区切りを維持
          flush();
          paragraphs.push(cleanedText);
        }
      }
    }
    flush();

    return paragraphs.join('\n\n');
  }

  // 3-1. 本文文字起こし 等から英文だけを抜き出し、文章番号（A1, A2, (1) 等）を省略して段落整形
  extractEnglishLinesFromText(text) {
    if (!text) return '';
    const rawLines = text.replace(/\r\n?/g, '\n').split('\n');

    const paragraphs = [];
    let currentBuf = [];
    let currentGroup = null;
    let sawGapSinceLastEn = false;

    const flush = () => {
      if (currentBuf.length > 0) {
        paragraphs.push(currentBuf.join(' '));
        currentBuf = [];
      }
    };

    for (const rawLine of rawLines) {
      const line = rawLine.trim();
      if (!line) {
        // 段落グループ (A/B等) がない形式では空行を段落区切り候補として記録
        sawGapSinceLastEn = true;
        continue;
      }

      // 明確な日本語見出し・和訳ラベル
      if (/^(?:#{1,5}\s*|[-*]\s*)?\*{0,2}(?:和訳|全訳|日本語訳|英文|本文)\*{0,2}[：:]?$/.test(line)) {
        sawGapSinceLastEn = true;
        continue;
      }

      // 段落見出し行（Paragraph 1 / 第1段落 等）
      if (
        /^(?:#{1,5}\s*)?(?:Paragraph\s*\d+|Para\.?\s*\d+|【?第?\d+段落】?|\[[A-Z]\]|【[A-Z]】|[A-Z]\s*段落)[：:]?$/i.test(
          line
        )
      ) {
        flush();
        currentGroup = null;
        sawGapSinceLastEn = false;
        continue;
      }

      const parsed = this.parseLeadingSentenceMarker(line);
      // 下線部強調 (**...** や <u>...</u>) は保持しつつ、箇条書き記号とインライン文番号のみ除去
      const cleanBody = this.stripInlineSentenceMarkers(
        parsed.text.replace(/^[-*]\s+/, '')
      ).trim();

      const plainForCheck = cleanBody.replace(/<[^>]+>/g, '').replace(/[*`]/g, '');
      const latinCount = (plainForCheck.match(/[A-Za-z]/g) || []).length;
      const jpCount = (plainForCheck.match(/[\u3040-\u30FF\u4E00-\u9FFF]/g) || []).length;

      // 英文行のみ採用（和訳行はスキップ。"A3 Why?" のような短い英文も文番号付き＋日本語ゼロなら漏れなく採用）
      const isEnglishLine =
        (latinCount >= 12 && latinCount > jpCount * 2) ||
        (parsed.hasMarker && jpCount === 0 && latinCount >= 2) ||
        (jpCount === 0 && latinCount >= 4 && /[.?!]["'”’]?$/.test(plainForCheck));

      if (isEnglishLine) {
        if (parsed.group) {
          // A1, A2 -> B1 のように段落記号が変わったら新しい段落にする
          if (currentGroup && parsed.group !== currentGroup) {
            flush();
          }
          currentGroup = parsed.group;
        } else if (sawGapSinceLastEn && currentBuf.length > 0) {
          flush();
        }
        sawGapSinceLastEn = false;
        currentBuf.push(cleanBody);
      }
    }
    flush();

    return paragraphs.join('\n\n');
  }

  // --------------------------------------------------------
  // 画像管理 (Ctrl+V貼付 / D&D / WebP圧縮 / ライトボックス)
  // --------------------------------------------------------
  getImageDataUrl(imgId) {
    if (!imgId) return null;
    if (this.activeImages && this.activeImages[imgId]) return this.activeImages[imgId];
    for (const q of this.questions) {
      if (q.images && q.images[imgId]) return q.images[imgId];
    }
    return null;
  }

  enhanceRenderedImages(targetEl) {
    if (!targetEl) return;
    const isIndexPreview = targetEl.classList.contains('index-card-preview');
    targetEl.querySelectorAll('img').forEach(img => {
      const rawSrc = img.getAttribute('src') || '';
      if (rawSrc.startsWith('img:')) {
        const resolved = this.getImageDataUrl(rawSrc.slice(4).trim());
        if (resolved) img.src = resolved;
      }

      const rawAlt = img.getAttribute('alt') || '';
      let caption = rawAlt.trim();
      let widthSpec = '';
      if (rawAlt.includes('|')) {
        const parts = rawAlt.split('|');
        const last = parts[parts.length - 1].trim();
        if (/^\d+(?:px|%)?$/.test(last)) {
          widthSpec = /^\d+$/.test(last) ? `${last}px` : last;
          caption = parts.slice(0, -1).join('|').trim();
        }
      }

      if (widthSpec && !isIndexPreview) {
        img.style.maxWidth = `min(100%, ${widthSpec})`;
      }
      img.setAttribute('alt', caption || '図');

      if (!isIndexPreview) {
        if (caption && caption !== '図' && caption !== '画像' && !img.closest('figure')) {
          const fig = document.createElement('figure');
          fig.className = 'english-image-figure';
          img.parentNode.insertBefore(fig, img);
          fig.appendChild(img);
          const capEl = document.createElement('figcaption');
          capEl.className = 'english-image-caption';
          capEl.textContent = caption;
          fig.appendChild(capEl);
        }
        img.title = 'クリックで拡大表示';
        img.addEventListener('click', e => {
          e.stopPropagation();
          this.openImageLightbox(img.src, caption);
        });
      }
    });
  }

  getNormalizedOriginals(q) {
    if (!q || !Array.isArray(q.originals) || q.originals.length === 0) return [];
    return q.originals
      .map((item, idx) => {
        if (typeof item === 'string') {
          const src = item.startsWith('img:') ? this.getImageDataUrl(item.slice(4).trim()) : item;
          return src ? { label: `原本ページ ${idx + 1}`, src } : null;
        }
        if (item && typeof item === 'object' && item.src) {
          const raw = String(item.src);
          const src = raw.startsWith('img:') ? this.getImageDataUrl(raw.slice(4).trim()) : raw;
          return src ? { label: item.label || `原本ページ ${idx + 1}`, src } : null;
        }
        return null;
      })
      .filter(Boolean);
  }

  openImageLightbox(src, caption = '', gallery = null, startIndex = 0) {
    const items =
      Array.isArray(gallery) && gallery.length > 0
        ? gallery
        : src
          ? [{ src, label: caption }]
          : [];
    if (items.length === 0) return;

    let currentIdx = Math.max(0, Math.min(startIndex || 0, items.length - 1));
    const hasMulti = items.length > 1;

    const overlay = document.createElement('div');
    overlay.className = 'image-lightbox-overlay';
    overlay.innerHTML = `
      <button type="button" class="lightbox-close-btn" title="閉じる (Esc)" aria-label="閉じる">
        <i data-lucide="x"></i>
      </button>
      ${
        hasMulti
          ? `<button type="button" class="lightbox-nav-btn lightbox-prev" title="前のページ (←)" aria-label="前のページ"><i data-lucide="chevron-left"></i></button>
             <button type="button" class="lightbox-nav-btn lightbox-next" title="次のページ (→)" aria-label="次のページ"><i data-lucide="chevron-right"></i></button>`
          : ''
      }
      <div class="lightbox-stage">
        <img class="lightbox-img" src="" alt="拡大画像">
      </div>
      <div class="image-lightbox-caption"></div>
    `;

    const imgEl = overlay.querySelector('.lightbox-img');
    const capEl = overlay.querySelector('.image-lightbox-caption');
    const prevBtn = overlay.querySelector('.lightbox-prev');
    const nextBtn = overlay.querySelector('.lightbox-next');
    const closeBtn = overlay.querySelector('.lightbox-close-btn');

    const updateView = () => {
      const cur = items[currentIdx];
      imgEl.src = cur.src;
      imgEl.alt = cur.label || '拡大画像';
      const capText = cur.label && cur.label !== '図' && cur.label !== '画像' ? cur.label : '';
      if (hasMulti) {
        capEl.textContent = capText ? `${currentIdx + 1} / ${items.length} — ${capText}` : `${currentIdx + 1} / ${items.length} ページ`;
        capEl.style.display = 'block';
        if (prevBtn) prevBtn.disabled = currentIdx === 0;
        if (nextBtn) nextBtn.disabled = currentIdx === items.length - 1;
      } else if (capText) {
        capEl.textContent = capText;
        capEl.style.display = 'block';
      } else {
        capEl.style.display = 'none';
      }
    };

    const cleanup = () => {
      document.removeEventListener('keydown', onKeyDown);
      overlay.remove();
    };

    const onKeyDown = e => {
      if (e.key === 'Escape') {
        cleanup();
      } else if (hasMulti && e.key === 'ArrowLeft' && currentIdx > 0) {
        currentIdx--;
        updateView();
      } else if (hasMulti && e.key === 'ArrowRight' && currentIdx < items.length - 1) {
        currentIdx++;
        updateView();
      }
    };

    document.addEventListener('keydown', onKeyDown);

    closeBtn.addEventListener('click', e => {
      e.stopPropagation();
      cleanup();
    });
    if (prevBtn) {
      prevBtn.addEventListener('click', e => {
        e.stopPropagation();
        if (currentIdx > 0) {
          currentIdx--;
          updateView();
        }
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', e => {
        e.stopPropagation();
        if (currentIdx < items.length - 1) {
          currentIdx++;
          updateView();
        }
      });
    }
    overlay.addEventListener('click', e => {
      if (e.target === overlay || e.target.classList.contains('lightbox-stage') || e.target === imgEl) {
        cleanup();
      }
    });

    updateView();
    document.body.appendChild(overlay);
    this.refreshIcons();
  }

  compressImageFileToDataUrl(file, maxDim = 1000, quality = 0.85) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('画像の読み込みに失敗しました'));
      reader.onload = ev => {
        const dataUrl = ev.target.result;
        if (file.type === 'image/svg+xml') {
          resolve(dataUrl);
          return;
        }
        const image = new Image();
        image.onerror = () => resolve(dataUrl);
        image.onload = () => {
          let w = image.naturalWidth || image.width;
          let h = image.naturalHeight || image.height;
          if (w > maxDim || h > maxDim) {
            if (w >= h) {
              h = Math.round((h * maxDim) / w);
              w = maxDim;
            } else {
              w = Math.round((w * maxDim) / h);
              h = maxDim;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(image, 0, 0, w, h);
          let out = canvas.toDataURL('image/webp', quality);
          if (!out.startsWith('data:image/webp')) out = canvas.toDataURL('image/png');
          resolve(out);
        };
        image.src = dataUrl;
      };
      reader.readAsDataURL(file);
    });
  }

  async handleImageFilesInsert(fileList, targetTextarea = null) {
    const files = Array.from(fileList || []).filter(f => f && f.type && f.type.startsWith('image/'));
    if (files.length === 0) return;

    let target = targetTextarea || this.lastActiveTextarea || document.activeElement;
    if (!target || target.tagName !== 'TEXTAREA') {
      target = document.getElementById('form-problem');
    }

    for (const file of files) {
      try {
        const dataUrl = await this.compressImageFileToDataUrl(file);
        const existingCount = Object.keys(this.activeImages || {}).length + 1;
        const suffix = Math.random().toString(36).slice(2, 6);
        const imgId = `img-${existingCount}-${suffix}`;
        this.activeImages[imgId] = dataUrl;

        const baseName = (file.name || '').replace(/\.[^.]+$/, '').trim();
        const label = baseName && !/^image$/i.test(baseName) ? baseName : '図';
        const snippet = `\n![${label}|480](img:${imgId})\n`;

        const start = target.selectionStart || 0;
        const end = target.selectionEnd || 0;
        const val = target.value;
        target.value = val.substring(0, start) + snippet + val.substring(end);
        target.selectionStart = target.selectionEnd = start + snippet.length;
        target.focus();
        target.dispatchEvent(new Event('input'));
        this.showToast('🖼️ 画像を貼り付けました（"|480" の数値で表示幅を調整できます）');
      } catch (err) {
        console.error('Image insert error:', err);
        this.showToast('⚠️ 画像の挿入に失敗しました');
      }
    }
  }

  // --------------------------------------------------------
  // エディタ・リアルタイムプレビュー & スニペット挿入
  // --------------------------------------------------------
  bindEditorPreview(textareaId, previewId, mode = 'plain') {
    const textarea = document.getElementById(textareaId);
    const preview = document.getElementById(previewId);
    if (!textarea || !preview) return;

    const update = () => {
      if (mode === 'explanations') {
        this.renderExplanationsSection(textarea.value, preview);
      } else if (mode === 'structure') {
        this.renderStructureSection(textarea.value, preview);
      } else if (mode === 'problem') {
        this.renderEnglishMarkdown(textarea.value, preview, {
          stripPassageSentenceNumbers: true
        });
      } else {
        this.renderEnglishMarkdown(textarea.value, preview);
      }
    };

    textarea.addEventListener('focus', () => {
      this.lastActiveTextarea = textarea;
    });

    textarea.addEventListener('input', () => {
      clearTimeout(this.debounceTimers[textareaId]);
      this.debounceTimers[textareaId] = setTimeout(update, 160);
    });

    textarea.addEventListener('paste', async e => {
      const items = e.clipboardData?.items;
      if (!items) return;
      const imageFiles = [];
      for (const item of items) {
        if (item.type && item.type.startsWith('image/')) {
          const file = item.getAsFile();
          if (file) imageFiles.push(file);
        }
      }
      if (imageFiles.length > 0) {
        e.preventDefault();
        await this.handleImageFilesInsert(imageFiles, textarea);
      }
    });

    textarea.addEventListener('dragover', e => {
      if (e.dataTransfer?.types?.includes('Files')) {
        e.preventDefault();
        textarea.classList.add('drag-over');
      }
    });
    textarea.addEventListener('dragleave', () => textarea.classList.remove('drag-over'));
    textarea.addEventListener('drop', async e => {
      textarea.classList.remove('drag-over');
      const allFiles = Array.from(e.dataTransfer?.files || []);
      const pdfFile = allFiles.find(
        f => f && (f.type === 'application/pdf' || /\.pdf$/i.test(f.name || ''))
      );
      if (pdfFile) {
        e.preventDefault();
        this.lastActiveTextarea = textarea;
        await this.openPdfPickerWithFile(pdfFile, 'editor', textarea);
        return;
      }
      const files = allFiles.filter(f => f && f.type && f.type.startsWith('image/'));
      if (files.length > 0) {
        e.preventDefault();
        await this.handleImageFilesInsert(files, textarea);
      }
    });
  }

  getTargetTextarea() {
    let target = document.activeElement;
    if (!target || target.tagName !== 'TEXTAREA') {
      target =
        this.lastActiveTextarea ||
        document.getElementById('form-structure') ||
        document.getElementById('form-explanations');
    }
    return target;
  }

  wrapOrInsertSnippet(before, after, placeholder = '') {
    const target = this.getTargetTextarea();
    if (!target) return;

    const start = target.selectionStart || 0;
    const end = target.selectionEnd || 0;
    const val = target.value;
    const selected = val.substring(start, end);

    const inner = selected || placeholder;
    const replacement = before + inner + after;
    target.value = val.substring(0, start) + replacement + val.substring(end);

    if (selected) {
      target.selectionStart = target.selectionEnd = start + replacement.length;
    } else {
      target.selectionStart = start + before.length;
      target.selectionEnd = start + before.length + inner.length;
    }

    target.focus();
    target.dispatchEvent(new Event('input'));
  }

  insertSnippet(snippet) {
    const target = this.getTargetTextarea();
    if (!target) return;

    const start = target.selectionStart || 0;
    const end = target.selectionEnd || 0;
    const val = target.value;

    target.value = val.substring(0, start) + snippet + val.substring(end);
    target.selectionStart = target.selectionEnd = start + snippet.length;
    target.focus();
    target.dispatchEvent(new Event('input'));
  }

  // --------------------------------------------------------
  // 閲覧モード描画 (一覧・カテゴリ・ルールフィルタ・タグ・統計)
  // --------------------------------------------------------
  render() {
    this.updateCategoryFilter();
    this.updateRuleFilter();
    this.renderTagCloud();
    this.renderQuestionList();
    this.updateStats();
  }

  updateCategoryFilter() {
    const select = document.getElementById('filter-category');
    if (!select) return;
    const currentVal = select.value;
    const categories = Array.from(new Set(this.questions.map(q => q.category).filter(Boolean))).sort();

    select.innerHTML = '<option value="all">すべてのカテゴリ</option>';
    categories.forEach(cat => {
      const opt = document.createElement('option');
      opt.value = cat;
      opt.textContent = cat;
      select.appendChild(opt);
    });

    if (categories.includes(currentVal)) select.value = currentVal;
  }

  updateRuleFilter() {
    const select = document.getElementById('filter-rule');
    if (!select) return;
    const currentVal = select.value;
    const catalog = this.getRulesCatalog();
    const usedRules = new Set();

    this.questions.forEach(q => {
      const fields = this.getNormalizedFields(q);
      fields.rules.forEach(r => usedRules.add(r));
    });

    const sortedRules = Array.from(usedRules).sort((a, b) => {
      const ord = id =>
        id.startsWith('R')
          ? parseInt(id.slice(1), 10)
          : id.startsWith('A')
            ? 100 + parseInt(id.slice(1), 10)
            : id.startsWith('G')
              ? 200 + parseInt(id.slice(1), 10)
              : 300 + parseInt(id.slice(1), 10);
      return ord(a) - ord(b);
    });

    select.innerHTML = '<option value="all">すべてのルール</option>';
    sortedRules.forEach(rid => {
      const info = catalog[rid];
      const opt = document.createElement('option');
      opt.value = rid;
      opt.textContent = info ? `${info.category} ${rid}｜${info.title}` : rid;
      select.appendChild(opt);
    });

    if (sortedRules.includes(currentVal)) select.value = currentVal;
  }

  renderTagCloud() {
    const cloudEl = document.getElementById('tag-cloud');
    const container = document.getElementById('tag-cloud-container');
    const allTags = new Set();
    this.questions.forEach(q => {
      (q.tags || []).forEach(t => allTags.add(t.trim()));
    });

    const tagsArray = Array.from(allTags).filter(Boolean).sort();
    if (tagsArray.length === 0) {
      container.style.display = 'none';
      return;
    }

    container.style.display = 'flex';
    cloudEl.innerHTML = '';

    tagsArray.forEach(tag => {
      const pill = document.createElement('span');
      pill.className = `tag-pill ${this.activeTag === tag ? 'active' : ''}`;
      pill.textContent = `#${tag}`;
      pill.addEventListener('click', () => {
        this.activeTag = this.activeTag === tag ? null : tag;
        this.renderTagCloud();
        this.renderQuestionList();
      });
      cloudEl.appendChild(pill);
    });
  }

  getFilteredQuestions() {
    const searchVal = (document.getElementById('global-search')?.value || '').toLowerCase().trim();
    const catVal = document.getElementById('filter-category')?.value || 'all';
    const ruleVal = document.getElementById('filter-rule')?.value || 'all';
    const diffVal = document.getElementById('filter-difficulty')?.value || 'all';
    const statusVal = document.getElementById('filter-status')?.value || 'all';
    const sortVal = document.getElementById('sort-order')?.value || 'newest';

    return this.questions
      .filter(q => {
        const f = this.getNormalizedFields(q);

        if (searchVal) {
          const haystacks = [
            q.title,
            f.problem,
            f.answerList,
            f.explanations,
            f.structureGuide,
            f.editorMemo,
            ...(q.tags || []),
            ...f.rules
          ];
          if (!haystacks.some(v => (v || '').toLowerCase().includes(searchVal))) return false;
        }

        if (catVal !== 'all' && q.category !== catVal) return false;
        if (ruleVal !== 'all' && !f.rules.includes(ruleVal)) return false;
        if (diffVal !== 'all' && String(q.difficulty) !== diffVal) return false;
        if (this.activeTag && !(q.tags || []).includes(this.activeTag)) return false;

        const currentStatus = this.statusMap[q.id] || 'unlearned';
        if (statusVal === 'unlearned' && currentStatus !== 'unlearned') return false;
        if (statusVal === 'review' && currentStatus !== 'review') return false;
        if (statusVal === 'mastered' && currentStatus !== 'mastered') return false;

        return true;
      })
      .sort((a, b) => {
        if (sortVal === 'newest') return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
        if (sortVal === 'oldest') return new Date(a.createdAt || 0) - new Date(b.createdAt || 0);
        if (sortVal === 'diff-desc') return (b.difficulty || 1) - (a.difficulty || 1);
        if (sortVal === 'diff-asc') return (a.difficulty || 1) - (b.difficulty || 1);
        return 0;
      });
  }

  renderQuestionList() {
    const container = document.getElementById('questions-list');
    const emptyState = document.getElementById('empty-state');
    const countEl = document.getElementById('result-count');
    const filtered = this.getFilteredQuestions();

    countEl.textContent = `${filtered.length} 問を表示中`;

    if (filtered.length === 0) {
      container.innerHTML = '';
      emptyState.style.display = 'block';
      this.refreshIcons();
      return;
    }

    emptyState.style.display = 'none';
    container.innerHTML = '';

    filtered.forEach(q => {
      container.appendChild(this.createIndexCard(q));
    });

    this.refreshIcons();
  }

  createIndexCard(q) {
    const card = document.createElement('div');
    card.className = 'index-card';

    const f = this.getNormalizedFields(q);
    const originals = this.getNormalizedOriginals(q);
    const stars = '★'.repeat(q.difficulty || 1) + '☆'.repeat(5 - (q.difficulty || 1));
    const currentStatus = this.statusMap[q.id] || 'unlearned';
    const statusLabels = {
      mastered: '〇 マスター',
      review: '△ 要復習',
      unlearned: '未着手'
    };

    const rulesHtml = f.rules
      .slice(0, 6)
      .map(rid => {
        const cls = this.getRuleBadgeClass(rid);
        const info = this.getRulesCatalog()[rid];
        const title = info ? `${rid}｜${info.title}` : rid;
        return `<button type="button" class="rule-badge ${cls}" data-rule-id="${rid}" title="${this.escapeHtml(title)}">${rid}</button>`;
      })
      .join('');

    card.innerHTML = `
      <div>
        <div class="index-card-top">
          <div class="index-card-meta">
            <span class="category-badge">${this.escapeHtml(q.category || '長文読解')}</span>
            <span class="difficulty-stars" title="難易度: ${q.difficulty}">${stars}</span>
            ${
              originals.length > 0
                ? `<span class="originals-pill" title="問題原本ページ画像あり"><i data-lucide="file-image"></i> 原本 ${originals.length}P</span>`
                : ''
            }
          </div>
          <span class="status-pill ${currentStatus}">${statusLabels[currentStatus]}</span>
        </div>
        <h3 class="index-card-title">${this.escapeHtml(q.title)}</h3>
      </div>

      ${rulesHtml ? `<div class="index-card-rules">${rulesHtml}</div>` : ''}

      <div class="index-card-preview english-render-target"></div>

      <div class="index-card-footer">
        <div class="index-card-tags">
          ${(q.tags || [])
            .slice(0, 4)
            .map(t => `<span class="index-tag">#${this.escapeHtml(t)}</span>`)
            .join('')}
        </div>
        <span class="index-open-link">
          演習する <i data-lucide="arrow-right"></i>
        </span>
      </div>
    `;

    const previewEl = card.querySelector('.index-card-preview');
    this.renderEnglishMarkdown(f.problem || f.structureGuide, previewEl, {
      stripPassageSentenceNumbers: true
    });

    card.addEventListener('click', e => {
      if (e.target.closest('.rule-badge')) return;
      this.navigateTo('detail', q.id);
    });

    return card;
  }

  // --------------------------------------------------------
  // 単問閲覧・演習ページ（steave 4セクション完全対応）
  // --------------------------------------------------------
  openQuestionDetail(id, updateHash = true) {
    const q = this.questions.find(item => item.id === id);
    if (!q) {
      this.showToast('指定された問題が見つかりませんでした');
      this.navigateTo('view');
      return;
    }

    this.currentQuestionId = id;
    if (updateHash) {
      this.navigateTo('detail', id);
      return;
    }

    this.setMode('detail', false);
    this.detailAllOpen = false;
    const toggleAllText = document.getElementById('detail-toggle-all-text');
    if (toggleAllText) toggleAllText.textContent = 'すべて開く';

    const container = document.getElementById('detail-question-container');
    container.innerHTML = '';
    container.appendChild(this.createQuestionCard(q));

    let list = this.getFilteredQuestions();
    let idx = list.findIndex(item => item.id === id);
    if (idx === -1) {
      list = this.questions;
      idx = list.findIndex(item => item.id === id);
    }

    const posBadge = document.getElementById('detail-position-indicator');
    if (posBadge) posBadge.textContent = `${idx + 1} / ${list.length} 問目`;

    const prevBtn = document.getElementById('btn-prev-question');
    const nextBtn = document.getElementById('btn-next-question');
    const prevTitle = document.getElementById('prev-q-title');
    const nextTitle = document.getElementById('next-q-title');

    if (prevBtn && prevTitle) {
      if (idx > 0) {
        const prevQ = list[idx - 1];
        prevBtn.disabled = false;
        prevTitle.textContent = prevQ.title;
        prevBtn.onclick = () => this.navigateTo('detail', prevQ.id);
      } else {
        prevBtn.disabled = true;
        prevTitle.textContent = '（最初の問題です）';
        prevBtn.onclick = null;
      }
    }

    if (nextBtn && nextTitle) {
      if (idx >= 0 && idx < list.length - 1) {
        const nextQ = list[idx + 1];
        nextBtn.disabled = false;
        nextTitle.textContent = nextQ.title;
        nextBtn.onclick = () => this.navigateTo('detail', nextQ.id);
      } else {
        nextBtn.disabled = true;
        nextTitle.textContent = '（最後の問題です）';
        nextBtn.onclick = null;
      }
    }

    this.refreshIcons();
  }

  openRandomQuestionPage() {
    if (this.questions.length === 0) {
      this.showToast('問題が登録されていません');
      return;
    }
    let pool = this.questions;
    if (this.questions.length > 1 && this.currentQuestionId) {
      pool = this.questions.filter(q => q.id !== this.currentQuestionId);
    }
    const randomQ = pool[Math.floor(Math.random() * pool.length)];
    this.navigateTo('detail', randomQ.id);
  }

  toggleAllSectionsInDetail() {
    const card = document.querySelector('#detail-question-container .question-card');
    if (!card) return;
    this.detailAllOpen = !this.detailAllOpen;

    card.querySelectorAll('.step-accordion').forEach(acc => {
      acc.classList.toggle('open', this.detailAllOpen);
    });

    const solContainer = card.querySelector('.solution-container');
    const solBtn = card.querySelector('.btn-toggle-solution');
    const solText = card.querySelector('.sol-btn-text');
    if (solContainer && solBtn) {
      solContainer.classList.toggle('open', this.detailAllOpen);
      solBtn.classList.toggle('open', this.detailAllOpen);
      if (solText) solText.textContent = this.detailAllOpen ? '設問解説・全訳を隠す' : '2. 設問解説 ＆ 3. 全訳・文構造を開く';
      const icon = solBtn.querySelector('.sol-icon');
      if (icon) icon.setAttribute('data-lucide', this.detailAllOpen ? 'eye-off' : 'eye');
    }

    const toggleAllText = document.getElementById('detail-toggle-all-text');
    if (toggleAllText) toggleAllText.textContent = this.detailAllOpen ? 'すべて閉じる' : 'すべて開く';
    this.refreshIcons();
  }

  createQuestionCard(q) {
    const card = document.createElement('div');
    card.className = 'question-card';
    card.id = `card-${q.id}`;

    const f = this.getNormalizedFields(q);
    const originals = this.getNormalizedOriginals(q);
    const hasOriginals = originals.length > 0;
    const stars = '★'.repeat(q.difficulty || 1) + '☆'.repeat(5 - (q.difficulty || 1));
    const currentStatus = this.statusMap[q.id] || 'unlearned';
    const problemEnglish = this.extractEnglishFromMarkdown(f.problem);

    const rulesHtml = f.rules
      .map(rid => {
        const cls = this.getRuleBadgeClass(rid);
        const info = this.getRulesCatalog()[rid];
        const title = info ? `${info.category} ${rid}｜${info.title}` : rid;
        return `<button type="button" class="rule-badge ${cls}" data-rule-id="${rid}" title="${this.escapeHtml(title)}">${rid}</button>`;
      })
      .join('');

    card.innerHTML = `
      <div class="card-header">
        <div class="card-title-group">
          <div class="card-badges">
            <span class="category-badge">${this.escapeHtml(q.category || '長文読解')}</span>
            <span class="difficulty-stars" title="難易度: ${q.difficulty}">${stars}</span>
            ${(q.tags || []).map(t => `<span class="tag-pill">#${this.escapeHtml(t)}</span>`).join('')}
          </div>
          <h2 class="card-title">${this.escapeHtml(q.title)}</h2>
          ${rulesHtml ? `<div class="index-card-rules" style="margin-top:0.2rem;">${rulesHtml}</div>` : ''}
        </div>
      </div>

      <div class="card-body">
        <div class="problem-box">
          <div class="problem-header-row">
            <div class="problem-header-left">
              <div class="problem-label"><i data-lucide="file-text"></i> 本文・設問</div>
              ${
                hasOriginals
                  ? `
              <div class="problem-mode-switch" role="tablist" aria-label="問題文の表示切替">
                <button type="button" class="problem-mode-btn active" data-view="originals">
                  <i data-lucide="file-image"></i> 原本 (${originals.length}P)
                </button>
                <button type="button" class="problem-mode-btn" data-view="text">
                  <i data-lucide="align-left"></i> テキスト
                </button>
                <button type="button" class="problem-mode-btn" data-view="both">
                  <i data-lucide="columns-2"></i> 両方
                </button>
              </div>`
                  : ''
              }
            </div>
            <div class="tts-bar" title="英文を音声で読み上げます（ドラッグ選択した箇所だけ読むことも可能）">
              <button type="button" class="tts-btn btn-tts-problem" ${!problemEnglish ? 'style="display:none;"' : ''}>
                <i data-lucide="volume-2"></i>
                <span class="tts-label">英文を読み上げ</span>
              </button>
              <button type="button" class="tts-btn btn-tts-selection" title="ドラッグ選択した英文を読み上げ">
                <i data-lucide="text-select"></i>
                <span>選択箇所</span>
              </button>
              <select class="tts-select tts-rate-select" title="再生速度">
                <option value="0.75" ${this.ttsPrefs.rate == 0.75 ? 'selected' : ''}>0.75x</option>
                <option value="0.85" ${this.ttsPrefs.rate == 0.85 ? 'selected' : ''}>0.85x</option>
                <option value="1" ${this.ttsPrefs.rate == 1 || this.ttsPrefs.rate == 0.95 ? 'selected' : ''}>標準 (1.0x)</option>
                <option value="1.15" ${this.ttsPrefs.rate == 1.15 ? 'selected' : ''}>1.15x</option>
                <option value="1.3" ${this.ttsPrefs.rate == 1.3 ? 'selected' : ''}>1.3x</option>
              </select>
              <select class="tts-select tts-lang-select" title="発音アクセント">
                <option value="en-US" ${this.ttsPrefs.lang === 'en-US' ? 'selected' : ''}>US</option>
                <option value="en-GB" ${this.ttsPrefs.lang === 'en-GB' ? 'selected' : ''}>UK</option>
                <option value="en-AU" ${this.ttsPrefs.lang === 'en-AU' ? 'selected' : ''}>AU</option>
              </select>
              <select class="tts-select tts-voice-select" title="読み上げ話者を選択">
                <option value="">音声読込中...</option>
              </select>
              <button type="button" class="tts-btn tts-btn-stop" title="読み上げを停止">
                <i data-lucide="square"></i>
              </button>
            </div>
          </div>
          <div class="tts-voice-notice" style="display: none;"></div>
          ${
            hasOriginals
              ? `
          <div class="originals-viewer-wrap">
            <div class="originals-toolbar">
              <div class="originals-page-meta">
                <span class="originals-counter">1 / ${originals.length}</span>
                <span class="originals-label">${this.escapeHtml(originals[0].label)}</span>
              </div>
              <div class="originals-controls">
                <div class="originals-layout-toggle">
                  <button type="button" class="originals-layout-btn active" data-layout="single" title="1ページずつめくって表示">
                    <i data-lucide="book-open"></i> 1ページずつ
                  </button>
                  <button type="button" class="originals-layout-btn" data-layout="scroll" title="全ページを縦に並べて表示">
                    <i data-lucide="gallery-vertical"></i> 縦に全ページ
                  </button>
                </div>
                <button type="button" class="originals-zoom-btn" title="全画面で拡大表示（←→キーでページ送り可能）">
                  <i data-lucide="maximize-2"></i> 拡大
                </button>
              </div>
            </div>

            <div class="originals-single-stage">
              <div class="originals-stage-frame">
                <img class="originals-main-img" src="${this.escapeHtml(originals[0].src)}" alt="${this.escapeHtml(originals[0].label)}" title="クリックで全画面拡大表示">
              </div>
              ${
                originals.length > 1
                  ? `
              <div class="originals-pager">
                <button type="button" class="btn btn-subtle originals-prev-btn" disabled>
                  <i data-lucide="chevron-left"></i> 前のページ
                </button>
                <div class="originals-thumbs">
                  ${originals
                    .map(
                      (orig, idx) => `
                    <button type="button" class="originals-thumb-btn ${idx === 0 ? 'active' : ''}" data-index="${idx}" title="${this.escapeHtml(orig.label)}">
                      <img src="${this.escapeHtml(orig.src)}" alt="${this.escapeHtml(orig.label)}" loading="lazy">
                      <span>${idx + 1}</span>
                    </button>`
                    )
                    .join('')}
                </div>
                <button type="button" class="btn btn-subtle originals-next-btn">
                  次のページ <i data-lucide="chevron-right"></i>
                </button>
              </div>`
                  : ''
              }
            </div>

            <div class="originals-scroll-stage" style="display: none;">
              ${originals
                .map(
                  (orig, idx) => `
                <figure class="originals-scroll-item">
                  <figcaption class="originals-scroll-caption">
                    <span class="originals-scroll-num">${idx + 1} / ${originals.length}</span>
                    <span>${this.escapeHtml(orig.label)}</span>
                  </figcaption>
                  <img class="originals-scroll-img" data-index="${idx}" src="${this.escapeHtml(orig.src)}" alt="${this.escapeHtml(orig.label)}" loading="lazy" title="クリックで全画面拡大表示">
                </figure>`
                )
                .join('')}
            </div>
          </div>`
              : ''
          }
          <div class="problem-content english-render-target" ${hasOriginals ? 'style="display: none;"' : ''}></div>
        </div>

        ${
          f.answerList && f.answerList.trim()
            ? `
        <div class="step-accordion answer-list-accordion">
          <div class="step-accordion-header">
            <span><i data-lucide="list-checks"></i> 1. 解答一覧だけ先に確認する</span>
            <i data-lucide="chevron-down" class="accordion-arrow"></i>
          </div>
          <div class="step-accordion-content answer-list-content english-render-target"></div>
        </div>`
            : ''
        }
      </div>

      <div class="card-actions-bar">
        <button type="button" class="btn-toggle-solution">
          <i data-lucide="eye" class="sol-icon"></i>
          <span class="sol-btn-text">2. 設問解説 ＆ 3. 全訳・文構造を開く</span>
        </button>
      </div>

      <div class="solution-container">
        <div class="solution-body">
          <!-- 2. 設問解説 -->
          <div class="solution-top-bar">
            <span class="solution-section-title"><i data-lucide="book-open-check"></i> 2. 設問解説（84ルール連動）</span>
          </div>
          <div class="solution-main"></div>

          <!-- 3. 全訳・文構造の分析・構文解説ページ -->
          ${
            f.structureGuide && f.structureGuide.trim()
              ? `
          <div class="step-accordion syntax-accordion open" style="margin-top:1.35rem;">
            <div class="step-accordion-header">
              <span><i data-lucide="git-merge"></i> 3. 全訳・文構造の分析・構文解説ページ</span>
              <i data-lucide="chevron-down" class="accordion-arrow"></i>
            </div>
            <div class="step-accordion-content structure-guide-content"></div>
          </div>`
              : ''
          }

          <!-- 4. 編集メモ -->
          ${
            f.editorMemo && f.editorMemo.trim()
              ? `
          <div class="step-accordion memo-accordion">
            <div class="step-accordion-header">
              <span><i data-lucide="clipboard-list"></i> 4. 編集メモ（新規ルール・既出ルール・制作メモ）</span>
              <i data-lucide="chevron-down" class="accordion-arrow"></i>
            </div>
            <div class="step-accordion-content editor-memo-content english-render-target"></div>
          </div>`
              : ''
          }
        </div>
      </div>

      <div class="card-footer">
        <div class="status-buttons">
          <span class="status-label">理解度:</span>
          <button type="button" class="btn-status ${currentStatus === 'mastered' ? 'active' : ''}" data-status="mastered">
            〇 マスター
          </button>
          <button type="button" class="btn-status ${currentStatus === 'review' ? 'active' : ''}" data-status="review">
            △ 要復習
          </button>
          <button type="button" class="btn-status ${currentStatus === 'unlearned' ? 'active' : ''}" data-status="unlearned">
            未着手
          </button>
        </div>
      </div>
    `;

    // 各セクションを描画（問題本文内の英文パッセージからは文章番号を省略し、解説側には残す）
    this.renderEnglishMarkdown(f.problem, card.querySelector('.problem-content'), {
      stripPassageSentenceNumbers: true
    });

    // 原本ページビューアのイベント設定
    if (hasOriginals) {
      const origWrap = card.querySelector('.originals-viewer-wrap');
      const probContentEl = card.querySelector('.problem-content');
      const modeBtns = card.querySelectorAll('.problem-mode-btn');
      const layoutBtns = card.querySelectorAll('.originals-layout-btn');
      const singleStage = card.querySelector('.originals-single-stage');
      const scrollStage = card.querySelector('.originals-scroll-stage');
      const mainImg = card.querySelector('.originals-main-img');
      const counterEl = card.querySelector('.originals-counter');
      const labelEl = card.querySelector('.originals-label');
      const prevBtn = card.querySelector('.originals-prev-btn');
      const nextBtn = card.querySelector('.originals-next-btn');
      const thumbBtns = card.querySelectorAll('.originals-thumb-btn');
      const zoomBtn = card.querySelector('.originals-zoom-btn');

      let activeOrigIdx = 0;

      const setOriginalPage = idx => {
        activeOrigIdx = Math.max(0, Math.min(idx, originals.length - 1));
        const item = originals[activeOrigIdx];
        if (mainImg) {
          mainImg.src = item.src;
          mainImg.alt = item.label;
        }
        if (counterEl) counterEl.textContent = `${activeOrigIdx + 1} / ${originals.length}`;
        if (labelEl) labelEl.textContent = item.label;
        if (prevBtn) prevBtn.disabled = activeOrigIdx === 0;
        if (nextBtn) nextBtn.disabled = activeOrigIdx === originals.length - 1;
        thumbBtns.forEach((b, i) => b.classList.toggle('active', i === activeOrigIdx));
      };

      modeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          const view = btn.getAttribute('data-view');
          modeBtns.forEach(b => b.classList.toggle('active', b === btn));
          if (view === 'originals') {
            origWrap.style.display = 'block';
            probContentEl.style.display = 'none';
          } else if (view === 'text') {
            origWrap.style.display = 'none';
            probContentEl.style.display = 'block';
          } else {
            origWrap.style.display = 'block';
            probContentEl.style.display = 'block';
          }
        });
      });

      layoutBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          const layout = btn.getAttribute('data-layout');
          layoutBtns.forEach(b => b.classList.toggle('active', b === btn));
          if (layout === 'scroll') {
            singleStage.style.display = 'none';
            scrollStage.style.display = 'flex';
          } else {
            singleStage.style.display = 'block';
            scrollStage.style.display = 'none';
          }
        });
      });

      prevBtn?.addEventListener('click', () => setOriginalPage(activeOrigIdx - 1));
      nextBtn?.addEventListener('click', () => setOriginalPage(activeOrigIdx + 1));
      thumbBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.getAttribute('data-index'), 10) || 0;
          setOriginalPage(idx);
        });
      });

      mainImg?.addEventListener('click', () => {
        this.openImageLightbox(originals[activeOrigIdx].src, originals[activeOrigIdx].label, originals, activeOrigIdx);
      });
      zoomBtn?.addEventListener('click', () => {
        this.openImageLightbox(originals[activeOrigIdx].src, originals[activeOrigIdx].label, originals, activeOrigIdx);
      });
      card.querySelectorAll('.originals-scroll-img').forEach(img => {
        img.addEventListener('click', () => {
          const idx = parseInt(img.getAttribute('data-index'), 10) || 0;
          this.openImageLightbox(originals[idx].src, originals[idx].label, originals, idx);
        });
      });
    }

    if (f.answerList && f.answerList.trim()) {
      this.renderEnglishMarkdown(f.answerList, card.querySelector('.answer-list-content'));
    }

    this.renderExplanationsSection(f.explanations, card.querySelector('.solution-main'));

    if (f.structureGuide && f.structureGuide.trim()) {
      this.renderStructureSection(f.structureGuide, card.querySelector('.structure-guide-content'));
    }

    if (f.editorMemo && f.editorMemo.trim()) {
      this.renderEnglishMarkdown(f.editorMemo, card.querySelector('.editor-memo-content'));
    }

    // アコーディオン開閉
    card.querySelectorAll('.step-accordion').forEach(acc => {
      acc.querySelector('.step-accordion-header')?.addEventListener('click', () => {
        acc.classList.toggle('open');
      });
    });

    // TTSイベント
    const ttsProblemBtn = card.querySelector('.btn-tts-problem');
    if (ttsProblemBtn && problemEnglish) {
      ttsProblemBtn.addEventListener('click', () => this.speakEnglish(problemEnglish, ttsProblemBtn));
    }

    const ttsSelectionBtn = card.querySelector('.btn-tts-selection');
    if (ttsSelectionBtn) {
      ttsSelectionBtn.addEventListener('mousedown', e => e.preventDefault());
      ttsSelectionBtn.addEventListener('click', () => {
        const selected = window.getSelection ? window.getSelection().toString().trim() : '';
        if (!selected) {
          this.showToast('読みたい英文をマウスで選択してから押してください');
          return;
        }
        this.speakEnglish(selected, ttsSelectionBtn);
      });
    }

    const rateSelect = card.querySelector('.tts-rate-select');
    if (rateSelect) {
      rateSelect.addEventListener('change', e => {
        this.ttsPrefs.rate = parseFloat(e.target.value) || 0.95;
        this.saveTtsPrefs();
        this.showToast(`読み上げ速度を ${e.target.options[e.target.selectedIndex].text} に変更しました`);
      });
    }

    const langSelect = card.querySelector('.tts-lang-select');
    if (langSelect) {
      langSelect.addEventListener('change', e => {
        this.ttsPrefs.lang = e.target.value;
        this.ttsPrefs.voiceURI = '';
        this.saveTtsPrefs();
        this.refreshVoiceSelectorsInDom(card);
        this.showToast(`発音を ${e.target.options[e.target.selectedIndex].text} 英語に変更しました`);
      });
    }

    const voiceSelect = card.querySelector('.tts-voice-select');
    if (voiceSelect) {
      voiceSelect.addEventListener('change', e => {
        this.ttsPrefs.voiceURI = e.target.value || '';
        this.saveTtsPrefs();
        this.refreshVoiceSelectorsInDom(card);
        this.showToast(`読み上げ音声を変更しました`);
      });
    }
    this.refreshVoiceSelectorsInDom(card);

    card.querySelector('.tts-btn-stop')?.addEventListener('click', () => this.stopSpeech());

    // 設問解説＆文構造トグル
    const solBtn = card.querySelector('.btn-toggle-solution');
    const solContainer = card.querySelector('.solution-container');
    const solText = card.querySelector('.sol-btn-text');
    solBtn.addEventListener('click', () => {
      const isOpen = solContainer.classList.toggle('open');
      solBtn.classList.toggle('open', isOpen);
      solText.textContent = isOpen ? '設問解説・全訳を隠す' : '2. 設問解説 ＆ 3. 全訳・文構造を開く';
      const icon = solBtn.querySelector('.sol-icon');
      if (icon) icon.setAttribute('data-lucide', isOpen ? 'eye-off' : 'eye');
      this.refreshIcons();
    });

    // 理解度ステータス更新
    card.querySelectorAll('.btn-status').forEach(btn => {
      btn.addEventListener('click', () => {
        const status = btn.getAttribute('data-status');
        this.statusMap[q.id] = status;
        this.saveStatus();
        card.querySelectorAll('.btn-status').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.updateStats();
        this.showToast(`「${q.title}」の理解度を更新しました`);
      });
    });

    return card;
  }

  updateStats() {
    const total = this.questions.length;
    let mastered = 0;
    let review = 0;
    let unlearned = 0;

    this.questions.forEach(q => {
      const st = this.statusMap[q.id] || 'unlearned';
      if (st === 'mastered') mastered++;
      else if (st === 'review') review++;
      else unlearned++;
    });

    document.getElementById('stat-total').textContent = total;
    document.getElementById('stat-mastered').textContent = mastered;
    document.getElementById('stat-review').textContent = review;
    document.getElementById('stat-unlearned').textContent = unlearned;
  }

  // --------------------------------------------------------
  // 管理モード: 手動作成・編集
  // --------------------------------------------------------
  editQuestion(id) {
    const q = this.questions.find(item => item.id === id);
    if (!q) return;

    const f = this.getNormalizedFields(q);
    this.editingId = id;
    this.activeImages = { ...(q.images || {}) };

    document.getElementById('form-id').value = q.id;
    document.getElementById('form-title').value = q.title || '';
    document.getElementById('form-category').value = q.category || '';
    document.getElementById('form-difficulty').value = q.difficulty || 3;
    document.getElementById('form-tags').value = (q.tags || []).join(', ');
    document.getElementById('form-problem').value = f.problem;
    document.getElementById('form-answer-list').value = f.answerList;
    document.getElementById('form-explanations').value = f.explanations;
    document.getElementById('form-structure').value = f.structureGuide;
    document.getElementById('form-editor-memo').value = f.editorMemo;

    document.getElementById('form-tab-title').textContent = '問題を編集';
    document.getElementById('save-btn-text').textContent = '変更を保存';

    this.renderEnglishMarkdown(f.problem, document.getElementById('preview-problem'), {
      stripPassageSentenceNumbers: true
    });
    this.renderEnglishMarkdown(f.answerList, document.getElementById('preview-answer-list'));
    this.renderExplanationsSection(f.explanations, document.getElementById('preview-explanations'));
    this.renderStructureSection(f.structureGuide, document.getElementById('preview-structure'));
    this.renderEnglishMarkdown(f.editorMemo, document.getElementById('preview-editor-memo'));

    this.setMode('admin');
    this.setAdminTab('editor');
  }

  resetForm() {
    this.editingId = null;
    this.activeImages = {};
    document.getElementById('question-form')?.reset();
    document.getElementById('form-id').value = '';
    document.getElementById('form-difficulty').value = 3;
    document.getElementById('form-tab-title').textContent = '手動作成・編集';
    document.getElementById('save-btn-text').textContent = '保存して一覧に反映';

    ['problem', 'answer-list', 'explanations', 'structure', 'editor-memo'].forEach(field => {
      const preview = document.getElementById(`preview-${field}`);
      if (preview) preview.innerHTML = '';
    });
  }

  handleFormSubmit() {
    const title = document.getElementById('form-title').value.trim();
    const category = document.getElementById('form-category').value.trim() || '長文読解';
    const difficulty = parseInt(document.getElementById('form-difficulty').value, 10) || 3;
    const tags = document
      .getElementById('form-tags')
      .value.split(/[,、，]/)
      .map(t => t.trim())
      .filter(Boolean);
    const problem = document.getElementById('form-problem').value;
    const answerList = document.getElementById('form-answer-list').value;
    const explanations = document.getElementById('form-explanations').value;
    const structureGuide = document.getElementById('form-structure').value;
    const editorMemo = document.getElementById('form-editor-memo').value;

    if (!title || !problem || !explanations) {
      alert('タイトル、問題本文、設問解説は必須項目です。');
      return;
    }

    const allText = `${problem}\n${answerList}\n${explanations}\n${structureGuide}\n${editorMemo}`;
    const rules = this.extractRuleIds(allText);

    const usedImages = {};
    const imgRefRegex = /img:(img-[a-zA-Z0-9_-]+)/g;
    let m;
    while ((m = imgRefRegex.exec(allText)) !== null) {
      const refId = m[1];
      const dataUrl = this.getImageDataUrl(refId);
      if (dataUrl) usedImages[refId] = dataUrl;
    }
    const hasImages = Object.keys(usedImages).length > 0;

    const now = new Date().toISOString();
    let targetId = this.editingId;

    if (this.editingId) {
      const index = this.questions.findIndex(q => q.id === this.editingId);
      if (index !== -1) {
        this.questions[index] = {
          ...this.questions[index],
          title,
          category,
          difficulty,
          tags,
          rules,
          problem,
          answerList,
          explanations,
          structureGuide,
          editorMemo,
          images: hasImages ? usedImages : undefined,
          updatedAt: now
        };
        this.showToast(`問題「${title}」を更新しました`);
      }
    } else {
      targetId = 'en-' + Date.now();
      this.questions.unshift({
        id: targetId,
        title,
        category,
        difficulty,
        tags,
        rules,
        problem,
        answerList,
        explanations,
        structureGuide,
        editorMemo,
        ...(hasImages ? { images: usedImages } : {}),
        createdAt: now,
        updatedAt: now
      });
      this.showToast(`新しい問題「${title}」を登録しました`);
    }

    this.saveQuestions(true);
    this.resetForm();
    this.navigateTo('detail', targetId);
  }

  // --------------------------------------------------------
  // 管理モード: 問題一覧テーブル
  // --------------------------------------------------------
  renderAdminTable() {
    const tbody = document.getElementById('manage-table-body');
    if (!tbody) return;
    tbody.innerHTML = '';

    this.questions.forEach(q => {
      const f = this.getNormalizedFields(q);
      const tr = document.createElement('tr');
      const stars = '★'.repeat(q.difficulty || 1);
      const dateStr = q.updatedAt ? new Date(q.updatedAt).toLocaleDateString('ja-JP') : '-';
      const ruleText = f.rules.slice(0, 4).join(', ') + (f.rules.length > 4 ? ' ...' : '');

      tr.innerHTML = `
        <td><strong>${this.escapeHtml(q.title)}</strong></td>
        <td><span class="category-badge">${this.escapeHtml(q.category || '-')}</span></td>
        <td style="font-size:0.8rem; color:var(--text-secondary);">${this.escapeHtml(ruleText || '-')}</td>
        <td style="color:#f59e0b">${stars}</td>
        <td style="color:var(--text-muted); font-size:0.8rem;">${dateStr}</td>
        <td>
          <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
            <button class="btn btn-sm btn-primary btn-admin-view">閲覧</button>
            <button class="btn btn-sm btn-secondary btn-admin-edit">編集</button>
            <button class="btn btn-sm btn-subtle btn-admin-clone">複製</button>
            <button class="btn btn-sm btn-danger btn-admin-del">削除</button>
          </div>
        </td>
      `;

      tr.querySelector('.btn-admin-view').addEventListener('click', () => this.navigateTo('detail', q.id));
      tr.querySelector('.btn-admin-edit').addEventListener('click', () => this.editQuestion(q.id));
      tr.querySelector('.btn-admin-clone').addEventListener('click', () => this.cloneQuestion(q.id));
      tr.querySelector('.btn-admin-del').addEventListener('click', () => this.deleteQuestion(q.id));

      tbody.appendChild(tr);
    });
  }

  updateAdminCount() {
    const el = document.getElementById('admin-list-count');
    if (el) el.textContent = this.questions.length;
  }

  cloneQuestion(id) {
    const target = this.questions.find(q => q.id === id);
    if (!target) return;

    const cloned = {
      ...target,
      id: 'en-' + Date.now(),
      title: `${target.title} (コピー)`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.questions.unshift(cloned);
    this.saveQuestions(true);
    this.renderAdminTable();
    this.updateAdminCount();
    this.showToast('問題を複製しました');
  }

  deleteQuestion(id) {
    const target = this.questions.find(q => q.id === id);
    if (!target) return;

    if (!confirm(`問題「${target.title}」を本当に削除しますか？`)) return;

    this.questions = this.questions.filter(q => q.id !== id);
    delete this.statusMap[id];
    this.saveQuestions(true);
    this.saveStatus();
    this.renderAdminTable();
    this.updateAdminCount();
    this.showToast('問題を削除しました');
  }

  // --------------------------------------------------------
  // ChatGPT (steave 84ルール形式) そのまま貼り付け＆自動解析・即保存
  // --------------------------------------------------------
  bindChatGptEvents() {
    const rawInput = document.getElementById('chatgpt-raw-input');
    const extraQInput = document.getElementById('cgpt-extra-questions');

    // クリップボードから貼り付けて自動解析
    document.getElementById('btn-paste-chatgpt')?.addEventListener('click', async () => {
      if (!rawInput) return;
      try {
        if (navigator.clipboard && navigator.clipboard.readText) {
          const clipText = await navigator.clipboard.readText();
          if (!clipText || !clipText.trim()) {
            this.showToast('クリップボードにテキストがありません');
            return;
          }
          rawInput.value = clipText;
          this.handleChatGptInputChange(true);
        } else {
          rawInput.focus();
          this.showToast('入力欄に Ctrl+V で貼り付けてください');
        }
      } catch (err) {
        rawInput.focus();
        this.showToast('入力欄をクリックして Ctrl+V で貼り付けてください');
      }
    });

    const scheduleParse = () => {
      clearTimeout(this.debounceTimers['chatgpt-parse']);
      this.debounceTimers['chatgpt-parse'] = setTimeout(() => {
        this.handleChatGptInputChange(false);
      }, 200);
    };

    if (rawInput) {
      rawInput.addEventListener('input', scheduleParse);
      rawInput.addEventListener('paste', () => setTimeout(() => this.handleChatGptInputChange(true), 50));
    }
    if (extraQInput) {
      extraQInput.addEventListener('input', scheduleParse);
    }

    ['cgpt-title', 'cgpt-category', 'cgpt-difficulty', 'cgpt-tags'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', scheduleParse);
      document.getElementById(id)?.addEventListener('change', scheduleParse);
    });

    document.getElementById('btn-parse-chatgpt')?.addEventListener('click', () => {
      this.handleChatGptInputChange(true);
    });

    document.getElementById('btn-clear-chatgpt')?.addEventListener('click', () => {
      this.clearChatGptImport();
    });

    // 任意の元問題画像添付
    const attachBtn = document.getElementById('btn-chatgpt-attach-img');
    const attachInput = document.getElementById('chatgpt-image-input');
    const dropzone = document.getElementById('chatgpt-image-dropzone');

    if (attachBtn && attachInput) {
      attachBtn.addEventListener('click', () => attachInput.click());
      attachInput.addEventListener('change', async e => {
        if (e.target.files && e.target.files.length > 0) {
          await this.addChatGptAttachedImages(e.target.files);
          e.target.value = '';
        }
      });
    }

    if (dropzone) {
      dropzone.addEventListener('dragover', e => {
        if (e.dataTransfer?.types?.includes('Files')) {
          e.preventDefault();
          dropzone.classList.add('drag-over');
        }
      });
      dropzone.addEventListener('dragleave', () => dropzone.classList.remove('drag-over'));
      dropzone.addEventListener('drop', async e => {
        dropzone.classList.remove('drag-over');
        const allFiles = Array.from(e.dataTransfer?.files || []);
        const pdfFile = allFiles.find(
          f => f && (f.type === 'application/pdf' || /\.pdf$/i.test(f.name || ''))
        );
        if (pdfFile) {
          e.preventDefault();
          await this.openPdfPickerWithFile(pdfFile, 'chatgpt', null);
          return;
        }
        const files = allFiles.filter(f => f && f.type && f.type.startsWith('image/'));
        if (files.length > 0) {
          e.preventDefault();
          await this.addChatGptAttachedImages(files);
        }
      });
    }

    // 即保存 & 手動エディタで微調整
    document.getElementById('btn-chatgpt-save-direct')?.addEventListener('click', () => {
      this.saveChatGptParsedQuestions();
    });
    document.getElementById('btn-chatgpt-load-editor')?.addEventListener('click', () => {
      if (this.chatgptParsedItems.length > 0) {
        this.loadParsedItemToEditor(this.chatgptParsedItems[0]);
      }
    });
  }

  async addChatGptAttachedImages(fileList) {
    const files = Array.from(fileList || []).filter(f => f && f.type && f.type.startsWith('image/'));
    if (files.length === 0) return;

    for (const file of files) {
      try {
        const dataUrl = await this.compressImageFileToDataUrl(file);
        const suffix = Math.random().toString(36).slice(2, 6);
        const id = `img-cgpt-${Date.now().toString(36)}-${suffix}`;
        const name = (file.name || '問題画像').replace(/\.[^.]+$/, '').trim() || '問題画像';
        this.chatgptAttachedImages.push({ id, name, dataUrl });
        this.activeImages[id] = dataUrl;
      } catch (e) {
        this.showToast('⚠️ 画像の読み込みに失敗しました');
      }
    }
    this.renderChatGptAttachedImages();
    if (this.chatgptParsedItems.length > 0) {
      this.renderChatGptParsedPreview();
    }
    this.showToast(`🖼️ 画像を ${files.length} 枚添付しました`);
  }

  renderChatGptAttachedImages() {
    const wrap = document.getElementById('chatgpt-attached-images');
    if (!wrap) return;
    if (this.chatgptAttachedImages.length === 0) {
      wrap.style.display = 'none';
      wrap.innerHTML = '';
      return;
    }

    wrap.style.display = 'flex';
    wrap.innerHTML = '';
    this.chatgptAttachedImages.forEach((imgObj, idx) => {
      const chip = document.createElement('div');
      chip.className = 'attached-img-chip';
      chip.innerHTML = `
        <img src="${this.escapeHtml(imgObj.dataUrl)}" alt="${this.escapeHtml(imgObj.name)}">
        <span>${this.escapeHtml(imgObj.name)}</span>
        <button type="button" class="attached-img-remove" title="添付を取り消す">×</button>
      `;
      chip.querySelector('.attached-img-remove').addEventListener('click', () => {
        this.chatgptAttachedImages.splice(idx, 1);
        this.renderChatGptAttachedImages();
        if (this.chatgptParsedItems.length > 0) this.renderChatGptParsedPreview();
      });
      wrap.appendChild(chip);
    });
  }

  // steave 4セクション形式パーサー（### 1. 解答一覧 / ### 2. 設問解説 / ### 3. 全訳・文構造... / ### 4. 編集メモ）
  parseSteaveOutput(rawText) {
    if (!rawText || !rawText.trim()) return null;
    const text = rawText.replace(/\r\n?/g, '\n').trim();
    const lines = text.split('\n');

    let detectedTitle = '';
    const buckets = {
      preamble: [],
      answerList: [],
      explanations: [],
      structureGuide: [],
      editorMemo: []
    };

    let currentSection = 'preamble';
    let foundSectionCount = 0;

    const sec1Regex = /^(?:#{1,4}\s*|\*{2})?\s*1[\.．]?\s*解答一覧\*{0,2}\s*$/;
    const sec2Regex = /^(?:#{1,4}\s*|\*{2})?\s*2[\.．]?\s*設問解説\*{0,2}\s*$/;
    const sec3Regex = /^(?:#{1,4}\s*|\*{2})?\s*3[\.．]?\s*(?:全訳[・･／/]文構造|全訳|文構造|本文文字起こし|構文解説).*$/;
    const sec4Regex = /^(?:#{1,4}\s*|\*{2})?\s*4[\.．]?\s*編集メモ\*{0,2}\s*$/;

    for (const line of lines) {
      const trimmed = line.trim();

      if (sec1Regex.test(trimmed)) {
        currentSection = 'answerList';
        foundSectionCount++;
        continue;
      }
      if (sec2Regex.test(trimmed)) {
        currentSection = 'explanations';
        foundSectionCount++;
        continue;
      }
      if (sec3Regex.test(trimmed)) {
        currentSection = 'structureGuide';
        foundSectionCount++;
        continue;
      }
      if (sec4Regex.test(trimmed)) {
        currentSection = 'editorMemo';
        foundSectionCount++;
        continue;
      }

      if (currentSection === 'preamble' && !detectedTitle && /^#{1,2}\s+/.test(trimmed)) {
        detectedTitle = trimmed.replace(/^#{1,2}\s+/, '').trim();
        continue;
      }

      buckets[currentSection].push(line);
    }

    if (foundSectionCount === 0) return null;

    const answerList = buckets.answerList.join('\n').trim();
    const explanations = buckets.explanations.join('\n').trim();
    const structureGuide = buckets.structureGuide.join('\n').trim();
    const editorMemo = buckets.editorMemo.join('\n').trim();
    const preamble = buckets.preamble.join('\n').trim();

    // 3-1. 本文文字起こし から英文だけを自動抽出して問題文エリアへ
    const { transcription } = this.splitStructureSubsections(structureGuide);
    const extractedEnglish = this.extractEnglishLinesFromText(transcription || structureGuide);

    const extraQuestions = (document.getElementById('cgpt-extra-questions')?.value || '').trim();
    let problemParts = [];
    if (extractedEnglish) {
      problemParts.push(`\`\`\`passage\n${extractedEnglish}\n\`\`\``);
    } else if (preamble) {
      problemParts.push(preamble);
    }
    if (extraQuestions) {
      problemParts.push(extraQuestions);
    }
    const problem =
      problemParts.join('\n\n') ||
      '（本文英文が検出されませんでした。必要に応じて「手動エディタで微調整」から本文・設問を入力してください）';

    // 使用ルールの自動抽出
    const rules = this.extractRuleIds(`${explanations}\n${structureGuide}\n${editorMemo}\n${answerList}`);

    // メタ情報入力欄の値を反映（空なら自動生成）
    const userTitle = (document.getElementById('cgpt-title')?.value || '').trim();
    const userCategory = (document.getElementById('cgpt-category')?.value || '').trim() || '長文読解';
    const userDifficulty = parseInt(document.getElementById('cgpt-difficulty')?.value || '3', 10) || 3;
    const userTags = (document.getElementById('cgpt-tags')?.value || '')
      .split(/[,、，]/)
      .map(t => t.trim())
      .filter(Boolean);

    const qBlocks = this.parseQuestionExplanationBlocks(explanations).filter(b => b.numLabel);
    const autoRuleSummary = rules.slice(0, 3).join('・');
    const fallbackTitle =
      detectedTitle ||
      (autoRuleSummary
        ? `英語読解（${autoRuleSummary}${qBlocks.length ? `／全${qBlocks.length}問` : ''}）`
        : `英語読解アーカイブ（${new Date().toLocaleDateString('ja-JP')}）`);

    return {
      title: userTitle || fallbackTitle,
      category: userCategory,
      difficulty: userDifficulty,
      tags: userTags,
      rules,
      problem,
      answerList,
      explanations,
      structureGuide,
      editorMemo,
      metaStats: {
        hasAnswerList: Boolean(answerList),
        questionCount: qBlocks.length,
        hasStructure: Boolean(structureGuide),
        hasEnglishExtracted: Boolean(extractedEnglish),
        hasMemo: Boolean(editorMemo)
      }
    };
  }

  // JSON入力への後方互換パーサー
  tryParseJsonFallback(rawText) {
    const trimmed = rawText.trim();
    const fence = trimmed.match(/(?:^|\n)[ \t]*```(?:json)?[ \t]*\n([\s\S]*?)\n[ \t]*```(?=[ \t]*(?:\n|$))/i);
    const candidate = fence ? fence[1].trim() : trimmed;
    if (!candidate.startsWith('{') && !candidate.startsWith('[')) return null;
    try {
      const parsed = JSON.parse(candidate);
      const arr = Array.isArray(parsed) ? parsed : [parsed];
      return arr
        .filter(o => o && typeof o === 'object' && (o.problem || o.explanations || o.solution))
        .map(o => {
          const explanations = o.explanations || o.solution || '';
          const structureGuide = o.structureGuide || o.syntax || '';
          const answerList = o.answerList || o.hint || '';
          const editorMemo = o.editorMemo || o.alternative || '';
          const rules = this.extractRuleIds(`${explanations}\n${structureGuide}\n${editorMemo}`);
          return {
            title: o.title || 'インポート問題',
            category: o.category || '長文読解',
            difficulty: Number(o.difficulty) || 3,
            tags: Array.isArray(o.tags) ? o.tags : [],
            rules,
            problem: o.problem || '',
            answerList,
            explanations,
            structureGuide,
            editorMemo,
            metaStats: {
              hasAnswerList: Boolean(answerList),
              questionCount: this.parseQuestionExplanationBlocks(explanations).filter(b => b.numLabel).length,
              hasStructure: Boolean(structureGuide),
              hasEnglishExtracted: Boolean(o.problem),
              hasMemo: Boolean(editorMemo)
            }
          };
        });
    } catch (e) {
      return null;
    }
  }

  handleChatGptInputChange(notify = false) {
    const rawInput = document.getElementById('chatgpt-raw-input');
    const resultArea = document.getElementById('chatgpt-result-area');
    const statusEl = document.getElementById('chatgpt-result-status');
    const metaPillsEl = document.getElementById('chatgpt-detected-meta');
    const previewEl = document.getElementById('chatgpt-parsed-preview');
    const saveDirectBtn = document.getElementById('btn-chatgpt-save-direct');
    const saveDirectText = document.getElementById('chatgpt-save-direct-text');
    const loadEditorBtn = document.getElementById('btn-chatgpt-load-editor');

    if (!rawInput || !resultArea) return;
    const rawText = rawInput.value.trim();

    if (!rawText) {
      this.chatgptParsedItems = [];
      resultArea.style.display = 'none';
      return;
    }

    // 1. steave 4セクション形式を最優先で解析
    let items = [];
    const steaveItem = this.parseSteaveOutput(rawText);
    if (steaveItem) {
      items = [steaveItem];
    } else {
      // 2. JSON互換フォールバック
      const jsonItems = this.tryParseJsonFallback(rawText);
      if (jsonItems && jsonItems.length > 0) items = jsonItems;
    }

    this.chatgptParsedItems = items;
    resultArea.style.display = 'block';

    if (items.length === 0) {
      statusEl.className = 'chatgpt-result-status is-error';
      statusEl.innerHTML = `<i data-lucide="alert-circle"></i><span>「1. 解答一覧」「2. 設問解説」「3. 全訳・文構造…」「4. 編集メモ」の見出しが見つかりませんでした</span>`;
      if (metaPillsEl) metaPillsEl.innerHTML = '';
      if (previewEl) previewEl.innerHTML = '';
      if (saveDirectBtn) saveDirectBtn.disabled = true;
      if (loadEditorBtn) loadEditorBtn.style.display = 'none';
      this.refreshIcons();
      if (notify) this.showToast('⚠️ ChatGPTの出力全体（### 1. 解答一覧〜）をそのまま貼り付けてください');
      return;
    }

    const first = items[0];
    const st = first.metaStats || {};
    statusEl.className = 'chatgpt-result-status';
    statusEl.innerHTML = `<i data-lucide="check-circle-2"></i><span>ChatGPT出力を正常に解析しました（このまま保存できます）</span>`;

    if (metaPillsEl) {
      const pills = [];
      if (st.hasEnglishExtracted) pills.push('<span class="detected-pill ok">✓ 本文英文を自動抽出</span>');
      if (st.hasAnswerList) pills.push('<span class="detected-pill ok">✓ 1. 解答一覧</span>');
      if (st.questionCount > 0) pills.push(`<span class="detected-pill ok">✓ 2. 設問解説 (${st.questionCount}問)</span>`);
      if (st.hasStructure) pills.push('<span class="detected-pill ok">✓ 3. 全訳・文構造</span>');
      if (st.hasMemo) pills.push('<span class="detected-pill ok">✓ 4. 編集メモ</span>');
      if (first.rules.length > 0) {
        pills.push(`<span class="detected-pill ok">✓ 使用ルール ${first.rules.length}個自動検出</span>`);
      }
      metaPillsEl.innerHTML = pills.join('');
    }

    if (saveDirectBtn) saveDirectBtn.disabled = false;
    if (saveDirectText) {
      saveDirectText.textContent = items.length > 1 ? `全 ${items.length} 問を保存する` : 'このまま保存する';
    }
    if (loadEditorBtn) {
      loadEditorBtn.style.display = items.length === 1 ? 'inline-flex' : 'none';
    }

    this.renderChatGptParsedPreview();
    if (notify) {
      this.showToast('✨ 解析完了！プレビューを確認して「このまま保存する」を押してください');
    }
  }

  getProblemWithAttachedImages(problemText) {
    if (!this.chatgptAttachedImages || this.chatgptAttachedImages.length === 0) {
      return problemText;
    }
    const imgMarkdown = this.chatgptAttachedImages
      .map(img => `![${img.name}|${img.width || '520'}](img:${img.id})`)
      .join('\n');
    return `${problemText}\n\n${imgMarkdown}`;
  }

  renderChatGptParsedPreview() {
    const previewEl = document.getElementById('chatgpt-parsed-preview');
    if (!previewEl) return;
    previewEl.innerHTML = '';

    this.chatgptParsedItems.forEach((item, index) => {
      const stars = '★'.repeat(item.difficulty || 1) + '☆'.repeat(5 - (item.difficulty || 1));
      const box = document.createElement('div');
      box.className = 'parsed-preview-item';

      const ruleBadges = (item.rules || [])
        .map(rid => `<button type="button" class="rule-badge ${this.getRuleBadgeClass(rid)}" data-rule-id="${rid}">${rid}</button>`)
        .join('');

      box.innerHTML = `
        <div class="parsed-preview-item-head">
          <div>
            <div class="card-badges" style="margin-bottom:0.35rem;">
              <span class="category-badge">${this.escapeHtml(item.category)}</span>
              <span class="difficulty-stars">${stars}</span>
              ${(item.tags || []).map(t => `<span class="index-tag">#${this.escapeHtml(t)}</span>`).join('')}
            </div>
            <div class="parsed-preview-item-title">${this.escapeHtml(item.title)}</div>
            ${ruleBadges ? `<div class="index-card-rules" style="margin-top:0.35rem;">${ruleBadges}</div>` : ''}
          </div>
        </div>
        <div class="parsed-preview-item-body">
          <div class="parsed-section-block">
            <div class="parsed-section-label">問題本文・設問（3-1から英文を自動抽出）</div>
            <div class="pv-problem english-render-target"></div>
          </div>
          ${
            item.answerList
              ? `<div class="parsed-section-block sec-hint">
                  <div class="parsed-section-label">1. 解答一覧</div>
                  <div class="pv-answer-list english-render-target"></div>
                </div>`
              : ''
          }
          ${
            item.explanations
              ? `<div class="parsed-section-block sec-solution">
                  <div class="parsed-section-label">2. 設問解説</div>
                  <div class="pv-explanations"></div>
                </div>`
              : ''
          }
          ${
            item.structureGuide
              ? `<div class="parsed-section-block sec-syntax">
                  <div class="parsed-section-label">3. 全訳・文構造の分析・構文解説ページ</div>
                  <div class="pv-structure"></div>
                </div>`
              : ''
          }
          ${
            item.editorMemo
              ? `<div class="parsed-section-block sec-alt">
                  <div class="parsed-section-label">4. 編集メモ</div>
                  <div class="pv-memo english-render-target"></div>
                </div>`
              : ''
          }
        </div>
      `;

      const problemWithImgs =
        index === 0 ? this.getProblemWithAttachedImages(item.problem) : item.problem;
      this.renderEnglishMarkdown(problemWithImgs, box.querySelector('.pv-problem'), {
        stripPassageSentenceNumbers: true
      });
      if (item.answerList) this.renderEnglishMarkdown(item.answerList, box.querySelector('.pv-answer-list'));
      if (item.explanations) this.renderExplanationsSection(item.explanations, box.querySelector('.pv-explanations'));
      if (item.structureGuide) this.renderStructureSection(item.structureGuide, box.querySelector('.pv-structure'));
      if (item.editorMemo) this.renderEnglishMarkdown(item.editorMemo, box.querySelector('.pv-memo'));

      previewEl.appendChild(box);
    });

    this.refreshIcons();
  }

  loadParsedItemToEditor(item, includeAttachedImages = true) {
    this.resetForm();
    const attachedMap = {};
    if (includeAttachedImages && this.chatgptAttachedImages.length > 0) {
      this.chatgptAttachedImages.forEach(img => {
        attachedMap[img.id] = img.dataUrl;
      });
    }
    this.activeImages = { ...attachedMap };

    const problemVal = includeAttachedImages
      ? this.getProblemWithAttachedImages(item.problem || '')
      : item.problem || '';

    document.getElementById('form-title').value = item.title || '';
    document.getElementById('form-category').value = item.category || '';
    document.getElementById('form-difficulty').value = item.difficulty || 3;
    document.getElementById('form-tags').value = (item.tags || []).join(', ');
    document.getElementById('form-problem').value = problemVal;
    document.getElementById('form-answer-list').value = item.answerList || '';
    document.getElementById('form-explanations').value = item.explanations || '';
    document.getElementById('form-structure').value = item.structureGuide || '';
    document.getElementById('form-editor-memo').value = item.editorMemo || '';

    this.renderEnglishMarkdown(problemVal, document.getElementById('preview-problem'), {
      stripPassageSentenceNumbers: true
    });
    this.renderEnglishMarkdown(item.answerList || '', document.getElementById('preview-answer-list'));
    this.renderExplanationsSection(item.explanations || '', document.getElementById('preview-explanations'));
    this.renderStructureSection(item.structureGuide || '', document.getElementById('preview-structure'));
    this.renderEnglishMarkdown(item.editorMemo || '', document.getElementById('preview-editor-memo'));

    this.setAdminTab('editor');
    this.showToast('✏️ 解析データを手動エディタへ読み込みました');
  }

  saveChatGptParsedQuestions() {
    if (!this.chatgptParsedItems || this.chatgptParsedItems.length === 0) return;

    const nowBase = Date.now();
    const attachedMap = {};
    this.chatgptAttachedImages.forEach(img => {
      attachedMap[img.id] = img.dataUrl;
    });
    const hasAttached = Object.keys(attachedMap).length > 0;

    const savedIds = [];
    for (let i = this.chatgptParsedItems.length - 1; i >= 0; i--) {
      const item = this.chatgptParsedItems[i];
      const ts = nowBase + (this.chatgptParsedItems.length - i);
      const iso = new Date(ts).toISOString();
      const id = `en-${ts}`;
      const attachHere = i === 0 && hasAttached;

      this.questions.unshift({
        id,
        title: item.title,
        category: item.category,
        difficulty: item.difficulty,
        tags: item.tags,
        rules: item.rules || [],
        problem: attachHere ? this.getProblemWithAttachedImages(item.problem) : item.problem,
        answerList: item.answerList || '',
        explanations: item.explanations || '',
        structureGuide: item.structureGuide || '',
        editorMemo: item.editorMemo || '',
        ...(attachHere ? { images: { ...attachedMap } } : {}),
        createdAt: iso,
        updatedAt: iso
      });
      savedIds.unshift(id);
    }

    this.saveQuestions(true);
    this.updateAdminCount();
    this.renderAdminTable();
    const count = savedIds.length;
    this.clearChatGptImport();

    if (count === 1) {
      this.showToast('🎉 ChatGPTの解説をそのまま保存しました！');
      this.navigateTo('detail', savedIds[0]);
    } else {
      this.showToast(`🎉 ${count} 問をまとめて保存しました！`);
      this.navigateTo('view');
    }
  }

  clearChatGptImport() {
    const rawInput = document.getElementById('chatgpt-raw-input');
    const extraQ = document.getElementById('cgpt-extra-questions');
    const titleEl = document.getElementById('cgpt-title');
    const tagsEl = document.getElementById('cgpt-tags');
    const resultArea = document.getElementById('chatgpt-result-area');
    const previewEl = document.getElementById('chatgpt-parsed-preview');

    if (rawInput) rawInput.value = '';
    if (extraQ) extraQ.value = '';
    if (titleEl) titleEl.value = '';
    if (tagsEl) tagsEl.value = '';
    if (resultArea) resultArea.style.display = 'none';
    if (previewEl) previewEl.innerHTML = '';

    this.chatgptParsedItems = [];
    this.chatgptAttachedImages = [];
    this.renderChatGptAttachedImages();
  }

  // --------------------------------------------------------
  // PDF 指定ページ選択＆範囲切り抜き（PDF.js）
  // --------------------------------------------------------
  bindPdfPickerEvents() {
    const pdfInput = document.getElementById('pdf-file-input');

    // エディタ側「📄 PDFページ挿入」ボタン
    document.getElementById('btn-insert-pdf')?.addEventListener('click', () => {
      this.pdfState.targetMode = 'editor';
      this.pdfState.targetTextarea = this.lastActiveTextarea || document.getElementById('form-problem');
      pdfInput?.click();
    });

    // ChatGPT取込側「📄 PDFからページを添付」ボタン
    document.getElementById('btn-chatgpt-attach-pdf')?.addEventListener('click', () => {
      this.pdfState.targetMode = 'chatgpt';
      this.pdfState.targetTextarea = null;
      pdfInput?.click();
    });

    // モーダル内「別のPDF」ボタン
    document.getElementById('btn-pdf-change-file')?.addEventListener('click', () => {
      pdfInput?.click();
    });

    // ファイル選択時
    pdfInput?.addEventListener('change', async e => {
      const file = e.target.files?.[0];
      e.target.value = '';
      if (!file) return;
      await this.openPdfPickerWithFile(file, this.pdfState.targetMode, this.pdfState.targetTextarea);
    });

    // モーダル閉じる
    const closeHandler = () => this.closePdfModal();
    document.getElementById('btn-close-pdf-modal')?.addEventListener('click', closeHandler);
    document.getElementById('btn-pdf-cancel')?.addEventListener('click', closeHandler);
    document.getElementById('pdf-picker-backdrop')?.addEventListener('click', closeHandler);

    // ページ番号範囲指定の適用
    const applyRange = () => {
      const rangeInput = document.getElementById('pdf-page-range');
      if (!rangeInput || !this.pdfState.doc) return;
      const pages = this.parsePageRangeString(rangeInput.value, this.pdfState.totalPages);
      this.pdfState.selectedPages = new Set(pages);

      // 最初の指定ページが見えるバッチへ自動移動
      if (pages.length > 0) {
        const firstPage = pages[0];
        const targetBatchStart =
          Math.floor((firstPage - 1) / this.pdfState.batchSize) * this.pdfState.batchSize + 1;
        if (targetBatchStart !== this.pdfState.batchStart) {
          this.pdfState.batchStart = targetBatchStart;
          this.renderPdfThumbnailBatch();
        } else {
          this.syncPdfThumbSelectionUI();
        }
        this.showToast(`📄 ${pages.length} ページを選択しました（${this.formatPageRangeList(pages)}）`);
      } else {
        this.syncPdfThumbSelectionUI();
        if (rangeInput.value.trim()) {
          this.showToast(`⚠️ 1〜${this.pdfState.totalPages} の範囲で指定してください（例: 3 または 2-4）`);
        }
      }
      this.updatePdfSelectionSummary();
    };

    document.getElementById('btn-pdf-apply-range')?.addEventListener('click', applyRange);
    document.getElementById('pdf-page-range')?.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        applyRange();
      }
    });

    document.getElementById('btn-pdf-clear-selection')?.addEventListener('click', () => {
      this.pdfState.selectedPages.clear();
      const rangeInput = document.getElementById('pdf-page-range');
      if (rangeInput) rangeInput.value = '';
      this.syncPdfThumbSelectionUI();
      this.updatePdfSelectionSummary();
    });

    // サムネイルのページング
    document.getElementById('btn-pdf-batch-prev')?.addEventListener('click', () => {
      if (this.pdfState.batchStart > 1) {
        this.pdfState.batchStart = Math.max(1, this.pdfState.batchStart - this.pdfState.batchSize);
        this.renderPdfThumbnailBatch();
      }
    });
    document.getElementById('btn-pdf-batch-next')?.addEventListener('click', () => {
      if (this.pdfState.batchStart + this.pdfState.batchSize <= this.pdfState.totalPages) {
        this.pdfState.batchStart += this.pdfState.batchSize;
        this.renderPdfThumbnailBatch();
      }
    });

    // 選択ページを一括貼り付け
    document.getElementById('btn-pdf-insert-selected')?.addEventListener('click', async () => {
      await this.insertSelectedPdfPages();
    });

    // 範囲切り抜きビューの操作
    document.getElementById('btn-pdf-crop-back')?.addEventListener('click', () => {
      this.switchPdfModalView('grid');
    });
    document.getElementById('btn-pdf-crop-reset')?.addEventListener('click', () => {
      this.resetPdfCropSelection();
    });
    document.getElementById('btn-pdf-crop-insert')?.addEventListener('click', async () => {
      await this.insertCroppedPdfPage();
    });

    this.bindPdfCropPointerEvents();
  }

  // 全角・範囲指定対応のページ番号パーサー ("3", "2-4", "1, 3, 5-6" -> [1,3,5,6])
  parsePageRangeString(rawStr, maxPage) {
    if (!rawStr || !maxPage) return [];
    const normalized = String(rawStr)
      .replace(/[０-９]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0xfee0))
      .replace(/[ー〜～–—]/g, '-')
      .replace(/[、，\s　]+/g, ',');

    const pages = new Set();
    const parts = normalized.split(',').filter(Boolean);
    for (const part of parts) {
      if (part.includes('-')) {
        const [aStr, bStr] = part.split('-');
        const a = parseInt(aStr, 10);
        const b = parseInt(bStr, 10);
        if (!Number.isNaN(a) && !Number.isNaN(b)) {
          const start = Math.max(1, Math.min(a, b));
          const end = Math.min(maxPage, Math.max(a, b));
          for (let p = start; p <= end; p++) pages.add(p);
        }
      } else {
        const n = parseInt(part, 10);
        if (!Number.isNaN(n) && n >= 1 && n <= maxPage) {
          pages.add(n);
        }
      }
    }
    return Array.from(pages).sort((a, b) => a - b);
  }

  formatPageRangeList(pages) {
    if (!pages || pages.length === 0) return '';
    const sorted = [...pages].sort((a, b) => a - b);
    const ranges = [];
    let start = sorted[0];
    let prev = sorted[0];
    for (let i = 1; i <= sorted.length; i++) {
      const cur = sorted[i];
      if (cur === prev + 1) {
        prev = cur;
      } else {
        ranges.push(start === prev ? `${start}` : `${start}-${prev}`);
        start = cur;
        prev = cur;
      }
    }
    return ranges.join(', ');
  }

  async openPdfPickerWithFile(file, targetMode = 'editor', targetTextarea = null) {
    if (!window.pdfjsLib) {
      alert('PDF読み込みライブラリ (PDF.js) が読み込まれていません。インターネット接続を確認してページを再読み込みしてください。');
      return;
    }

    this.pdfState.targetMode = targetMode;
    this.pdfState.targetTextarea = targetTextarea;
    this.pdfState.fileName = (file.name || 'document.pdf').replace(/\.pdf$/i, '');
    this.pdfState.selectedPages = new Set();
    this.pdfState.batchStart = 1;

    const modal = document.getElementById('pdf-picker-modal');
    const titleEl = document.getElementById('pdf-modal-title');
    const thumbsEl = document.getElementById('pdf-thumbs-container');
    const rangeInput = document.getElementById('pdf-page-range');

    if (rangeInput) rangeInput.value = '';
    if (titleEl) titleEl.textContent = `${file.name} を読み込み中...`;
    if (thumbsEl) thumbsEl.innerHTML = '<div class="pdf-loading-state">📄 PDFを読み込んでいます...</div>';

    this.switchPdfModalView('grid');
    modal?.classList.add('active');
    this.updatePdfSelectionSummary();
    this.refreshIcons();

    try {
      // 前のPDFドキュメントを解放
      if (this.pdfState.doc && typeof this.pdfState.doc.destroy === 'function') {
        try {
          await this.pdfState.doc.destroy();
        } catch (e) {
          // ignore
        }
      }

      const arrayBuffer = await file.arrayBuffer();
      const baseOptions = {
        data: new Uint8Array(arrayBuffer),
        cMapUrl: 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/cmaps/',
        cMapPacked: true
      };

      // Worker URL を設定（file:// などでCORSブロックされたら disableWorker へ自動フォールバック）
      window.pdfjsLib.GlobalWorkerOptions.workerSrc =
        'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';

      let pdfDoc;
      if (window.location.protocol === 'file:') {
        pdfDoc = await window.pdfjsLib.getDocument({ ...baseOptions, disableWorker: true }).promise;
      } else {
        try {
          pdfDoc = await window.pdfjsLib.getDocument(baseOptions).promise;
        } catch (workerErr) {
          console.warn('PDF worker fallback to main thread:', workerErr);
          pdfDoc = await window.pdfjsLib.getDocument({ ...baseOptions, disableWorker: true }).promise;
        }
      }

      this.pdfState.doc = pdfDoc;
      this.pdfState.totalPages = pdfDoc.numPages;

      if (titleEl) {
        titleEl.textContent = `${file.name}（全 ${pdfDoc.numPages} ページ）`;
      }

      // 1ページのみのPDFなら最初から自動選択しておく
      if (pdfDoc.numPages === 1) {
        this.pdfState.selectedPages.add(1);
        if (rangeInput) rangeInput.value = '1';
      }

      await this.renderPdfThumbnailBatch();
      this.updatePdfSelectionSummary();
    } catch (err) {
      console.error('PDF load error:', err);
      if (thumbsEl) {
        thumbsEl.innerHTML = `<div class="pdf-loading-state" style="color:var(--danger);">⚠️ PDFの読み込みに失敗しました: ${this.escapeHtml(err.message || '不明なエラー')}</div>`;
      }
      this.showToast('⚠️ PDFの読み込みに失敗しました');
    }
  }

  closePdfModal() {
    document.getElementById('pdf-picker-modal')?.classList.remove('active');
    this.switchPdfModalView('grid');
  }

  switchPdfModalView(viewName) {
    document.getElementById('pdf-grid-view')?.classList.toggle('active', viewName === 'grid');
    document.getElementById('pdf-crop-view')?.classList.toggle('active', viewName === 'crop');
    this.refreshIcons();
  }

  async renderPdfThumbnailBatch() {
    const container = document.getElementById('pdf-thumbs-container');
    const pagerBar = document.getElementById('pdf-pager-bar');
    const batchInfo = document.getElementById('pdf-batch-info');
    const prevBtn = document.getElementById('btn-pdf-batch-prev');
    const nextBtn = document.getElementById('btn-pdf-batch-next');

    const doc = this.pdfState.doc;
    if (!container || !doc) return;

    const start = this.pdfState.batchStart;
    const end = Math.min(this.pdfState.totalPages, start + this.pdfState.batchSize - 1);

    if (pagerBar) {
      if (this.pdfState.totalPages > this.pdfState.batchSize) {
        pagerBar.style.display = 'flex';
        if (batchInfo) batchInfo.textContent = `${start}〜${end} / ${this.pdfState.totalPages} ページを表示中`;
        if (prevBtn) prevBtn.disabled = start <= 1;
        if (nextBtn) nextBtn.disabled = end >= this.pdfState.totalPages;
      } else {
        pagerBar.style.display = 'none';
      }
    }

    const grid = document.createElement('div');
    grid.className = 'pdf-thumbs-grid';
    container.innerHTML = '';
    container.appendChild(grid);

    for (let pageNum = start; pageNum <= end; pageNum++) {
      const card = document.createElement('div');
      card.className = `pdf-thumb-card ${this.pdfState.selectedPages.has(pageNum) ? 'selected' : ''}`;
      card.dataset.page = String(pageNum);
      card.innerHTML = `
        <div class="pdf-thumb-check">✓</div>
        <div class="pdf-thumb-canvas-wrap">
          <canvas></canvas>
        </div>
        <div class="pdf-thumb-footer">
          <span class="pdf-thumb-num">p.${pageNum}</span>
          <button type="button" class="btn-pdf-crop-open" title="このページの好きな範囲だけドラッグで切り抜いて貼り付け">✂️ 切り抜き</button>
        </div>
      `;

      card.addEventListener('click', e => {
        if (e.target.closest('.btn-pdf-crop-open')) return;
        if (this.pdfState.selectedPages.has(pageNum)) {
          this.pdfState.selectedPages.delete(pageNum);
        } else {
          this.pdfState.selectedPages.add(pageNum);
        }
        card.classList.toggle('selected', this.pdfState.selectedPages.has(pageNum));
        const rangeInput = document.getElementById('pdf-page-range');
        if (rangeInput) {
          rangeInput.value = this.formatPageRangeList(Array.from(this.pdfState.selectedPages));
        }
        this.updatePdfSelectionSummary();
      });

      card.querySelector('.btn-pdf-crop-open').addEventListener('click', async e => {
        e.stopPropagation();
        await this.openPdfCropView(pageNum);
      });

      grid.appendChild(card);

      // 非同期でサムネイルを描画
      this.renderPdfPageToCanvas(doc, pageNum, card.querySelector('canvas'), 320);
    }
  }

  syncPdfThumbSelectionUI() {
    document.querySelectorAll('#pdf-thumbs-container .pdf-thumb-card').forEach(card => {
      const p = Number(card.dataset.page);
      card.classList.toggle('selected', this.pdfState.selectedPages.has(p));
    });
  }

  updatePdfSelectionSummary() {
    const summaryEl = document.getElementById('pdf-selection-summary');
    const insertBtn = document.getElementById('btn-pdf-insert-selected');
    const insertText = document.getElementById('pdf-insert-btn-text');

    const pages = Array.from(this.pdfState.selectedPages).sort((a, b) => a - b);
    if (pages.length === 0) {
      if (summaryEl) summaryEl.textContent = '貼り付けるページをクリックするか、上でページ番号を指定してください';
      if (insertBtn) insertBtn.disabled = true;
      if (insertText) insertText.textContent = '選択したページを貼り付け';
    } else {
      const formatted = this.formatPageRangeList(pages);
      if (summaryEl) summaryEl.textContent = `選択中：p.${formatted}（計 ${pages.length} ページ）`;
      if (insertBtn) insertBtn.disabled = false;
      if (insertText) insertText.textContent = `選択した ${pages.length} ページを貼り付け`;
    }
  }

  getPdfQualityConfig() {
    const val = document.getElementById('pdf-quality-select')?.value || 'standard';
    if (val === 'high') return { maxDim: 1600, quality: 0.88 };
    if (val === 'compact') return { maxDim: 900, quality: 0.78 };
    return { maxDim: 1200, quality: 0.84 };
  }

  async renderPdfPageToCanvas(doc, pageNum, canvas, maxDim = 1200) {
    try {
      const page = await doc.getPage(pageNum);
      const baseViewport = page.getViewport({ scale: 1 });
      const longest = Math.max(baseViewport.width, baseViewport.height);
      const scale = Math.min(3, Math.max(0.4, maxDim / longest));
      const viewport = page.getViewport({ scale });

      canvas.width = Math.round(viewport.width);
      canvas.height = Math.round(viewport.height);
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      await page.render({ canvasContext: ctx, viewport }).promise;
      return canvas;
    } catch (err) {
      console.warn(`PDF page ${pageNum} render failed:`, err);
      return null;
    }
  }

  canvasToCompressedDataUrl(canvas, quality = 0.84) {
    let out = canvas.toDataURL('image/webp', quality);
    if (!out.startsWith('data:image/webp')) {
      out = canvas.toDataURL('image/jpeg', quality);
    }
    return out;
  }

  deliverPdfImagesToTarget(imageEntries) {
    if (!imageEntries || imageEntries.length === 0) return;
    const widthVal = document.getElementById('pdf-width-select')?.value || '680';

    if (this.pdfState.targetMode === 'chatgpt') {
      imageEntries.forEach(entry => {
        this.activeImages[entry.id] = entry.dataUrl;
        this.chatgptAttachedImages.push({
          id: entry.id,
          name: entry.label,
          dataUrl: entry.dataUrl,
          width: widthVal
        });
      });
      this.renderChatGptAttachedImages();
      if (this.chatgptParsedItems.length > 0) {
        this.renderChatGptParsedPreview();
      }
      this.showToast(`📄 PDFから ${imageEntries.length} 枚の画像を添付しました`);
      return;
    }

    // 手動エディタへ挿入
    let target = this.pdfState.targetTextarea || this.lastActiveTextarea || document.getElementById('form-problem');
    if (!target || target.tagName !== 'TEXTAREA') {
      target = document.getElementById('form-problem');
    }

    const snippets = imageEntries.map(entry => {
      this.activeImages[entry.id] = entry.dataUrl;
      return `![${entry.label}|${widthVal}](img:${entry.id})`;
    });
    const insertBlock = `\n${snippets.join('\n\n')}\n`;

    const start = target.selectionStart || 0;
    const end = target.selectionEnd || 0;
    const val = target.value;
    target.value = val.substring(0, start) + insertBlock + val.substring(end);
    target.selectionStart = target.selectionEnd = start + insertBlock.length;
    target.focus();
    target.dispatchEvent(new Event('input'));
    this.showToast(`📄 PDFから ${imageEntries.length} ページを貼り付けました`);
  }

  async insertSelectedPdfPages() {
    const doc = this.pdfState.doc;
    const pages = Array.from(this.pdfState.selectedPages).sort((a, b) => a - b);
    if (!doc || pages.length === 0) return;

    const btn = document.getElementById('btn-pdf-insert-selected');
    const btnText = document.getElementById('pdf-insert-btn-text');
    const prevText = btnText?.textContent || '';
    if (btn) btn.disabled = true;

    try {
      const { maxDim, quality } = this.getPdfQualityConfig();
      const entries = [];
      for (let i = 0; i < pages.length; i++) {
        const p = pages[i];
        if (btnText) btnText.textContent = `変換中 (${i + 1}/${pages.length})...`;
        const canvas = document.createElement('canvas');
        await this.renderPdfPageToCanvas(doc, p, canvas, maxDim);
        const dataUrl = this.canvasToCompressedDataUrl(canvas, quality);
        const suffix = Math.random().toString(36).slice(2, 6);
        entries.push({
          id: `img-pdf-${Date.now().toString(36)}-${p}-${suffix}`,
          label: `${this.pdfState.fileName} p.${p}`,
          dataUrl
        });
      }

      this.deliverPdfImagesToTarget(entries);
      this.closePdfModal();
    } catch (err) {
      console.error('PDF insert error:', err);
      this.showToast('⚠️ PDFページの変換に失敗しました');
    } finally {
      if (btn) btn.disabled = false;
      if (btnText) btnText.textContent = prevText;
    }
  }

  // --------------------------------------------------------
  // PDF 範囲切り抜き（トリミング）機能
  // --------------------------------------------------------
  async openPdfCropView(pageNum) {
    const doc = this.pdfState.doc;
    if (!doc) return;

    this.pdfState.cropPageNum = pageNum;
    this.resetPdfCropSelection();
    this.switchPdfModalView('crop');

    const labelEl = document.getElementById('pdf-crop-page-label');
    if (labelEl) {
      labelEl.textContent = `p.${pageNum} の範囲切り抜き：画像上をドラッグして切り抜く範囲を囲んでください`;
    }

    const { maxDim } = this.getPdfQualityConfig();
    const cropCanvas = document.getElementById('pdf-crop-canvas');
    if (!cropCanvas) return;

    await this.renderPdfPageToCanvas(doc, pageNum, cropCanvas, Math.max(1200, maxDim));
    this.pdfState.cropFullCanvas = cropCanvas;
  }

  resetPdfCropSelection() {
    this.pdfState.cropRect = null;
    this.pdfState.cropDragging = false;
    this.pdfState.cropStart = null;
    const selEl = document.getElementById('pdf-crop-selection');
    const hintEl = document.getElementById('pdf-crop-hint');
    const btnText = document.getElementById('pdf-crop-insert-text');
    if (selEl) selEl.style.display = 'none';
    if (hintEl) hintEl.textContent = 'ドラッグで囲まずに押すとページ全体を貼り付けます';
    if (btnText) btnText.textContent = 'ページ全体を貼り付け';
  }

  bindPdfCropPointerEvents() {
    const stage = document.getElementById('pdf-crop-stage');
    const selEl = document.getElementById('pdf-crop-selection');
    if (!stage || !selEl) return;

    const getRelPos = e => {
      const rect = stage.getBoundingClientRect();
      return {
        x: Math.max(0, Math.min(rect.width, e.clientX - rect.left)),
        y: Math.max(0, Math.min(rect.height, e.clientY - rect.top)),
        stageW: rect.width,
        stageH: rect.height
      };
    };

    stage.addEventListener('pointerdown', e => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      stage.setPointerCapture?.(e.pointerId);
      const pos = getRelPos(e);
      this.pdfState.cropDragging = true;
      this.pdfState.cropStart = pos;
      this.pdfState.cropRect = { x: pos.x, y: pos.y, w: 0, h: 0, stageW: pos.stageW, stageH: pos.stageH };
      selEl.style.display = 'block';
      selEl.style.left = `${pos.x}px`;
      selEl.style.top = `${pos.y}px`;
      selEl.style.width = '0px';
      selEl.style.height = '0px';
    });

    stage.addEventListener('pointermove', e => {
      if (!this.pdfState.cropDragging || !this.pdfState.cropStart) return;
      const pos = getRelPos(e);
      const x = Math.min(this.pdfState.cropStart.x, pos.x);
      const y = Math.min(this.pdfState.cropStart.y, pos.y);
      const w = Math.abs(pos.x - this.pdfState.cropStart.x);
      const h = Math.abs(pos.y - this.pdfState.cropStart.y);

      this.pdfState.cropRect = { x, y, w, h, stageW: pos.stageW, stageH: pos.stageH };
      selEl.style.left = `${x}px`;
      selEl.style.top = `${y}px`;
      selEl.style.width = `${w}px`;
      selEl.style.height = `${h}px`;
    });

    const finishDrag = () => {
      if (!this.pdfState.cropDragging) return;
      this.pdfState.cropDragging = false;
      const r = this.pdfState.cropRect;
      const hintEl = document.getElementById('pdf-crop-hint');
      const btnText = document.getElementById('pdf-crop-insert-text');
      if (!r || r.w < 12 || r.h < 12) {
        this.resetPdfCropSelection();
      } else {
        if (hintEl) hintEl.textContent = '選択範囲を切り抜いて貼り付けます（やり直す場合はもう一度ドラッグ）';
        if (btnText) btnText.textContent = '選択範囲を切り抜いて貼り付け';
      }
    };

    stage.addEventListener('pointerup', finishDrag);
    stage.addEventListener('pointercancel', finishDrag);
  }

  async insertCroppedPdfPage() {
    const srcCanvas = this.pdfState.cropFullCanvas;
    const pageNum = this.pdfState.cropPageNum;
    if (!srcCanvas || !pageNum) return;

    const { quality } = this.getPdfQualityConfig();
    const r = this.pdfState.cropRect;
    let outCanvas = srcCanvas;
    let labelSuffix = '';

    if (r && r.w >= 12 && r.h >= 12 && r.stageW > 0 && r.stageH > 0) {
      const scaleX = srcCanvas.width / r.stageW;
      const scaleY = srcCanvas.height / r.stageH;
      const sx = Math.round(r.x * scaleX);
      const sy = Math.round(r.y * scaleY);
      const sw = Math.max(10, Math.round(r.w * scaleX));
      const sh = Math.max(10, Math.round(r.h * scaleY));

      outCanvas = document.createElement('canvas');
      outCanvas.width = sw;
      outCanvas.height = sh;
      const ctx = outCanvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, sw, sh);
      ctx.drawImage(srcCanvas, sx, sy, sw, sh, 0, 0, sw, sh);
      labelSuffix = ' (抜粋)';
    }

    const dataUrl = this.canvasToCompressedDataUrl(outCanvas, quality);
    const suffix = Math.random().toString(36).slice(2, 6);
    this.deliverPdfImagesToTarget([
      {
        id: `img-pdf-${Date.now().toString(36)}-${pageNum}-${suffix}`,
        label: `${this.pdfState.fileName} p.${pageNum}${labelSuffix}`,
        dataUrl
      }
    ]);
    this.closePdfModal();
  }

  // --------------------------------------------------------
  // GitHub API 直接連携 (自動クラウド同期)
  // --------------------------------------------------------
  loadGitHubConfig() {
    try {
      const raw = localStorage.getItem(GITHUB_CONFIG_KEY);
      this.githubConfig = raw
        ? JSON.parse(raw)
        : {
            repo: 'acky-volley/english-archive',
            branch: 'main',
            path: 'questions.json',
            token: '',
            autoSync: true
          };
    } catch (e) {
      this.githubConfig = {
        repo: 'acky-volley/english-archive',
        branch: 'main',
        path: 'questions.json',
        token: '',
        autoSync: true
      };
    }

    const repoEl = document.getElementById('gh-repo');
    const branchEl = document.getElementById('gh-branch');
    const pathEl = document.getElementById('gh-path');
    const tokenEl = document.getElementById('gh-token');
    const autoSyncEl = document.getElementById('gh-auto-sync');

    if (repoEl) repoEl.value = this.githubConfig.repo || '';
    if (branchEl) branchEl.value = this.githubConfig.branch || 'main';
    if (pathEl) pathEl.value = this.githubConfig.path || 'questions.json';
    if (tokenEl) tokenEl.value = this.githubConfig.token || '';
    if (autoSyncEl) autoSyncEl.checked = this.githubConfig.autoSync !== false;

    this.updateGitHubBadge();
  }

  saveGitHubConfig() {
    const repo = document.getElementById('gh-repo')?.value.trim() || '';
    const branch = document.getElementById('gh-branch')?.value.trim() || 'main';
    const path = document.getElementById('gh-path')?.value.trim().replace(/^\/+/, '') || 'questions.json';
    const token = document.getElementById('gh-token')?.value.trim() || '';
    const autoSync = document.getElementById('gh-auto-sync')?.checked !== false;

    this.githubConfig = { repo, branch, path, token, autoSync };
    localStorage.setItem(GITHUB_CONFIG_KEY, JSON.stringify(this.githubConfig));
    this.updateGitHubBadge();
    this.showToast('GitHub連携設定を保存しました');
  }

  updateGitHubBadge() {
    const badge = document.getElementById('github-sync-status');
    if (!badge) return;
    if (this.githubConfig?.repo && this.githubConfig?.token) {
      badge.textContent = `連携済み (${this.githubConfig.repo})`;
      badge.classList.add('connected');
    } else {
      badge.textContent = '未設定';
      badge.classList.remove('connected');
    }
  }

  async pushToGitHub(silent = false) {
    this.saveGitHubConfig();
    const { repo, branch, path, token } = this.githubConfig;

    if (!repo || !token) {
      if (!silent) {
        alert('GitHubリポジトリ名（例: acky-volley/english-archive）と Personal Access Token を入力してください。');
      }
      return;
    }

    const apiUrl = `https://api.github.com/repos/${repo}/contents/${path}`;
    const headers = {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28'
    };

    try {
      if (!silent) this.showToast('GitHubへ同期中...');

      let sha = undefined;
      const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(branch)}`, { headers });
      if (getRes.ok) {
        const fileData = await getRes.json();
        sha = fileData.sha;
      }

      const jsonStr = JSON.stringify(this.questions, null, 2);
      const base64Content = btoa(unescape(encodeURIComponent(jsonStr)));

      const body = {
        message: `Update ${path} (${this.questions.length} questions) via 共通テスト英語Rデータベース`,
        content: base64Content,
        branch
      };
      if (sha) body.sha = sha;

      const putRes = await fetch(apiUrl, {
        method: 'PUT',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });

      if (!putRes.ok) {
        const errData = await putRes.json().catch(() => ({}));
        throw new Error(errData.message || `HTTP ${putRes.status}`);
      }

      if (this.remoteQuestionsMap) {
        this.remoteQuestionsMap.clear();
        this.questions.forEach(q => {
          if (q && q.id) this.remoteQuestionsMap.set(q.id, q.updatedAt || q.createdAt || '');
        });
      }
      this.updateUnsyncedBanner();
      this.showToast('☁️ GitHubリポジトリへ同期（保存）しました！');
    } catch (err) {
      console.error('GitHub Sync Error:', err);
      if (!silent) {
        alert(
          `GitHubへの同期に失敗しました:\n${err.message}\n\nリポジトリ名・ブランチ名・トークンの権限(repo / contents:write)をご確認ください。`
        );
      } else {
        this.showToast(`⚠️ GitHub自動同期失敗: ${err.message}`);
      }
    }
  }

  async pullFromGitHub() {
    this.saveGitHubConfig();
    const { repo, branch, path, token } = this.githubConfig;

    if (!repo) {
      alert('GitHubリポジトリ名を入力してください。');
      return;
    }

    const apiUrl = `https://api.github.com/repos/${repo}/contents/${path}?ref=${encodeURIComponent(branch)}`;
    const headers = { Accept: 'application/vnd.github+json' };
    if (token) headers.Authorization = `Bearer ${token}`;

    try {
      this.showToast('GitHubから最新データを取得中...');
      const res = await fetch(apiUrl, { headers });
      if (!res.ok) throw new Error(`HTTP ${res.status} (ファイルが見つからないか権限がありません)`);

      const data = await res.json();
      const decodedStr = decodeURIComponent(escape(atob(data.content.replace(/\s/g, ''))));
      const remoteQuestions = JSON.parse(decodedStr);

      if (Array.isArray(remoteQuestions)) {
        if (this.remoteQuestionsMap) {
          this.remoteQuestionsMap.clear();
          remoteQuestions.forEach(rq => {
            if (rq && rq.id) this.remoteQuestionsMap.set(rq.id, rq.updatedAt || rq.createdAt || '');
          });
        }
        this.questions = remoteQuestions;
        this.saveQuestions(false);
        this.render();
        this.renderAdminTable();
        this.updateAdminCount();
        this.showToast(`☁️ GitHubから ${remoteQuestions.length} 問を読み込みました！`);
      }
    } catch (err) {
      alert(`GitHubからの取得に失敗しました:\n${err.message}`);
    }
  }

  // --------------------------------------------------------
  // データ管理・エクスポート / インポート
  // --------------------------------------------------------
  exportGitHubJson() {
    const dataStr =
      'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(this.questions, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', 'questions.json');
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    this.showToast('questions.json をダウンロードしました！');
  }

  exportBackup() {
    const backupData = {
      version: 2,
      app: 'EnglishArchive',
      exportedAt: new Date().toISOString(),
      questions: this.questions,
      statusMap: this.statusMap
    };
    const dataStr =
      'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(backupData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute(
      'download',
      `english-archive-backup-${new Date().toISOString().slice(0, 10)}.json`
    );
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    this.showToast('バックアップファイルを保存しました');
  }

  importBackup(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = e => {
      try {
        const json = JSON.parse(e.target.result);
        if (Array.isArray(json)) {
          this.questions = json;
        } else if (json.questions && Array.isArray(json.questions)) {
          this.questions = json.questions;
          if (json.statusMap) {
            this.statusMap = json.statusMap;
            this.saveStatus();
          }
        } else {
          alert('不正なJSON形式です。');
          return;
        }

        this.saveQuestions();
        this.renderAdminTable();
        this.updateAdminCount();
        this.showToast('バックアップから正常に復元しました！');
      } catch (err) {
        alert('ファイルの読み込みに失敗しました: ' + err.message);
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  }

  reloadSamples() {
    if (!confirm('現在のデータを破棄し、84ルール形式の初期サンプルを再読み込みしますか？')) return;
    this.questions = [...FALLBACK_QUESTIONS];
    this.statusMap = {};
    this.saveQuestions();
    this.saveStatus();
    this.renderAdminTable();
    this.updateAdminCount();
    this.showToast('初期サンプルを読み込みました');
  }

  resetAllData() {
    if (!confirm('本当にすべての問題データを削除しますか？この操作は元に戻せません。')) return;
    this.questions = [];
    this.statusMap = {};
    this.saveQuestions();
    this.saveStatus();
    this.renderAdminTable();
    this.updateAdminCount();
    this.showToast('すべてのデータを初期化しました');
  }

  // --------------------------------------------------------
  // ユーティリティ
  // --------------------------------------------------------
  escapeHtml(str) {
    if (!str) return '';
    return String(str).replace(
      /[&<>'"]/g,
      tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
  }

  refreshIcons() {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 2800);
  }
}

// アプリケーション起動
document.addEventListener('DOMContentLoaded', () => {
  window.app = new EnglishArchiveApp();
});
