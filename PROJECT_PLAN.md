# PROJECT PLAN: GAZE ENGLISH STUDIO & ARCADE (MIDNIGHT EDITION)

## 1. GLOBAL AGENT WORKFLOW & GIT PROTOCOL (MANDATORY)
- **Strict Phased Execution:** Execute ONLY the phase requested in the user's current prompt. After finishing a phase, run a dev/build check to verify zero syntax or runtime errors, then **STOP** and wait for user inspection.
- **Git & GitHub Automation:**
  - Repository URL: `https://github.com/matthewjhang901030/final_project.git`
  - Live GitHub Pages URL: `https://matthewjhang901030.github.io/final_project/` (Branch: `main`, folder: `/ (root)`)
  - **GitHub Pages Compatibility:** Configure `base: '/final_project/'` in `vite.config.js` (and ensure any asset paths resolve cleanly under `/final_project/`). Also include a `.github/workflows/deploy.yml` (or clean build setup) if using Vite/React so GitHub Pages serves the compiled app properly from `main`.
  - In **Phase 1**, run `git init`, configure `.gitignore` (`node_modules/`, `dist/`, `.env`, `.DS_Store`), write a clean `README.md` (including the live demo link), and link the remote origin (`git remote add origin https://github.com/matthewjhang901030/final_project.git`).
  - Whenever the user approves a completed phase (e.g., "ok", "approved", "next"), automatically run:
    `git add . && git commit -m "feat(phase-X): <concise summary>" && git push -u origin main`
    before starting the next phase.

### AUTONOMOUS VISUAL QA & 3-VIEWPORT RESPONSIVE PROTOCOL (MANDATORY)
1. **Strict 3-Device Responsiveness:** Every UI component, navigation bar, card, and telemetry stat MUST adapt cleanly across:
   - **Desktop / Laptop (`1440px`):** Full horizontal editorial layout.
   - **Tablet (`768px`):** Adaptive multi-row header (`flex-wrap`), 2-column grids, and breathing room for bilingual labels (`EN` & `繁體中文`) so text never wraps awkwardly or squeezes vertically.
   - **Mobile (`390px`):** Stacked/compact mobile navigation, single-column cards, touch-friendly controls, and `whitespace-nowrap` / proper grid sizing on stat counters so Traditional Chinese characters never break one-character-per-line.
2. **Self-Test & Screenshot Inspection Loop:**
   - Before stopping for user review on ANY phase, you MUST launch the live preview in the browser tool, interact with key controls (toggle `EN / 繁中`, switch between `01. 英語研習室` and `02. 三合一競技場`, and test phase features), and capture screenshots at **Desktop (`1440x900`)**, **Tablet (`768x1024`)**, and **Mobile (`390x844`)**.
   - Critically inspect your own screenshots for any text overflow, vertical character wrapping, clipped headings, or overlapping elements. Fix every single visual defect autonomously before reporting completion.

## 2. DESIGN SYSTEM & BILINGUAL SUPPORT (MIDNIGHT EDITORIAL — EN / 繁體中文)
- **Supported Languages (Strictly `EN` & `繁體中文` Only):**
  - Global **`EN / 繁中`** language toggle pill in the top navigation bar, persisted in `localStorage`, seamlessly switching the entire interface between **English (`EN`)** and **Traditional Chinese (`繁體中文`)**.
- **Palette:**
  - Canvas Background: `#0B0F19` (Deep Midnight Slate)
  - Card / Drawer Surface: `#131A2A` with `1px solid rgba(248, 250, 252, 0.12)` border
  - Text: `#F8FAFC` (Primary Ivory), `#94A3B8` (Muted Slate)
  - Primary Accent (Study, Mastery, Active States): `#2EE59D` (Mint Tech Green)
  - Secondary Accent (Arcade 2X Multipliers, Alerts): `#FF6B4A` (Warm Coral)
- **Typography:** `Playfair Display` + `Noto Serif TC` (italicized/editorial accent keywords in `#2EE59D`), `Inter` + `Noto Sans TC` (UI/body), `JetBrains Mono` (tags/counters).
- **Signature Kinetic & 3D Motifs (Gaze Design DNA):**
  1. **Custom Difference Cursor:** Circular cursor (`mix-blend-mode: difference`) that scales up on interactive targets and morphs into a fine fountain-pen icon over text inputs and the AI Tutor drawer.
  2. **Editorial Kinetic Hero:** Spacious single-column editorial hero pairing a vertically sliding headline (`1.3em` non-clipping viewport), enlarged ambient-glow Eye-Tracking Gaze Orb, inline telemetry bar (`Streak / 連續天數`, `Saved / 已收藏`, `Reviewed / 已複習`), and an outlined horizontal marquee banner.
  3. **Eye-Tracking Mascot:** Geometric orb mascot whose pupils smoothly track the user's cursor in real time.
  4. **3D Tilt Flashcards:** Mouse-tracking perspective tilt (`rotateX` / `rotateY` + specular glare).

## 3. ARCHITECTURE & FEATURE SPECIFICATIONS
Maintain **strict visual separation** between `01. STUDIO STUDY` (`01. 英語研習室`) and `02. 3-GAME ARCADE` (`02. 三合一競技場`):

- **Phase 1 — Foundation, Motion, Bilingual (`EN / 繁中`) UI & Persistence:**
  - Scaffold modular frontend (`Vite + React + Tailwind CSS`) with `base: '/final_project/'` configured for GitHub Pages.
  - Build top navigation separating `01. STUDIO STUDY` and `02. 3-GAME ARCADE`, global `EN / 繁中` language toggle, signature kinetic motifs, `localStorage` state manager (`locale`, `savedWords`, `arcadeStats`, `streakDays`, `reviewedCount`), and `Export JSON` / `Import JSON` backup controls.
- **Phase 2 — `01. STUDIO STUDY` Workspace (`EN / 繁體中文`):**
  - Dataset of 16+ curated English–Traditional Chinese study items across `Vocabulary`, `Idioms & Phrasal`, and `Grammar Nuance` (`id`, `term`, `ipa`, `partOfSpeech`, `category`, `traditionalChineseMeaning`, `nuanceNote`, `exampleEn`, `exampleZh`, `nearSynonyms`).
  - Category filters, 3D tilt + Y-axis flip flashcards, `window.speechSynthesis` (`en-US`) pronunciation, keyboard shortcuts (`Space` flip, `ArrowLeft/Right` navigate), Lexical Constellation widget, and toggleable **Saved Deck** drawer (`All Saved / 全部收藏`, `Learning / 學習中`, `Mastered / 已精熟`).
- **Phase 3 — Local AI Study Tutor Drawer (`EN / 繁體中文`):**
  - Slide-over drawer bound to the active flashcard with engine status badge, explaining nuances, usage, and feedback clearly in **Traditional Chinese (`繁體中文`) & English (`EN`)**.
  - **Tier 1:** Chrome Built-in AI (`window.ai?.languageModel` / `self.ai?.languageModel`).
  - **Tier 2 Fallback:** Dynamic `@mlc-ai/web-llm` (WebGPU) with `0%–100%` download progress bar, plus instant local bilingual (`EN / 繁體中文`) linguistic notes while downloading or if WebGPU is unavailable.
  - **3 One-Click Actions:** `Nuance & Synonyms` (`語感與同義辨析`), `Real Context` (`真實語境對話`: 1 formal + 1 casual dialogue with Traditional Chinese notes), and `Sentence Check` (`造句批改`: evaluates user-written English sentence with bilingual feedback).
- **Phase 4 — `02. 3-GAME ARCADE` (2 Rounds Each, 60% Unlock Rule) & `HOW_TO_RUN.md`:**
  - **Rule:** Score **>= 60% in Round 1** to unlock **Round 2 (`2X` Coral `#FF6B4A` multiplier & higher difficulty)**; otherwise prompt Round 1 retry. Support `1–4` keyboard shortcuts and full `EN / 繁中` UI & explanations.
  - **Game 1 (`Gaze Synonym Radar / 同義詞雷達`):** R1 (45s synonym sprint + streak bonus) -> R2 (30s `2X` speed + false-friend traps).
  - **Game 2 (`Syntax Architect / 句構建築師`):** R1 (assemble 5 scrambled advanced sentences) -> R2 (5 timed nuance/preposition/collocation repairs).
  - **Game 3 (`Context Decryptor / 語境破譯者`):** R1 (4 dialogue cloze sprints) -> R2 (4 pragmatic tone/register matching scenarios).
  - **Final Documentation Step:** Generate a comprehensive `HOW_TO_RUN.md` guide explaining step-by-step how to open and use the live app on GitHub Pages (`https://matthewjhang901030.github.io/final_project/`) as well as how to install, run, build, and preview the project locally.
