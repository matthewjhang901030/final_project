export const TUTOR_KNOWLEDGE_BASE = {
  'ephemeral-01': {
    collocations: [
      { en: 'ephemeral beauty', zh: '轉瞬即逝的美' },
      { en: 'ephemeral viral fame', zh: '曇花一現的爆紅名聲' },
      { en: 'ephemeral blossoms', zh: '朝開暮謝的花朵' },
    ],
    pitfallEn:
      'Avoid using "ephemeral" for mundane administrative schedules (say "temporary password", NOT "ephemeral password", unless in cryptography/ephemeral keys).',
    pitfallZh:
      '避免將 ephemeral 用於一般行政事務（例如「臨時通行證」應說 temporary pass；但在資安領域 ephemeral key「臨時金鑰」則是專業術語）。',
    matchRegex: /\bephemeral(ly|ity)?\b/i,
    sampleDraft: 'Cherry blossoms are ephemeral, reminding us to savor brief moments of calm.',
    formalDialogue: {
      contextEn: 'Cultural Brand Strategy Briefing',
      contextZh: '品牌文化策略簡報',
      turns: [
        {
          speaker: 'Director Lin',
          en: 'Should we anchor our Q4 campaign around this week’s viral audio meme?',
          zh: '我們該以這週爆紅的迷因音效作為第四季行銷主軸嗎？',
        },
        {
          speaker: 'Lead Strategist',
          en: 'I advise against it—algorithmic micro-trends are too ephemeral to sustain a three-month product launch.',
          zh: '我不建議這麼做——演算法帶動的微型潮流太過轉瞬即逝，難以支撐為期三個月的新品上市。',
        },
      ],
    },
    casualDialogue: {
      contextEn: 'Weekend Gallery Walk',
      contextZh: '週末美術館散步閒聊',
      turns: [
        {
          speaker: 'Maya',
          en: 'Why did the artist sculpt the entire installation out of melting river ice?',
          zh: '為什麼這位藝術家要用融化中的河冰來雕刻整座裝置藝術呀？',
        },
        {
          speaker: 'Ethan',
          en: 'That’s the magic of it—the whole piece is deliberately ephemeral, so nobody sees the exact same shape twice.',
          zh: '這正是迷人之處——整件作品刻意設計成轉瞬即逝的型態，沒有人會看到完全相同的輪廓。',
        },
      ],
    },
  },

  'ubiquitous-02': {
    collocations: [
      { en: 'ubiquitous computing', zh: '無所不在的普及運算' },
      { en: 'become ubiquitous across...', zh: '在…各地變得隨處可見' },
      { en: 'ubiquitous QR codes', zh: '隨處可見的行動條碼' },
    ],
    pitfallEn:
      'Pronunciation trap: starts with /juː/ ("yoo-BIK-wih-tuhs"), so it takes the article "a ubiquitous feature", NEVER "an ubiquitous".',
    pitfallZh:
      '發音與冠詞陷阱：字首發子音 /juː/（讀如 you），因此不定冠詞必須用 "a ubiquitous..."，絕不可寫成 "an ubiquitous"！',
    matchRegex: /\bubiquit(ous|ously|y)\b/i,
    sampleDraft: 'QR-code ordering has become ubiquitous in bustling urban cafes.',
    formalDialogue: {
      contextEn: 'Fintech Industry Panel',
      contextZh: '金融科技產業論壇',
      turns: [
        {
          speaker: 'Moderator',
          en: 'How has consumer checkout behavior shifted across East Asia over the past five years?',
          zh: '過去五年間，東亞市場的消費者結帳習慣出現了什麼轉變？',
        },
        {
          speaker: 'Panelist',
          en: 'Mobile wallets have become truly ubiquitous, reducing cash handling costs even for micro-merchants.',
          zh: '行動錢包已真正達到無所不在的普及程度，連微型攤商的現金處理成本都大幅降低。',
        },
      ],
    },
    casualDialogue: {
      contextEn: 'Chatting at a Coffee Shop',
      contextZh: '咖啡廳日常對話',
      turns: [
        {
          speaker: ' Chloe',
          en: 'I swear I hear this exact lo-fi synth track in every single vlog lately.',
          zh: '我發誓最近幾乎每一支 Vlog 都會聽到這首一模一樣的 Lo-Fi 背景音樂。',
        },
        {
          speaker: 'Liam',
          en: 'Right? Ever since it went free-to-use, it’s been completely ubiquitous.',
          zh: '對吧？自從它開放免費授權之後，簡直變得無所不在。',
        },
      ],
    },
  },

  'pragmatic-03': {
    collocations: [
      { en: 'a pragmatic compromise', zh: '務實的折衷方案' },
      { en: 'take a pragmatic approach', zh: '採取務實做法' },
      { en: 'pragmatic decision-making', zh: '講求實效的決策' },
    ],
    pitfallEn:
      'Do not confuse "pragmatic" (practical, results-oriented) with linguistic "pragmatics" (how context shapes meaning), though both share the same Greek root.',
    pitfallZh:
      '注意區分日常商務的 pragmatic（務實重效）與語言學專有名詞 pragmatics（語用學：研究語境如何影響言外之意）。',
    matchRegex: /\bpragmat(ic|ically|ism|ist)\b/i,
    sampleDraft: 'Taking a pragmatic view, we shipped the core workflow first and deferred cosmetic polish.',
    formalDialogue: {
      contextEn: 'Engineering Architecture Sync',
      contextZh: '工程架構決策會議',
      turns: [
        {
          speaker: 'CTO',
          en: 'Should we build a custom distributed queue from scratch before launch?',
          zh: '我們需要在產品上線前從零自建一套分散式佇列系統嗎？',
        },
        {
          speaker: 'Staff Engineer',
          en: 'Let’s stay pragmatic—managed cloud queues cover our current scale and free us to focus on core product quality.',
          zh: '我們保持務實吧——現成的雲端託管服務足以支撐目前流量，也能讓團隊專注打磨核心產品品質。',
        },
      ],
    },
    casualDialogue: {
      contextEn: 'Packing for a Typhoon-Season Trip',
      contextZh: '颱風季出遊打包討論',
      turns: [
        {
          speaker: 'Noah',
          en: 'Are you really wearing waterproof trail shoes instead of your white sneakers?',
          zh: '你真的要穿防水健行鞋，不穿那雙帥氣白球鞋嗎？',
        },
        {
          speaker: 'Ava',
          en: 'Just being pragmatic! One afternoon downpour and white canvas is ruined.',
          zh: '講求務實嘛！只要來場午後雷陣雨，白帆布鞋就徹底報銷了。',
        },
      ],
    },
  },

  'equivocal-04': {
    collocations: [
      { en: 'an equivocal response', zh: '模稜兩可的答覆' },
      { en: 'equivocal clinical findings', zh: '尚無定論的臨床數據' },
      { en: 'remain deliberately equivocal', zh: '刻意保持含糊不表態' },
    ],
    pitfallEn:
      'Remember its antonym "unequivocal" ("an unequivocal success" = 毫無疑問的成功), which is also super high-value in formal writing.',
    pitfallZh:
      '可同步記住其反義詞 unequivocal（明確果斷、毫無疑問的），例如 an unequivocal apology（毫不含糊的誠懇道歉）。',
    matchRegex: /\b(un)?equivocal(ly)?\b/i,
    sampleDraft: 'Because the lab results remained equivocal, the committee requested a second trial.',
    formalDialogue: {
      contextEn: 'Earnings Call Q&A',
      contextZh: '財報法說會問答環節',
      turns: [
        {
          speaker: 'Analyst',
          en: 'Did management commit to maintaining the current dividend ratio next year?',
          zh: '管理層是否承諾明年維持目前的股利配發率？',
        },
        {
          speaker: 'Portfolio Manager',
          en: 'Their wording was noticeably equivocal, suggesting they want flexibility if capital expenditures rise.',
          zh: '他們的措辭明顯模稜兩可，顯示若資本支出增加，管理層希望保留調整彈性。',
        },
      ],
    },
    casualDialogue: {
      contextEn: 'Texting About Dinner Plans',
      contextZh: '討論聚餐邀約的對話',
      turns: [
        {
          speaker: 'Zoe',
          en: 'Did Kevin actually say yes to Saturday’s hike, or did he dodge again?',
          zh: 'Kevin 到底有沒有答應週六去爬山，還是又在閃避了？',
        },
        {
          speaker: 'Leo',
          en: 'Super equivocal—he hit me with "Let’s play it by ear," which usually means no.',
          zh: '超級含糊其辭——他回我一句「到時候看情況」，這通常就是不會去的意思。',
        },
      ],
    },
  },

  'ameliorate-05': {
    collocations: [
      { en: 'ameliorate living conditions', zh: '改善惡劣生活條件' },
      { en: 'ameliorate systemic bottlenecks', zh: '緩解系統性瓶頸' },
      { en: 'steps to ameliorate poverty', zh: '減緩貧困的措施' },
    ],
    pitfallEn:
      'Transitive verb—do NOT add "on" or "up" ("ameliorate the crisis", NOT "ameliorate on the crisis"). Use only for negative conditions.',
    pitfallZh:
      'ameliorate 為及物動詞，後方直接接受詞（ameliorate the shortage），切勿誤加介系詞 on 或 up，且受詞必須是負面困境。',
    matchRegex: /\bameliorat(e|es|ed|ing|ion)\b/i,
    sampleDraft: 'Expanded night-bus routes helped ameliorate late-shift commuting stress for hospital staff.',
    formalDialogue: {
      contextEn: 'Public Health Policy Hearing',
      contextZh: '公共衛生政策聽證會',
      turns: [
        {
          speaker: 'Committee Chair',
          en: 'What immediate measures can rural clinics take while awaiting new medical staff?',
          zh: '在等待新進醫護人員到任期間，偏鄉診所能採取哪些立即對策？',
        },
        {
          speaker: 'Health Commissioner',
          en: 'Telemedicine triage hubs can substantially ameliorate wait-time pressure for chronic-care patients.',
          zh: '遠距醫療分流中心能大幅緩和慢性病患候診過久的壓力。',
        },
      ],
    },
    casualDialogue: {
      contextEn: 'Office Ergonomics Chat',
      contextZh: '辦公室久坐酸痛閒聊',
      turns: [
        {
          speaker: 'Hannah',
          en: 'How’s your wrist soreness after switching to that vertical mouse?',
          zh: '換了那顆垂直滑鼠之後，你的手腕痠痛有好一點嗎？',
        },
        {
          speaker: 'Ryan',
          en: 'Honestly, it really helped ameliorate the strain during long coding sprints.',
          zh: '老實說真的改善很多，長時間寫程式時緊繃感減輕了不少。',
        },
      ],
    },
  },

  'fastidious-06': {
    collocations: [
      { en: 'fastidious attention to detail', zh: '對細節一絲不苟的講究' },
      { en: 'fastidious about hygiene / craft', zh: '對衛生／工藝極度講究' },
      { en: 'a fastidious editor', zh: '標準極高的嚴謹編輯' },
    ],
    pitfallEn:
      'Usually pairs with the preposition "about" or "in" ("fastidious about coffee extraction", "fastidious in his record-keeping").',
    pitfallZh:
      '形容人對某事極度講究時，常搭配介系詞 about 或 in（例如 fastidious about sound quality 對音質極為挑剔講究）。',
    matchRegex: /\bfastidious(ly|ness)?\b/i,
    sampleDraft: 'Baristas at specialty roasteries are fastidious about water temperature and grind uniformity.',
    formalDialogue: {
      contextEn: 'Watchmaking Documentary Interview',
      contextZh: '高級製錶紀錄片訪談',
      turns: [
        {
          speaker: 'Interviewer',
          en: 'Why does assembling a single mechanical movement require nearly four weeks?',
          zh: '為什麼組裝一枚機械機芯需要耗時將近四週？',
        },
        {
          speaker: 'Master Horologist',
          en: 'Our artisans are fastidious about hand-chamfering even internal bridges that the owner will never see.',
          zh: '我們的工匠極度一絲不苟，連錶主永遠看不見的內部夾板都堅持手工倒角打磨。',
        },
      ],
    },
    casualDialogue: {
      contextEn: 'Roommate Kitchen Chat',
      contextZh: '室友廚房日常對話',
      turns: [
        {
          speaker: 'Sam',
          en: 'Did you seriously weigh your pour-over beans to a tenth of a gram?',
          zh: '你認真的嗎？手沖咖啡豆竟然精準秤到小數點後第一位？',
        },
        {
          speaker: 'Jade',
          en: 'Guilty! I’m super fastidious about my morning brew—it’s my daily ritual.',
          zh: '承認！我對早晨這杯手沖超級龜毛講究——這是我的每日儀式感。',
        },
      ],
    },
  },

  'read-between-lines-07': {
    collocations: [
      { en: 'read between the lines of...', zh: '讀出…字裡行間的弦外之音' },
      { en: 'if you read between the lines', zh: '如果你細品其中的言外之意' },
      { en: 'learn to read between the lines', zh: '學會察言觀色聽懂潛台詞' },
    ],
    pitfallEn:
      'Always plural "lines" ("read between the lines", NEVER "read between the line").',
    pitfallZh:
      '務必使用複數 lines（因為必須有兩行以上才有「行與行之間」的空白），切勿誤寫為單數 line！',
    matchRegex: /\bread(s|ing)?\s+between\s+the\s+lines\b/i,
    sampleDraft: 'If you read between the lines of his polite email, he is declining the partnership.',
    formalDialogue: {
      contextEn: 'M&A Advisory Debrief',
      contextZh: '企業併購顧問會後檢討',
      turns: [
        {
          speaker: 'Managing Partner',
          en: 'Their CEO praised our technology warmly, yet postponed signing the letter of intent.',
          zh: '對方執行長大力讚賞我們的技術，卻延後簽署合作意向書。',
        },
        {
          speaker: 'Senior Counsel',
          en: 'Reading between the lines, they are likely waiting for competing bids before locking in valuation.',
          zh: '從弦外之音判斷，他們很可能在鎖定估值前先觀望其他競標者的報價。',
        },
      ],
    },
    casualDialogue: {
      contextEn: 'Post-Interview Phone Call',
      contextZh: '面試後與好友通話',
      turns: [
        {
          speaker: 'Nina',
          en: 'The hiring manager asked how soon I could relocate and who my favorite local ISP was!',
          zh: '面試主管問我最快何時能搬過去，還問我習慣用哪家電信網路！',
        },
        {
          speaker: 'Owen',
          en: 'Whoa, reading between the lines, you basically got the offer already!',
          zh: '哇，聽這言外之意，你根本已經穩拿錄取通知了吧！',
        },
      ],
    },
  },

  'cut-to-the-chase-08': {
    collocations: [
      { en: 'let me cut to the chase', zh: '容我直接切入正題' },
      { en: 'cut right to the chase', zh: '單刀直入講重點' },
      { en: 'appreciate cutting to the chase', zh: '欣賞開門見山的溝通' },
    ],
    pitfallEn:
      'Fixed idiom with definite article "the": "cut to the chase" (not "cut into a chase"). Soften with "Let’s" or "Let me" in polite settings.',
    pitfallZh:
      '固定搭配定冠詞 the（cut to the chase）。職場上建議加上 "Let me..." 用於自己身上，既展現效率又不失禮。',
    matchRegex: /\bcut(s|ting)?\s+(right\s+|straight\s+)?to\s+the\s+chase\b/i,
    sampleDraft: 'Respecting everyone’s busy schedule, she cut right to the chase and proposed a clear timeline.',
    formalDialogue: {
      contextEn: 'Executive Steering Committee',
      contextZh: '高階專案指導委員會',
      turns: [
        {
          speaker: 'VP of Product',
          en: 'We only have fifteen minutes before the client joins—how is the security audit looking?',
          zh: '距離客戶上線只剩十五分鐘——資安稽核目前狀況如何？',
        },
        {
          speaker: 'Security Lead',
          en: 'I’ll cut right to the chase: zero critical vulnerabilities were found, and we are cleared to deploy.',
          zh: '我直接講結論：未發現任何重大漏洞，我們已獲准正式部署。',
        },
      ],
    },
    casualDialogue: {
      contextEn: 'Catching Up Over Bubble Tea',
      contextZh: '喝珍奶聊近況',
      turns: [
        {
          speaker: 'Amber',
          en: 'Okay, stop smiling mysteriously—how did the concert backstage pass happen?!',
          zh: '好啦別再神秘兮兮地笑了——你到底怎麼拿到演唱會後台證的？！',
        },
        {
          speaker: 'Ian',
          en: 'Haha alright, cutting to the chase: my cousin mixes live sound for their drummer!',
          zh: '哈哈好啦，直接破梗：我表哥剛好是他們鼓手的現場音控師！',
        },
      ],
    },
  },

  'iron-out-09': {
    collocations: [
      { en: 'iron out the remaining bugs', zh: '修復剩餘的程式瑕疵' },
      { en: 'iron out minor differences', zh: '撫平雙方細微歧見' },
      { en: 'iron out the kinks / wrinkles', zh: '排除最後的小狀況' },
    ],
    pitfallEn:
      'Separable phrasal verb: with a pronoun you MUST put it in the middle ("iron them out", NEVER "iron out them").',
    pitfallZh:
      '可分動詞片語規則：當受詞為代名詞（it / them）時，必須置於中間（iron them out），絕不可說 iron out them！',
    matchRegex: /\biron(s|ed|ing)?\s+(?:\w+\s+){0,3}out\b/i,
    sampleDraft: 'Let us schedule a quick sync tomorrow morning to iron out the final deployment details.',
    formalDialogue: {
      contextEn: 'Cross-Border Supply Agreement',
      contextZh: '跨國供應鏈合約協商',
      turns: [
        {
          speaker: 'Procurement Head',
          en: 'Are we ready to countersign the master supplier agreement today?',
          zh: '我們今天準備好完成主供應商合約的會簽了嗎？',
        },
        {
          speaker: 'Legal Counsel',
          en: 'Almost—we just need one brief call with Zurich to iron out the warranty liability cap.',
          zh: '差不多了——只需再與蘇黎世團隊簡短通話，敲定保固賠償上限的最後細節。',
        },
      ],
    },
    casualDialogue: {
      contextEn: 'Band Rehearsal Break',
      contextZh: '樂團練團中場休息',
      turns: [
        {
          speaker: 'Lucas',
          en: 'The chorus sounds tight, but the tempo change in the bridge still feels shaky.',
          zh: '副歌聽起來很穩，但橋段的變速還是有點亂。',
        },
        {
          speaker: 'Mia',
          en: 'Let’s loop those eight bars three more times and iron it out before Friday’s gig.',
          zh: '我們把那八小節再循環練三次，在週五演出前把它順好吧！',
        },
      ],
    },
  },

  'play-devils-advocate-10': {
    collocations: [
      { en: "play devil's advocate for a moment", zh: '暫且扮演反方視角提問' },
      { en: "just to play devil's advocate", zh: '純粹唱個反調做壓力測試' },
      { en: "act as devil's advocate", zh: '擔任反面論證角色' },
    ],
    pitfallEn:
      'Idiomatically omits "the" in modern American usage ("play devil\'s advocate"), though "play the devil\'s advocate" also exists in older formal prose.',
    pitfallZh:
      '現代美式英語習慣省略定冠詞 the，直接說 play devil\'s advocate；記得搭配 apostrophe s（devil\'s）。',
    matchRegex: /\b(play(s|ed|ing)?|act(s|ed|ing)?\s+as)\s+(the\s+)?devil['’]?s\s+advocate\b/i,
    sampleDraft: "To play devil's advocate, how will our support team cope if sign-ups triple overnight?",
    formalDialogue: {
      contextEn: 'Venture Investment Committee',
      contextZh: '創投投資審議會議',
      turns: [
        {
          speaker: 'Partner A',
          en: 'Everyone around the table loves their user growth curve—shall we approve the term sheet?',
          zh: '在座各位都很看好他們的用戶成長曲線——我們要直接核准投資條件書嗎？',
        },
        {
          speaker: 'Partner B',
          en: "Let me play devil's advocate first: what stops incumbent cloud giants from bundling this exact feature for free?",
          zh: '容我先唱個反調做壓力測試：如果現有雲端巨頭免費內建一模一樣的功能，他們有什麼護城河？',
        },
      ],
    },
    casualDialogue: {
      contextEn: 'Choosing an Apartment Lease',
      contextZh: '討論租屋選擇',
      turns: [
        {
          speaker: 'Claire',
          en: 'This loft has floor-to-ceiling windows and a rooftop—I’m ready to sign right now!',
          zh: '這間挑高公寓有整片落地窗跟頂樓露台——我現在就想簽約了！',
        },
        {
          speaker: 'Ben',
          en: "Playing devil's advocate here: west-facing glass in July means your AC bill could be brutal.",
          zh: '幫你唱個反調冷靜一下：西曬大片玻璃到了七月，冷氣電費可能會很驚人喔。',
        },
      ],
    },
  },

  'weather-the-storm-11': {
    collocations: [
      { en: 'weather the economic storm', zh: '撐過經濟寒冬' },
      { en: 'well-positioned to weather the storm', zh: '具備充足韌性渡過危機' },
      { en: 'weather the PR storm', zh: '挺過公關風暴' },
    ],
    pitfallEn:
      'Spelling alert: "weather" (W-E-A-T-H-E-R), never confuse with the conjunction "whether"!',
    pitfallZh:
      '拼字易錯提醒：此處為 weather（氣候／經受風雨），切勿與連接詞 whether（是否）拼混！',
    matchRegex: /\bweather(s|ed|ing)?\s+the\s+(?:\w+\s+)?storm\b/i,
    sampleDraft: 'Diversified revenue streams enabled the independent studio to weather the storm.',
    formalDialogue: {
      contextEn: 'Annual Shareholder Letter Review',
      contextZh: '年度致股東信審閱',
      turns: [
        {
          speaker: 'Investor Relations',
          en: 'How should we frame our zero-debt balance sheet in light of rising interest rates?',
          zh: '面對升息環境，我們該如何在信中呈現公司零負債的資產負債表優勢？',
        },
        {
          speaker: 'CFO',
          en: 'Emphasize that disciplined liquidity allows us not merely to weather the storm, but to invest counter-cyclically.',
          zh: '請強調穩健的流動性不僅讓我們安然渡過風暴，更能逆勢加碼投資。',
        },
      ],
    },
    casualDialogue: {
      contextEn: 'Supporting a Startup Founder Friend',
      contextZh: '鼓勵創業中的朋友',
      turns: [
        {
          speaker: 'Grace',
          en: 'Losing our biggest wholesale distributor this month really rattled the team.',
          zh: '這個月少掉最大的批發經銷商，真的讓團隊士氣受到不小震撼。',
        },
        {
          speaker: 'Daniel',
          en: 'Your direct online subscribers love your product—you guys will weather the storm.',
          zh: '你們的官網直購訂戶超愛你們的產品——你們一定撐得過這波難關的。',
        },
      ],
    },
  },

  'hinge-on-12': {
    collocations: [
      { en: 'hinge on a single variable', zh: '取決於單一關鍵變數' },
      { en: 'everything hinges on whether...', zh: '一切成敗關鍵在於是否…' },
      { en: 'hinge upon mutual trust', zh: '建立在互信的關鍵樞紐上' },
    ],
    pitfallEn:
      'Inseparable phrasal verb: the object ALWAYS follows "on/upon" ("hinges on timing", NEVER "hinges timing on").',
    pitfallZh:
      '不可分動詞片語：受詞一律放在介系詞 on / upon 之後（hinges on trust），不可拆開！',
    matchRegex: /\bhinge(s|d|ing)?\s+(on|upon)\b/i,
    sampleDraft: 'Approval of the grant hinges on demonstrating measurable community impact.',
    formalDialogue: {
      contextEn: 'Climate Treaty Negotiation',
      contextZh: '氣候協定談判會議',
      turns: [
        {
          speaker: 'Envoy',
          en: 'Do delegates agree on the 2035 emissions target in principle?',
          zh: '各國代表原則上都同意 2035 年的減排目標嗎？',
        },
        {
          speaker: 'Chief Negotiator',
          en: 'Yes, but final ratification hinges on establishing a transparent grid-modernization fund.',
          zh: '是的，但最終能否正式批准，完全取決於能否設立透明的電網現代化基金。',
        },
      ],
    },
    casualDialogue: {
      contextEn: 'Planning an Outdoor Rooftop Screening',
      contextZh: '籌備頂樓露天電影夜',
      turns: [
        {
          speaker: 'Ruby',
          en: 'Should we set up the projector and speakers on the terrace at five?',
          zh: '我們五點就要把投影機跟喇叭架到露台上嗎？',
        },
        {
          speaker: 'Max',
          en: 'The whole plan hinges on tonight’s rain radar—let’s check the forecast at four-thirty.',
          zh: '整個計畫都取決於今晚的降雨雷達——我們四點半先看氣象預報再決定。',
        },
      ],
    },
  },

  'were-it-not-for-13': {
    collocations: [
      { en: 'Were it not for your guidance,', zh: '若非您的悉心指導，' },
      { en: 'Were it not for strict safeguards,', zh: '要不是有嚴密的防護機制，' },
      { en: 'Were it not for this constraint,', zh: '若非這項限制條件，' },
    ],
    pitfallEn:
      'Main clause must use present counterfactual modal ("would / could / might + base verb"), e.g., "Were it not for X, we would struggle"—NOT "will".',
    pitfallZh:
      '主句動詞必須搭配與現在事實相反的助動詞（would / could / might + 原形動詞），切勿寫成現實語氣的 will！',
    matchRegex: /\bwere\s+it\s+not\s+for\b/i,
    sampleDraft: 'Were it not for automated regression tests, shipping weekly updates would be nerve-wracking.',
    formalDialogue: {
      contextEn: 'Keynote Dedication Speech',
      contextZh: '學術研討會致謝演講',
      turns: [
        {
          speaker: 'Moderator',
          en: 'Your lab completed the genome annotation two years ahead of schedule—what made the difference?',
          zh: '貴實驗室比預定時程提早兩年完成基因組註解——關鍵推手是什麼？',
        },
        {
          speaker: 'Principal Investigator',
          en: 'Were it not for open global data-sharing consortia, our small team could never have validated those markers.',
          zh: '若非全球開放數據共享聯盟的協助，我們這個小團隊絕不可能獨立驗證那些標記。',
        },
      ],
    },
    casualDialogue: {
      contextEn: 'Late-Night Exam Prep',
      contextZh: '考前熬夜複習閒聊',
      turns: [
        {
          speaker: 'Toby',
          en: 'How did you survive three back-to-back finals in a single day?',
          zh: '你到底怎麼在一天之內撐過連續三科期末考的？',
        },
        {
          speaker: 'Iris',
          en: 'Honestly, were it not for your color-coded summary notes, I would still be panicking right now!',
          zh: '老實說，要不是有你那份彩色重點整理筆記，我現在肯定還在崩潰！',
        },
      ],
    },
  },

  'not-only-inversion-14': {
    collocations: [
      { en: 'Not only does it streamline..., but it also...', zh: '它不僅精簡了…，更同時…' },
      { en: 'Not only did the team exceed...,', zh: '團隊不僅超越了…，' },
      { en: 'Not only can learners practice...,', zh: '學習者不僅能練習…，' },
    ],
    pitfallEn:
      'CRITICAL TRAP: After sentence-initial "Not only", you MUST invert auxiliary + subject ("Not only does this save", NOT "Not only this saves").',
    pitfallZh:
      '最高頻文法陷阱：Not only 放句首時，緊接的第一子句「一定要助動詞倒裝」（Not only does it...），絕不可寫成正常語序 Not only it does！',
    matchRegex: /\bnot\s+only\s+(does|do|did|is|are|was|were|has|have|had|can|could|will|would|should|may|might)\b/i,
    nonInvertedTrapRegex: /^not\s+only\s+(it|he|she|they|we|i|you|the|this|that)\s+/i,
    sampleDraft: 'Not only did the redesign clarify navigation, but it also cut mobile bounce rates in half.',
    formalDialogue: {
      contextEn: 'Sustainability Audit Presentation',
      contextZh: '企業永續稽核簡報',
      turns: [
        {
          speaker: 'Board Member',
          en: 'Did switching to recycled aluminum packaging increase our unit defect rate?',
          zh: '改用再生鋁材包裝是否導致單位不良率上升？',
        },
        {
          speaker: 'Operations VP',
          en: 'Quite the opposite—not only did structural durability hold steady, but material costs also dropped by eight percent.',
          zh: '恰恰相反——不僅結構耐用度維持穩定，原物料成本更下降了百分之八。',
        },
      ],
    },
    casualDialogue: {
      contextEn: 'Recommending a Neighborhood Bakery',
      contextZh: '推薦巷口烘焙坊',
      turns: [
        {
          speaker: 'Elena',
          en: 'Is that new sourdough place near the station worth the morning line?',
          zh: '車站附近新開的那間酸種麵包店，值得早上排隊去買嗎？',
        },
        {
          speaker: 'Marcus',
          en: 'Totally—not only do they bake everything fresh at dawn, but the owner also gives out warm cinnamon crusts!',
          zh: '超值得——他們不僅每天破曉新鮮現烤，老闆還會請大家吃熱騰騰的肉桂麵包邊！',
        },
      ],
    },
  },

  'had-i-known-15': {
    collocations: [
      { en: 'Had I known earlier, I would have...', zh: '假使我早點知道，當時就會…' },
      { en: 'Had we not backed up the database,', zh: '要是我們當初沒有備份資料庫，' },
      { en: 'Had the warning arrived sooner,', zh: '倘若警報當時更早送達，' },
    ],
    pitfallEn:
      'NEVER write "Hadn\'t I known..." in formal counterfactual inversion—always separate "not" after the subject: "Had I not known...".',
    pitfallZh:
      '嚴禁在假設倒裝句首使用縮寫 Hadn\'t！否定結構一律寫成「Had + 主詞 + not + p.p.」（例如 Had we not checked...）。',
    matchRegex: /\bhad\s+(i|you|we|they|he|she|it|the|this|that|our|their|\w+)\s+(not\s+)?\w+/i,
    contractedTrapRegex: /\bhadn['’]?t\s+(i|you|we|they|he|she|it)\b/i,
    sampleDraft: 'Had I known the exhibition required advance booking, I would have reserved tickets last week.',
    formalDialogue: {
      contextEn: 'Post-Incident Engineering Retrospective',
      contextZh: '系統事件事後檢討會（Postmortem）',
      turns: [
        {
          speaker: 'Site Reliability Lead',
          en: 'Why didn’t the secondary failover cluster trigger within thirty seconds?',
          zh: '為什麼備援叢集沒有在三十秒內自動接手？',
        },
        {
          speaker: 'Cloud Architect',
          en: 'Had we tested region-wide DNS timeouts during chaos drills, we would have caught that misconfigured TTL.',
          zh: '假使我們當初在混沌演練時測試過跨區 DNS 逾時情境，就能提早抓出那個設定錯誤的 TTL 值了。',
        },
      ],
    },
    casualDialogue: {
      contextEn: 'Arriving Soaked Without an Umbrella',
      contextZh: '忘記帶傘淋濕閒聊',
      turns: [
        {
          speaker: 'Sophie',
          en: 'Oh no, you’re drenched! Didn’t you see the plum-rain alert?',
          zh: '天啊你全身都濕透了！你沒看到梅雨特報通知嗎？',
        },
        {
          speaker: 'Jack',
          en: 'My phone was on silent—had I glanced at the radar before leaving, I definitely would have grabbed my umbrella.',
          zh: '我手機調成靜音了——要是出門前有喵一眼氣象雷達，我絕對會帶傘出門。',
        },
      ],
    },
  },

  'little-did-they-realize-16': {
    collocations: [
      { en: 'Little did they realize that...', zh: '他們萬萬沒想到…' },
      { en: 'Little did I know what awaited...', zh: '當時我渾然不知接下來會…' },
      { en: 'Little did anyone suspect that...', zh: '當時誰也沒料想到…' },
    ],
    pitfallEn:
      'After "Little did + subject", the main verb MUST return to its base infinitive form ("Little did she know", NEVER "Little did she knew").',
    pitfallZh:
      '助動詞 did 已經承擔過去式時態，因此主詞後方必須接「原形動詞」（Little did they realize，絕不可寫成 realized）！',
    matchRegex: /\blittle\s+(did|do|does)\s+\w+\s+(know|realize|realise|suspect|imagine|think|dream|expect|anticipate)\b/i,
    sampleDraft: 'Little did we know that our weekend hackathon prototype would grow into our flagship product.',
    formalDialogue: {
      contextEn: 'Science History Lecture',
      contextZh: '科學史專題演講',
      turns: [
        {
          speaker: 'Student',
          en: 'Were early radio astronomers actively searching for cosmic background radiation?',
          zh: '早期的無線電天文學家當時是主動在尋找宇宙微波背景輻射嗎？',
        },
        {
          speaker: 'Professor',
          en: 'Not at all—little did Penzias and Wilson suspect that the persistent antenna hiss was an echo of the Big Bang.',
          zh: '完全不是——彭齊亞斯與威爾遜當時萬萬沒想到，天線裡揮之不去的雜訊竟是大霹靂留下的餘暉。',
        },
      ],
    },
    casualDialogue: {
      contextEn: 'Reminiscing About First Day at University',
      contextZh: '回憶大學開學第一天',
      turns: [
        {
          speaker: 'Ella',
          en: 'Remember when we accidentally walked into the wrong calculus lecture hall freshman year?',
          zh: '還記得大一開學時，我們兩個不小心走錯微積分大教室那件事嗎？',
        },
        {
          speaker: 'Henry',
          en: 'Haha yes! Little did we know we’d end up becoming study partners for four straight years.',
          zh: '哈哈記得！當時我們渾然不知，後來竟然會一路當了整整四年的讀書夥伴。',
        },
      ],
    },
  },

  'should-you-require-17': {
    collocations: [
      { en: 'Should you require further assistance,', zh: '若您需要進一步協助，' },
      { en: 'Should any questions arise,', zh: '萬一有任何疑問產生，' },
      { en: 'Should the schedule change,', zh: '倘若時程有所異動，' },
    ],
    pitfallEn:
      'Even with a singular subject ("the client", "the server"), NEVER add "-s" to the verb: "Should the client request" (NOT "requests").',
    pitfallZh:
      '即便主詞是第三人稱單數（如 the system / the client），因為句首是助動詞 Should 倒裝，動詞一律維持「原形」（Should the system fail）！',
    matchRegex: /\bshould\s+(you|we|they|he|she|it|any\w*|the|an?|our|your|this|that|\w+)\s+[a-z]+\b/i,
    sampleDraft: 'Should you require bilingual invoices for reimbursement, please reply to this confirmation email.',
    formalDialogue: {
      contextEn: 'Client Onboarding Hand-off',
      contextZh: '企業客戶專案交接會議',
      turns: [
        {
          speaker: 'Client Director',
          en: 'Who is our point of contact if our regional team encounters SSO configuration issues over the weekend?',
          zh: '如果我們的區域團隊在週末遇到單一登入設定問題，應該聯繫哪位窗口？',
        },
        {
          speaker: 'Account Manager',
          en: 'Should any urgent authentication issues arise, our on-call solutions engineer is reachable via the priority hotline.',
          zh: '萬一發生任何緊急驗證問題，隨時可透過優先專線聯繫我們的值班解決方案工程師。',
        },
      ],
    },
    casualDialogue: {
      contextEn: 'Lending Studio Camera Gear',
      contextZh: '出借攝影器材給朋友',
      turns: [
        {
          speaker: 'Oliver',
          en: 'Thanks a ton for lending me your gimbal for tomorrow’s shoot!',
          zh: '太感謝你借我三軸穩定器拍明天的影片了！',
        },
        {
          speaker: 'Aria',
          en: 'Anytime! And hey—should the motor act quirky while balancing, just hold the reset trigger for two seconds.',
          zh: '小事！對了，萬一調平衡時馬達有點怪怪的，按住重設鍵兩秒鐘就好囉。',
        },
      ],
    },
  },

  'much-as-i-admire-18': {
    collocations: [
      { en: 'Much as I admire your dedication,', zh: '儘管我非常欽佩你的投入，' },
      { en: 'Much as we would love to join,', zh: '雖然我們非常希望能參加，' },
      { en: 'Much as I respect the craftsmanship,', zh: '儘管我由衷敬重這份工藝，' },
    ],
    pitfallEn:
      'Do NOT add "but" in the second clause! Just like "Although", "Much as..." already expresses contrast ("Much as I love X, I must decline"—NEVER ", but I must...").',
    pitfallZh:
      '中文母語者最常犯的錯誤：如同 Although，既然前半句用了 Much as 表達「儘管…」，後半主句「絕對不可再加 but」！',
    matchRegex: /\b(as\s+)?much\s+as\s+(i|we|you|they|he|she)\s+\w+/i,
    redundantButTrapRegex: /\bmuch\s+as\b[^.?!]+,\s*but\b/i,
    sampleDraft: 'Much as I appreciate the sleek animation, we cannot sacrifice keyboard accessibility.',
    formalDialogue: {
      contextEn: 'Editorial Design Critique',
      contextZh: '設計總監版面評圖會議',
      turns: [
        {
          speaker: 'Product Designer',
          en: 'What do you think of setting the body copy in ultra-light 11px gray for a minimalist gallery feel?',
          zh: '您覺得把內文字體設為極細 11px 淺灰，營造極簡藝廊感如何？',
        },
        {
          speaker: 'Design Lead',
          en: 'Much as I admire the minimalist restraint, legibility and WCAG contrast must always come first.',
          zh: '儘管我非常欣賞這種極簡克制的美感，但閱讀清晰度與無障礙對比度永遠必須優先。',
        },
      ],
    },
    casualDialogue: {
      contextEn: 'Turning Down a Late-Night Karaoke Invite',
      contextZh: '婉拒深夜唱歌邀約',
      turns: [
        {
          speaker: 'Jayden',
          en: 'Come on, just two more hours at karaoke—we booked the big suite!',
          zh: '拜託啦，再來唱兩小時就好——我們訂到大包廂耶！',
        },
        {
          speaker: 'Claire',
          en: 'Much as I’d love to belt out 2000s mandopop with you guys, I have an 8 a.m. presentation tomorrow.',
          zh: '雖然我超想跟你們一起飆唱千禧年華語金曲，但我明天早上八點還有簡報要報啦。',
        },
      ],
    },
  },
};
