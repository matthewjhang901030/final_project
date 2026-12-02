# GAZE — English Studio & 3-Game Arcade (Midnight Edition)

An architectural dual-zone **English (`EN`) & Traditional Chinese (`繁體中文`)** learning studio and high-velocity 3-game arcade crafted in the **Midnight Editorial** design system.

- **Live Demo (GitHub Pages):** [https://matthewjhang901030.github.io/final_project/](https://matthewjhang901030.github.io/final_project/)
- **Repository:** [https://github.com/matthewjhang901030/final_project.git](https://github.com/matthewjhang901030/final_project.git)

---

## Architecture & Dual-Zone Separation (`EN / 繁中`)

GAZE includes a global **`EN / 繁中`** interface toggle persisted in `localStorage` and enforces strict visual separation between deep-focus lexical study and timed recall sprints:

1. **`01. STUDIO STUDY` (`01. 英語研習室`)**
   - Curated **English–Traditional Chinese (`繁體中文`)** study decks across **Vocabulary**, **Idioms & Phrasal**, and **Grammar Nuance**.
   - 3D perspective tilt + Y-axis flip flashcards, `en-US` speech synthesis, keyboard navigation, Saved Deck drawer (`Learning / 學習中` vs. `Mastered / 已精通`), and an on-device **Local AI Study Tutor** (`window.ai` with `@mlc-ai/web-llm` WebGPU fallback) delivering bilingual `EN / 繁體中文` nuance coaching.
2. **`02. 3-GAME ARCADE` (`02. 三合一競技場`)**
   - Three 2-round linguistic arcade cabinets (**Gaze Synonym Radar / 同義詞雷達**, **Syntax Architect / 句構建築師**, **Context Decryptor / 語境破譯者**).
   - **60% Unlock Rule:** Score `>= 60%` in Round 1 to unlock **Round 2 (`2X` Warm Coral `#FF6B4A` Multiplier)** with accelerated timers and nuance traps.

---

## Midnight Editorial Design DNA

- **Palette:** Deep Midnight Slate (`#0B0F19`), Editorial Surface (`#131A2A`), Primary Ivory (`#F8FAFC`), Muted Slate (`#94A3B8`), Mint Tech Green (`#2EE59D`), and Warm Coral (`#FF6B4A`).
- **Typography:** `Playfair Display` + `Noto Serif TC` (italicized/editorial accent keywords), `Inter` + `Noto Sans TC` (UI & body), and `JetBrains Mono` (telemetry & tags).
- **Signature Kinetic & 3D Motifs:**
  1. **Custom Difference Cursor:** Optical `mix-blend-mode: difference` cursor scaling on interactive controls and morphing into a fine fountain-pen nib over text inputs and the AI Tutor drawer.
  2. **Editorial Kinetic Hero:** Spacious single-column editorial hero featuring a vertically sliding `Playfair Display` headline, ambient-glow Eye-Tracking Gaze Orb, inline live telemetry bar (`Streak / 連續天數`, `Saved / 已收藏`, `Reviewed / 已複習`), and an outlined horizontal marquee banner.
  3. **Eye-Tracking Mascot:** Geometric sentinel orb whose pupils smoothly track the cursor vector in real time.
  4. **3D Tilt Flashcards:** Perspective mouse-tracking card tilt with specular glare.

---

## Persistence & Offline JSON Sovereignty

All study progress and preferences (`locale`, `savedWords`, `arcadeStats`, `streakDays`, `reviewedCount`) persist automatically in `localStorage` and can be exported or restored anytime via the top-bar **`Export JSON` / `匯出 JSON`** and **`Import JSON` / `匯入 JSON`** controls.

---

## Local Development

```bash
# Install dependencies
npm install

# Start development server (served under /final_project/)
npm run dev

# Build production bundle for GitHub Pages
npm run build

# Preview production bundle locally
npm run preview
```
