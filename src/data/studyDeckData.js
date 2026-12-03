export const STUDY_CATEGORIES = [
  { id: 'All', labelEn: 'All', labelZh: '全部主題' },
  { id: 'Vocabulary', labelEn: 'Vocabulary', labelZh: '高階詞彙' },
  { id: 'Idioms & Phrasal', labelEn: 'Idioms & Phrasal', labelZh: '道地片語與慣用語' },
  { id: 'Grammar Nuance', labelEn: 'Grammar Nuance', labelZh: '進階語法語感' },
];

export const STUDY_DECK_DATA = [
  // ==========================================
  // 01. VOCABULARY (高階詞彙) — 6 Items
  // ==========================================
  {
    id: 'ephemeral-01',
    term: 'ephemeral',
    ipa: '/ɪˈfem.ər.əl/',
    partOfSpeech: 'adj.',
    partOfSpeechZh: '形容詞',
    category: 'Vocabulary',
    traditionalChineseMeaning: '轉瞬即逝的；短暫如朝露的',
    nuanceNoteEn:
      'Carries a poetic or analytical tone for phenomena whose beauty, hype, or relevance fades rapidly—more literary than "temporary".',
    nuanceNoteZh:
      '帶有文學與評論色彩，形容美好事物、網路熱潮或感官體驗極為短暫（比 temporary 更具感嘆與優雅語感）。',
    nuanceNote:
      'Poetic/analytical tone for phenomena whose beauty or relevance fades rapidly. / 帶文學與評論色彩，形容美好事物或熱潮迅速消逝，比 temporary 更雅緻。',
    exampleEn:
      'Viral social media trends are notoriously ephemeral, often vanishing from public memory within days.',
    exampleZh: '爆紅的社群媒體潮流出了名地轉瞬即逝，往往在數日內便從大眾記憶中淡出。',
    nearSynonyms: ['fleeting', 'transient', 'evanescent', 'short-lived'],
    constellationMeta: [
      { term: 'fleeting', zh: '飛逝的（重時間感）', relationEn: 'Time-focused', relationZh: '時間流逝' },
      { term: 'transient', zh: '暫留的；過客般的', relationEn: 'Formal / Neutral', relationZh: '正式中性' },
      { term: 'evanescent', zh: '如煙消散的', relationEn: 'Literary', relationZh: '文學雅詞' },
      { term: 'short-lived', zh: '壽命短暫的', relationEn: 'Everyday', relationZh: '日常通用' },
    ],
  },
  {
    id: 'ubiquitous-02',
    term: 'ubiquitous',
    ipa: '/juːˈbɪk.wɪ.təs/',
    partOfSpeech: 'adj.',
    partOfSpeechZh: '形容詞',
    category: 'Vocabulary',
    traditionalChineseMeaning: '無所不在的；隨處可見的',
    nuanceNoteEn:
      'Preferred in academic, tech, and cultural essays to describe technologies or habits that seem to exist everywhere simultaneously.',
    nuanceNoteZh:
      '常見於科技、文化與學術論述，形容某種技術、現象或設計幾乎滲透到每個角落，比 common 語氣更強烈。',
    nuanceNote:
      'Preferred in tech and cultural essays for phenomena present everywhere at once. / 常於科技與學術寫作形容滲透至各角落的現象，語氣強於 common。',
    exampleEn:
      'Contactless payment terminals have become ubiquitous across Taipei, from metro gates to night-market stalls.',
    exampleZh: '感應式支付終端機在台北已無所不在，從捷運閘門到夜市攤販隨處可見。',
    nearSynonyms: ['omnipresent', 'pervasive', 'universal', 'all-pervading'],
    constellationMeta: [
      { term: 'pervasive', zh: '滲透各處的（常指影響）', relationEn: 'Analytical', relationZh: '側重滲透力' },
      { term: 'omnipresent', zh: '無所不在的（莊重）', relationEn: 'Elevated', relationZh: '莊重修辭' },
      { term: 'universal', zh: '普遍適用的', relationEn: 'Scope-wide', relationZh: '範圍普及' },
      { term: 'all-pervading', zh: '瀰漫全境的', relationEn: 'Literary', relationZh: '書面修辭' },
    ],
  },
  {
    id: 'pragmatic-03',
    term: 'pragmatic',
    ipa: '/præɡˈmæt.ɪk/',
    partOfSpeech: 'adj.',
    partOfSpeechZh: '形容詞',
    category: 'Vocabulary',
    traditionalChineseMeaning: '務實的；講求實效的',
    nuanceNoteEn:
      'Signals high praise in leadership and policy contexts: prioritizing workable real-world outcomes over rigid ideology.',
    nuanceNoteZh:
      '在商務決策與公共政策中屬正面褒義詞，強調以可行結果為導向，而非拘泥於空泛理論或意識形態。',
    nuanceNote:
      'Positive executive register: prioritizing workable outcomes over rigid theory. / 商務與決策褒義詞，強調結果導向而非拘泥於空泛理論。',
    exampleEn:
      'Facing tight budget constraints, the engineering team adopted a pragmatic phased rollout instead of a risky rewrite.',
    exampleZh: '面對緊縮的預算限制，工程團隊採取了務實的分階段上線策略，而非高風險的全面重寫。',
    nearSynonyms: ['practical', 'realistic', 'level-headed', 'down-to-earth'],
    constellationMeta: [
      { term: 'practical', zh: '實際好用的', relationEn: 'Neutral', relationZh: '日常通用' },
      { term: 'realistic', zh: '切合現實的', relationEn: 'Objective', relationZh: '客觀評估' },
      { term: 'level-headed', zh: '冷靜穩健的', relationEn: 'Character', relationZh: '形容處事冷靜' },
      { term: 'down-to-earth', zh: '腳踏實地的', relationEn: 'Conversational', relationZh: '親切口語' },
    ],
  },
  {
    id: 'equivocal-04',
    term: 'equivocal',
    ipa: '/ɪˈkwɪv.ə.kəl/',
    partOfSpeech: 'adj.',
    partOfSpeechZh: '形容詞',
    category: 'Vocabulary',
    traditionalChineseMeaning: '模稜兩可的；刻意含糊其辭的',
    nuanceNoteEn:
      'Unlike "ambiguous" (which can be accidental), "equivocal" often implies deliberate vagueness to avoid commitment—or mixed scientific evidence.',
    nuanceNoteZh:
      '與單純語意不清的 ambiguous 不同，equivocal 常暗示說話者「刻意閃爍其辭以規避責任」，或指研究數據尚無定論。',
    nuanceNote:
      'Often implies deliberate vagueness to avoid commitment, unlike accidental ambiguity. / 常暗示刻意閃爍其辭以規避表態，或指證據正反參半。',
    exampleEn:
      'The spokesperson gave an equivocal reply when pressed on whether layoffs were planned for next quarter.',
    exampleZh: '當被追問下一季是否計畫裁員時，發言人給出了模稜兩可的回應。',
    nearSynonyms: ['ambiguous', 'evasive', 'noncommittal', 'cryptic'],
    constellationMeta: [
      { term: 'noncommittal', zh: '不置可否的', relationEn: 'Diplomatic', relationZh: '外交迴避' },
      { term: 'evasive', zh: '推託閃避的', relationEn: 'Critical', relationZh: '帶批評語氣' },
      { term: 'ambiguous', zh: '有歧義的（未必刻意）', relationEn: 'Semantic', relationZh: '語意雙關' },
      { term: 'cryptic', zh: '晦澀難解的', relationEn: 'Mysterious', relationZh: '謎樣隱晦' },
    ],
  },
  {
    id: 'ameliorate-05',
    term: 'ameliorate',
    ipa: '/əˈmiː.li.ə.reɪt/',
    partOfSpeech: 'v.',
    partOfSpeechZh: '動詞',
    category: 'Vocabulary',
    traditionalChineseMeaning: '改善；緩和（艱困或惡劣處境）',
    nuanceNoteEn:
      'Used strictly for making a bad, painful, or systemic problem better—never used for improving something already good (e.g., not "ameliorate my high score").',
    nuanceNoteZh:
      '專用於「減輕原本惡劣、痛苦或制度性的問題」，不可用於原本就良好的事物（例如不可說 ameliorate 最高分）。',
    nuanceNote:
      'Strictly for easing bad or systemic conditions, never for enhancing already-good things. / 專指改善惡劣或結構性困境，不用於錦上添花。',
    exampleEn:
      'Targeted urban greenways can significantly ameliorate summer heat-island effects in dense metropolitan districts.',
    exampleZh: '具針對性的都市綠廊規劃，能顯著緩和密集都會區夏季的熱島效應。',
    nearSynonyms: ['mitigate', 'alleviate', 'relieve', 'redress'],
    constellationMeta: [
      { term: 'mitigate', zh: '減輕（風險／衝擊）', relationEn: 'Risk / Policy', relationZh: '風險緩解' },
      { term: 'alleviate', zh: '舒緩（痛苦／負擔）', relationEn: 'Relief', relationZh: '減輕痛楚' },
      { term: 'relieve', zh: '解除；緩解', relationEn: 'Everyday', relationZh: '日常通用' },
      { term: 'redress', zh: '糾正；彌補不公', relationEn: 'Institutional', relationZh: '制度矯正' },
    ],
  },
  {
    id: 'fastidious-06',
    term: 'fastidious',
    ipa: '/fæˈstɪd.i.əs/',
    partOfSpeech: 'adj.',
    partOfSpeechZh: '形容詞',
    category: 'Vocabulary',
    traditionalChineseMeaning: '一絲不苟的；極度講究細節（甚至挑剔）的',
    nuanceNoteEn:
      'Sits right on the razor edge between "meticulous" (admirable precision) and "fussy" (hard to please); great for editors, chefs, and craftsmen.',
    nuanceNoteZh:
      '介於褒義 meticulous（嚴謹細膩）與微貶 fussy（吹毛求疵）之間，非常適合形容對品質近乎潔癖的設計師、主廚或編輯。',
    nuanceNote:
      'Balances admirable precision with demanding standards—ideal for craft and editorial rigor. / 兼具「嚴謹細膩」與「標準極高難討好」的微妙張力。',
    exampleEn:
      'Known for her fastidious typography standards, the creative director adjusted kerning down to half a pixel.',
    exampleZh: '以對字體排印一絲不苟聞名的創意總監，連半個像素的字距都親自微調。',
    nearSynonyms: ['meticulous', 'scrupulous', 'punctilious', 'exacting'],
    constellationMeta: [
      { term: 'meticulous', zh: '嚴謹細心的（純褒義）', relationEn: 'Praise', relationZh: '正面讚賞' },
      { term: 'exacting', zh: '要求極為嚴格的', relationEn: 'Demanding', relationZh: '標準嚴苛' },
      { term: 'scrupulous', zh: '審慎正直的', relationEn: 'Ethical / Exact', relationZh: '道德與細節並重' },
      { term: 'punctilious', zh: '拘泥禮節與規矩的', relationEn: 'Formal', relationZh: '講究禮數' },
    ],
  },

  // ==========================================
  // 02. IDIOMS & PHRASAL (道地片語與慣用語) — 6 Items
  // ==========================================
  {
    id: 'read-between-lines-07',
    term: 'read between the lines',
    ipa: '/riːd bɪˈtwiːn ðə laɪnz/',
    partOfSpeech: 'idiom',
    partOfSpeechZh: '慣用語',
    category: 'Idioms & Phrasal',
    traditionalChineseMeaning: '體會言外之意；讀出弦外之音',
    nuanceNoteEn:
      'Natural across both professional negotiations and everyday conversation when the true message is implied rather than stated outright.',
    nuanceNoteZh:
      '商務談判與日常對話皆極常用，指從委婉措辭、沉默或語氣轉折中推敲出對方未明說的真實意圖。',
    nuanceNote:
      'Inferring unspoken intentions from subtle cues in diplomatic or everyday speech. / 從委婉措辭或態度中推敲未明說的真實意圖，商務日常皆宜。',
    exampleEn:
      'Reading between the lines of the board memo, we realized a major strategic pivot was already underway.',
    exampleZh: '從董事會備忘錄的字裡行間讀出弦外之音後，我們意識到重大策略轉型早已展開。',
    nearSynonyms: ['infer the subtext', 'catch the drift', 'pick up on cues', 'discern'],
    constellationMeta: [
      { term: 'infer the subtext', zh: '推論潛台詞', relationEn: 'Analytical', relationZh: '分析語域' },
      { term: 'catch the drift', zh: '聽懂大意／風向', relationEn: 'Casual', relationZh: '輕鬆口語' },
      { term: 'pick up on cues', zh: '察覺細微暗示', relationEn: 'Social', relationZh: '人際敏銳' },
      { term: 'discern', zh: '洞察；辨識', relationEn: 'Formal', relationZh: '書面正式' },
    ],
  },
  {
    id: 'cut-to-the-chase-08',
    term: 'cut to the chase',
    ipa: '/kʌt tə ðə tʃeɪs/',
    partOfSpeech: 'idiom',
    partOfSpeechZh: '慣用語',
    category: 'Idioms & Phrasal',
    traditionalChineseMeaning: '切入正題；開門見山',
    nuanceNoteEn:
      'Originated in silent-film editing; brisk and energetic in meetings when used on oneself ("Let me cut to the chase"), though blunt if barked at superiors.',
    nuanceNoteZh:
      '源自早期電影剪輯術語；用於自己（「容我直接切入重點」）顯得俐落高效，但若直接對長官說則略顯催促生硬。',
    nuanceNote:
      'Brisk and decisive when applied to oneself in meetings; avoid sounding brusque toward seniors. / 用於自身發言顯得俐落高效，對上司使用則需注意禮貌。',
    exampleEn:
      'Since everyone is short on time today, let me cut to the chase and share our three launch blockers.',
    exampleZh: '既然大家今天時間緊迫，容我直接切入正題，說明目前影響上線的三個關鍵瓶頸。',
    nearSynonyms: ['get to the point', 'skip the preamble', 'cut the small talk', 'be direct'],
    constellationMeta: [
      { term: 'get to the point', zh: '講重點', relationEn: 'Direct', relationZh: '直白通用' },
      { term: 'skip the preamble', zh: '省去開場白', relationEn: 'Executive', relationZh: '會議正式' },
      { term: 'cut the small talk', zh: '省去寒暄', relationEn: 'Colloquial', relationZh: '直接口語' },
      { term: 'be direct', zh: '直截了當地說', relationEn: 'Neutral', relationZh: '中性標準' },
    ],
  },
  {
    id: 'iron-out-09',
    term: 'iron out',
    ipa: '/ˈaɪ.ərn aʊt/',
    partOfSpeech: 'phrasal v.',
    partOfSpeechZh: '動詞片語',
    category: 'Idioms & Phrasal',
    traditionalChineseMeaning: '撫平、解決（細節問題、漏洞或分歧）',
    nuanceNoteEn:
      'Visual metaphor of smoothing wrinkles from fabric; typically collocates with "bugs", "wrinkles", "glitches", or "final details" before launch.',
    nuanceNoteZh:
      '源自「燙平衣物皺摺」的意象，最常與細節問題（details, bugs, differences）搭配，指正式發布前的微調與收尾磨合。',
    nuanceNote:
      'Collocates with details, bugs, or differences—resolving remaining wrinkles before finalizing. / 常搭配 details、bugs 或分歧，指正式定案前的細節磨合。',
    exampleEn:
      'Both legal teams met on Friday afternoon to iron out the remaining licensing clauses before signing.',
    exampleZh: '雙方律師團隊於週五下午會面，在正式簽約前撫平剩餘的授權條款分歧。',
    nearSynonyms: ['resolve', 'smooth over', 'work out', 'settle'],
    constellationMeta: [
      { term: 'work out', zh: '商討解決', relationEn: 'Everyday', relationZh: '口語高頻' },
      { term: 'smooth over', zh: '緩和摩擦', relationEn: 'Interpersonal', relationZh: '人際安撫' },
      { term: 'resolve', zh: '正式解決', relationEn: 'Formal', relationZh: '正式書面' },
      { term: 'settle', zh: '敲定；平息', relationEn: 'Legal / Business', relationZh: '商務定案' },
    ],
  },
  {
    id: 'play-devils-advocate-10',
    term: "play devil's advocate",
    ipa: '/pleɪ ˈdev.əlz ˈæd.və.kət/',
    partOfSpeech: 'idiom',
    partOfSpeechZh: '慣用語',
    category: 'Idioms & Phrasal',
    traditionalChineseMeaning: '故意唱反調（以壓力測試論點完整性）',
    nuanceNoteEn:
      'A diplomatic framing device in brainstorming: lets you challenge a popular plan constructively without appearing personally hostile.',
    nuanceNoteZh:
      '極佳的職場溝通緩衝語：在團隊一面倒贊成時，先聲明「我來扮演反方視角」，便能理性提出風險而不傷和氣。',
    nuanceNote:
      'Constructive framing tool to stress-test ideas in meetings without sounding confrontational. / 職場高情商緩衝語，能理性提出反面風險而不顯得針對個人。',
    exampleEn:
      "Just to play devil's advocate for a moment—what happens to retention if power users dislike the new pricing tier?",
    exampleZh: '容我暫時唱個反調做壓力測試：萬一重度用戶反感新的定價方案，留存率會受到什麼衝擊？',
    nearSynonyms: ['stress-test the argument', 'counter-question', 'probe assumptions', 'challenge'],
    constellationMeta: [
      { term: 'probe assumptions', zh: '檢視前提假設', relationEn: 'Analytical', relationZh: '策略分析' },
      { term: 'stress-test', zh: '對論點做壓力測試', relationEn: 'Product / Tech', relationZh: '產品思維' },
      { term: 'counter-question', zh: '提出反詰', relationEn: 'Debate', relationZh: '思辨討論' },
      { term: 'challenge', zh: '質疑；挑戰', relationEn: 'Direct', relationZh: '直接質疑' },
    ],
  },
  {
    id: 'weather-the-storm-11',
    term: 'weather the storm',
    ipa: '/ˈweð.ər ðə stɔːrm/',
    partOfSpeech: 'idiom',
    partOfSpeechZh: '慣用語',
    category: 'Idioms & Phrasal',
    traditionalChineseMeaning: '安然渡過危機；撐過風暴難關',
    nuanceNoteEn:
      'Here "weather" functions as a transitive verb meaning "endure safely". Conveys resilience through macro downturns or personal crises.',
    nuanceNoteZh:
      '此處的 weather 作及物動詞，意為「經受住風雨考驗」。常用於形容企業撐過景氣寒冬或個人挺過重大危機。',
    nuanceNote:
      '"Weather" acts as a verb meaning to endure safely through turbulence or downturns. / weather 此處為動詞「經受住」，常指挺過經濟寒冬或公關危機。',
    exampleEn:
      'Companies with healthy cash reserves were far better positioned to weather the storm of supply-chain disruptions.',
    exampleZh: '擁有穩健現金儲備的企業，更有能力安然渡過供應鏈中斷的風暴。',
    nearSynonyms: ['ride out', 'endure', 'persevere through', 'withstand'],
    constellationMeta: [
      { term: 'ride out', zh: '安然撐過（動盪）', relationEn: 'Phrasal', relationZh: '道地片語' },
      { term: 'withstand', zh: '抵禦；承受住', relationEn: 'Resilient', relationZh: '強韌抗壓' },
      { term: 'endure', zh: '忍耐；經受', relationEn: 'Formal', relationZh: '持久承受' },
      { term: 'persevere through', zh: '堅毅挺過', relationEn: 'Inspirational', relationZh: '堅毅不拔' },
    ],
  },
  {
    id: 'hinge-on-12',
    term: 'hinge on',
    ipa: '/hɪndʒ ɒn/',
    partOfSpeech: 'phrasal v.',
    partOfSpeechZh: '動詞片語',
    category: 'Idioms & Phrasal',
    traditionalChineseMeaning: '完全取決於；成敗關鍵在於',
    nuanceNoteEn:
      'Stronger and sharper than "depend on": evokes a door turning on a single decisive pivot point.',
    nuanceNoteZh:
      '源自「門軸（hinge）」意象，比一般 depend on 更強調「牽一髮而動全身的單一決定性關鍵」。亦可用 hinge upon。',
    nuanceNote:
      'Sharper than "depend on"—highlights a single decisive pivot determining success or failure. / 比 depend on 更具畫面感，強調決定成敗的單一關鍵支點。',
    exampleEn:
      'The credibility of the entire clinical study hinges on whether independent labs can replicate its findings.',
    exampleZh: '整份臨床研究的公信力，完全取決於獨立實驗室能否重現其研究結果。',
    nearSynonyms: ['pivot on', 'rest on', 'depend upon', 'turn on'],
    constellationMeta: [
      { term: 'pivot on', zh: '以…為核心樞紐', relationEn: 'Strategic', relationZh: '策略支點' },
      { term: 'rest on', zh: '建立在…基礎上', relationEn: 'Foundational', relationZh: '基礎依託' },
      { term: 'turn on', zh: '視…而定（法律／論辯）', relationEn: 'Legal / Crisp', relationZh: '論辯轉折' },
      { term: 'depend upon', zh: '依賴；取決於', relationEn: 'Formal', relationZh: '標準正式' },
    ],
  },

  // ==========================================
  // 03. GRAMMAR NUANCE (進階語法語感) — 6 Items
  // ==========================================
  {
    id: 'were-it-not-for-13',
    term: 'Were it not for...',
    ipa: '/wɜːr ɪt nɒt fɔːr/',
    partOfSpeech: 'subjunctive inversion',
    partOfSpeechZh: '假設語氣倒裝',
    category: 'Grammar Nuance',
    traditionalChineseMeaning: '若非…；要不是（當下有…的協助）',
    nuanceNoteEn:
      'Inverted present counterfactual replacing "If it were not for...". Followed by a noun phrase; use "Had it not been for..." for past events.',
    nuanceNoteZh:
      '省略 if 將 were 移至句首的高階倒裝，用於「與現在事實相反」的假設，後接名詞片語；若指過去事件則須改用 Had it not been for...。',
    nuanceNote:
      'Present counterfactual inversion (+ noun phrase); elevates essays over plain "Without...". / 與現在事實相反的優雅倒裝（後接名詞），過去事實則用 Had it not been for。',
    exampleEn:
      'Were it not for open-source browser engines, running quantized language models locally would remain impractical.',
    exampleZh: '若非開源瀏覽器引擎的發展，在本機端執行量化語言模型至今仍難以實現。',
    nearSynonyms: ['If it were not for', 'But for', 'Absent', 'Had it not been for'],
    constellationMeta: [
      { term: 'If it were not for', zh: '若非（標準未倒裝）', relationEn: 'Standard', relationZh: '標準假設句' },
      { term: 'Had it not been for', zh: '當時若非（過去事實相反）', relationEn: 'Past Tense', relationZh: '過去假設倒裝' },
      { term: 'But for', zh: '要不是（精簡書面）', relationEn: 'Concise Formal', relationZh: '精煉書面' },
      { term: 'Absent', zh: '在缺乏…的情況下', relationEn: 'Legal / Policy', relationZh: '法政正式語' },
    ],
  },
  {
    id: 'not-only-inversion-14',
    term: 'Not only + Aux + S + V...',
    ipa: '/nɒt ˈəʊn.li ... bʌt ˈɔːl.səʊ/',
    partOfSpeech: 'negative inversion',
    partOfSpeechZh: '否定副詞句首倒裝',
    category: 'Grammar Nuance',
    traditionalChineseMeaning: '不僅…，而且更…（句首強調倒裝）',
    nuanceNoteEn:
      'Placing "Not only" at sentence-initial position triggers subject–auxiliary inversion in the first clause ONLY; the "but... also" clause stays normal order.',
    nuanceNoteZh:
      '當 Not only 置於句首時，前半子句必須採「助動詞 + 主詞 + 原形動詞」疑問倒裝，但後半段 but (also) 子句須維持正常語序，切勿雙重倒裝。',
    nuanceNote:
      'Invert ONLY the first clause ("Not only did it save..."); keep the second clause in standard order. / 僅前半句需助動詞倒裝，後半句維持正常主詞＋動詞語序。',
    exampleEn:
      'Not only does local caching eliminate network latency, but it also preserves complete user privacy.',
    exampleZh: '本機快取不僅消除了網路延遲，更完整保障了使用者的個人隱私。',
    nearSynonyms: ['No sooner... than', 'Seldom + Aux', 'Rarely + Aux', 'Furthermore'],
    constellationMeta: [
      { term: 'Rarely + Aux', zh: '極少…（頻率否定倒裝）', relationEn: 'Parallel Rule', relationZh: '同類倒裝規則' },
      { term: 'Seldom + Aux', zh: '鮮少…（書面強調）', relationEn: 'Formal', relationZh: '正式強調倒裝' },
      { term: 'No sooner... than', zh: '一…就立刻…', relationEn: 'Time Inversion', relationZh: '時間緊接倒裝' },
      { term: 'Furthermore', zh: '此外；再者', relationEn: 'Discourse Link', relationZh: '遞進轉折詞' },
    ],
  },
  {
    id: 'had-i-known-15',
    term: 'Had + S + p.p. ...',
    ipa: '/hæd aɪ nəʊn/',
    partOfSpeech: 'past counterfactual',
    partOfSpeechZh: '過去假設省略 if 倒裝',
    category: 'Grammar Nuance',
    traditionalChineseMeaning: '假使當時早知道／要是當初…的話',
    nuanceNoteEn:
      'Replaces "If + S + had + p.p." in third conditionals. Notice that negative forms place "not" AFTER the subject ("Had we not backed up...", never "Hadn\'t we...").',
    nuanceNoteZh:
      '第三條件句省略 if 的高階寫法。關鍵陷阱：否定時 not 必須放在主詞之後（Had we not...），絕不可縮寫成 Hadn\'t we...！',
    nuanceNote:
      'In negative inversion, place "not" AFTER the subject ("Had we not tested"), never contract to "Hadn\'t". / 否定倒裝時 not 必置於主詞後（Had we not...），不可用縮寫 Hadn\'t。',
    exampleEn:
      'Had we anticipated the surge in international traffic, we would have provisioned regional edge servers earlier.',
    exampleZh: '假使我們當初預見國際流量暴增，就會提早部署區域邊緣伺服器了。',
    nearSynonyms: ['If we had known', 'With hindsight', 'In retrospect', 'Were it not for'],
    constellationMeta: [
      { term: 'If we had known', zh: '若我們當時知道', relationEn: 'Uninverted', relationZh: '標準未倒裝' },
      { term: 'In retrospect', zh: '事後回顧起來', relationEn: 'Reflective', relationZh: '事後省思' },
      { term: 'With hindsight', zh: '從事後諸葛角度看', relationEn: 'Idiomatic', relationZh: '回顧檢討' },
      { term: 'Were it not for', zh: '若非（現在假設倒裝）', relationEn: 'Present Pair', relationZh: '現在假設對照' },
    ],
  },
  {
    id: 'little-did-they-realize-16',
    term: 'Little did + S + V...',
    ipa: '/ˈlɪt.əl dɪd ðeɪ ˈrɪə.laɪz/',
    partOfSpeech: 'restrictive adverbial',
    partOfSpeechZh: '否定意義副詞倒裝',
    category: 'Grammar Nuance',
    traditionalChineseMeaning: '（某人）萬萬沒想到…；渾然不知…',
    nuanceNoteEn:
      'Dramatic narrative device pairing "Little" with verbs of cognition ("know", "realize", "suspect", "imagine") to foreshadow an unexpected twist.',
    nuanceNoteZh:
      '極具張力的敘事句型，專門搭配認知動詞（know, realize, suspect, imagine），用來鋪陳「當事人當下毫不知情，隨後卻發生驚人轉折」。',
    nuanceNote:
      'Pairs "Little" with verbs of cognition (know, realize, suspect) to highlight dramatic irony. / 專搭配認知動詞（know, realize, suspect），營造渾然不知的敘事張力。',
    exampleEn:
      'Little did the researchers realize that a minor calibration anomaly would unlock an entirely new catalyst.',
    exampleZh: '研究人員萬萬沒想到，一個微小的校準異常竟意外開啟了全新催化劑的發現。',
    nearSynonyms: ['Unbeknownst to them', 'Never did they suspect', 'Hardly had they', 'Scarcely'],
    constellationMeta: [
      { term: 'Unbeknownst to them', zh: '在他們毫不知情之下', relationEn: 'Narrative', relationZh: '書面敘事' },
      { term: 'Never did they suspect', zh: '他們從未起疑', relationEn: 'Emphatic', relationZh: '強烈否定倒裝' },
      { term: 'Hardly had they', zh: '他們剛一…就…', relationEn: 'Sequence', relationZh: '時序緊接倒裝' },
      { term: 'Scarcely', zh: '幾乎不；剛…就…', relationEn: 'Literary', relationZh: '文學副詞' },
    ],
  },
  {
    id: 'should-you-require-17',
    term: 'Should + S + V (base)...',
    ipa: '/ʃʊd juː rɪˈkwaɪər/',
    partOfSpeech: 'formal conditional',
    partOfSpeechZh: '正式條件語氣倒裝',
    category: 'Grammar Nuance',
    traditionalChineseMeaning: '萬一…；若您需要…（禮貌商務條件句）',
    nuanceNoteEn:
      'Polite first-conditional inversion replacing "If you should...". Always takes the bare infinitive ("Should the server fail", NOT "fails")!',
    nuanceNoteZh:
      '商務書信與正式公告必備句型，暗示可能性較低或語氣更客氣。注意：無論主詞單複數，動詞一律用「原形動詞」（Should the system fail）。',
    nuanceNote:
      'Polite formal conditional; always uses bare infinitive even with singular subjects ("Should an issue arise"). / 商務禮貌條件句，第三人稱單數主詞後仍須接「原形動詞」。',
    exampleEn:
      'Should any discrepancies arise during the audit, please notify the compliance officer immediately.',
    exampleZh: '稽核期間若出現任何數據出入，請立即通知法遵長。',
    nearSynonyms: ['In the event that', 'If need be', 'Provided that', 'On condition that'],
    constellationMeta: [
      { term: 'In the event that', zh: '萬一發生…情況', relationEn: 'Contractual', relationZh: '合約正式語' },
      { term: 'Provided that', zh: '只要；在…前提下', relationEn: 'Stipulation', relationZh: '條件前提' },
      { term: 'If need be', zh: '如有必要的話', relationEn: 'Concise Idiom', relationZh: '精煉慣用語' },
      { term: 'On condition that', zh: '以…為交換條件', relationEn: 'Strict', relationZh: '嚴格附帶條件' },
    ],
  },
  {
    id: 'much-as-i-admire-18',
    term: 'Much as + S + V...',
    ipa: '/mʌtʃ æz aɪ ədˈmaɪər/',
    partOfSpeech: 'concessive clause',
    partOfSpeechZh: '讓步子句高階句型',
    category: 'Grammar Nuance',
    traditionalChineseMeaning: '儘管我非常…；雖然極度…（但仍不得不…）',
    nuanceNoteEn:
      'Sophisticated diplomatic softener before delivering disagreement: validates the other side strongly first ("Much as I respect the vision, the timeline is unrealistic").',
    nuanceNoteZh:
      '極高明的「先褒後轉折」外交句型：在提出異議或拒絕前，先誠懇肯定對方價值，語氣比單純用 Although 更成熟圓融。',
    nuanceNote:
      'Diplomatic concession validating merit before stating a firm objection—warmer than "Although". / 先誠懇肯定再委婉轉折的高情商讓步句型，比 Although 更具分寸。',
    exampleEn:
      'Much as I admire the ambition behind this redesign, shipping it without usability testing carries too much risk.',
    exampleZh: '儘管我非常欽佩這次改版背後的企圖心，但在未經易用性測試下直接上線風險實在過高。',
    nearSynonyms: ['Albeit', 'Notwithstanding', 'While I appreciate', 'Even though'],
    constellationMeta: [
      { term: 'While I appreciate', zh: '雖然我理解並感激…', relationEn: 'Diplomatic', relationZh: '商務委婉轉折' },
      { term: 'Albeit', zh: '儘管（後接形容詞／片語）', relationEn: 'Compact Formal', relationZh: '精簡書面連接' },
      { term: 'Notwithstanding', zh: '儘管有…（介系詞）', relationEn: 'Legal / Academic', relationZh: '法學學術語' },
      { term: 'Even though', zh: '即使；儘管', relationEn: 'General', relationZh: '日常通用' },
    ],
  },
];
