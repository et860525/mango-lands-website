---
name: Mango Lands
description: Quiet editorial design system for a self-hosted Traditional Chinese programming and photography blog.
colors:
  mango-amber-dark: "#f59e0b"
  mango-amber-light: "#a14807"
  mango-amber-soft-dark: "#fde68a"
  mango-amber-soft-light: "#92400e"
  warm-charcoal: "#161615"
  charcoal-subtle: "#1e1e1c"
  charcoal-surface: "#232220"
  charcoal-surface-hover: "#2a2926"
  warm-ink-light: "#e7e5e0"
  warm-ink-strong-light: "#faf8f5"
  warm-stone-muted-dark: "#a3a098"
  warm-paper: "#faf9f6"
  paper-subtle: "#f2f0eb"
  paper-surface: "#ffffff"
  paper-surface-hover: "#fdfcf9"
  warm-ink-dark: "#2c2a27"
  warm-ink-strong-dark: "#141311"
  warm-stone-muted-light: "#57534e"
  code-canvas-dark: "#111110"
  code-canvas-light: "#1c1b19"
typography:
  display:
    fontFamily: "Noto Sans TC, system-ui, -apple-system, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "0.01em"
  headline:
    fontFamily: "Noto Sans TC, system-ui, -apple-system, sans-serif"
    fontSize: "1.4rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0.01em"
  title:
    fontFamily: "Noto Sans TC, system-ui, -apple-system, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "0.01em"
  body:
    fontFamily: "Noto Sans TC, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.9
    letterSpacing: "0.025em"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.85rem"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0.04em"
rounded:
  sm: "4px"
  md: "8px"
  lg: "12px"
  pill: "9999px"
  circle: "50%"
spacing:
  xs: "0.35rem"
  sm: "0.75rem"
  md: "1.25rem"
  lg: "1.5rem"
  xl: "2rem"
  2xl: "3.5rem"
components:
  nav-topic-pill-active-dark:
    backgroundColor: "{colors.mango-amber-dark}"
    textColor: "{colors.warm-charcoal}"
    rounded: "{rounded.pill}"
    padding: "0.35rem 0.85rem"
  nav-topic-pill-active-light:
    backgroundColor: "{colors.mango-amber-light}"
    textColor: "{colors.paper-surface}"
    rounded: "{rounded.pill}"
    padding: "0.35rem 0.85rem"
  theme-toggle-dark:
    backgroundColor: "{colors.charcoal-subtle}"
    textColor: "{colors.warm-ink-light}"
    rounded: "{rounded.circle}"
    width: "36px"
    height: "36px"
  theme-toggle-light:
    backgroundColor: "{colors.paper-subtle}"
    textColor: "{colors.warm-ink-dark}"
    rounded: "{rounded.circle}"
    width: "36px"
    height: "36px"
  post-card-dark:
    backgroundColor: "{colors.charcoal-surface}"
    textColor: "{colors.warm-ink-light}"
    rounded: "{rounded.lg}"
    padding: "1.35rem 1.5rem"
  post-card-light:
    backgroundColor: "{colors.paper-surface}"
    textColor: "{colors.warm-ink-dark}"
    rounded: "{rounded.lg}"
    padding: "1.35rem 1.5rem"
  photo-card-dark:
    backgroundColor: "{colors.charcoal-surface}"
    textColor: "{colors.warm-ink-strong-light}"
    rounded: "{rounded.lg}"
  photo-card-light:
    backgroundColor: "{colors.paper-surface}"
    textColor: "{colors.warm-ink-strong-dark}"
    rounded: "{rounded.lg}"
---

# Design System: Mango Lands

## Overview

**Creative North Star: "The Quiet Study (靜謐書房)"**

Mango Lands 是一個安靜、獨立且無演算法干擾的個人出版空間，同時承載程式設計筆記與日常攝影紀錄。整體視覺如同一張微暖燈光下的個人書桌與相簿：深色模式採暖炭底色降低夜間閱讀眩光，淺色模式採暖紙底色維持溫潤紙感，讓文字排版與攝影作品自然成為主角，介面永遠退居其後。

系統拒絕社群媒體式的視覺噪音——不放發光光暈、不做浮動彈跳、不用系統 emoji 充當圖示。所有互動僅透過邊框對比與克制的色調微調回饋，並以全本地自建字型與雙主題 WCAG AA ≥4.5:1 對比度作為不可妥協的工藝底線。

**Key Characteristics:**
- 暖炭（Warm Charcoal）與暖紙（Warm Paper）雙主題中性底色，搭配單一芒果琥珀（Mango Amber）強調色。
- 平面無陰影（Flat by Default），以 1px 細邊框與微幅明度層級區分區塊，零發光光暈。
- 本地自建繁中思源黑體搭配 JetBrains Mono，專為長文閱讀與程式碼／日期對齊調校。
- 克制內斂的元件手感：文字連結、標籤與卡片聚焦於閱讀效率與明確鍵盤焦點。

## Colors

單一強調色配暖中性色階的雙主題系統，確保所有文字與互動元件在深淺模式下皆達 WCAG 2.1 AA（≥4.5:1）。

### Primary
- **Mango Amber — Dark** (`--accent`, dark): 深色模式下的連結、active 膠囊底色、鍵盤 `:focus-visible` 外框與 hover 標題強調，搭配深炭字 `--accent-fg` 達 8.43:1 對比。
- **Mango Amber — Light** (`--accent`, light): 淺色暖紙底上的連結、active 膠囊底色與 hover 強調，在所有紙面（底色、次級底、卡片）上皆達 5.35–6.10:1 對比。
- **Mango Amber Soft** (`--accent-soft`): 文章內文連結 hover 與行動選單 active 文字（搭配 `--accent-glow` 半透明底），深淺模式皆維持 AA/AAA 清晰度。

### Neutral
- **Warm Charcoal & Charcoal Surfaces** (`--bg`, `--bg-subtle`, `--bg-surface`, `--bg-surface-hover`, dark): 深色三段式暖炭層級，取代偏冷的藍灰開發者預設底色。
- **Warm Paper & Paper Surfaces** (`--bg`, `--bg-subtle`, `--bg-surface`, `--bg-surface-hover`, light): 淺色微暖紙底與純白卡片面，減少純白螢幕刺眼感。
- **Warm Ink & Warm Stone Muted** (`--fg-strong`, `--fg`, `--muted`): 標題、內文與日期／標籤次要文字，維持 5.5:1 以上可讀對比。
- **Hairline Borders** (`--border`, `--border-hover`): 10–12% 低調靜止邊框與 24–28% 互動邊框，靜默勾勒卡片與分隔線。

### Named Rules
**The One Accent Rule.** 全站僅使用單一芒果琥珀色系作為強調，不引入第二強調色；強調色只用在互動狀態、當前頁指示與焦點框，不鋪滿大面積背景。

**The Semantic Variable Rule.** 禁止在任何頁面或元件寫死深淺色色碼，所有色彩一律透過 `src/styles/global.css` 的 CSS 語意變數取用。

## Typography

**Display & Body Font:** Noto Sans TC（本地 `@fontsource/noto-sans-tc`，僅載入 `400`、`500`、`700`）搭配 `system-ui, -apple-system, sans-serif`
**Label / Mono Font:** JetBrains Mono（本地 `@fontsource/jetbrains-mono`，`400`、`500`）搭配 `ui-monospace, SFMono-Regular, Menlo, monospace`

**Character:** 寬鬆透氣的繁體中文閱讀節奏（`line-height: 1.9`、`letter-spacing: 0.025em`），配上俐落的等寬字體呈現日期、標籤與程式碼，兼顧書寫溫度與技術精確度。

### Hierarchy
- **Display** (`700`, `2.25rem`, `1.25`): 首頁與主頁 `h1` 標題。
- **Headline** (`700`, `1.4rem`, `1.3`): 首頁分類區塊 `h2` 標題（程式設計、攝影紀錄）。
- **Title** (`700`, `1.15rem–1.2rem`, `1.4`): 文章卡與攝影卡 `h3` / `h2` 標題，嚴格小於所屬區塊 `h2`。
- **Body** (`400`, `1rem` 全站 / `1.125rem` 文章內文, `1.9`): 頁面說明與 Markdown 文章正文（Hero 導語限制 `max-width: 60ch`）。
- **Label** (`500`, `0.82rem–0.85rem`, `0.04em` tracking): 日期 `<time>`、文章 `#tag` 與導覽分區小標。

### Named Rules
**The Loaded-Weights-Only Rule.** 僅使用已載入字重 `400`、`500`、`700`；禁止宣告 `font-weight: 600` 或載入未使用的 `300`，避免瀏覽器合成假粗體或浪費字型流量。

## Layout

- **主容器**：單欄置中 `max-width: 1024px`，水平留白 `1.5rem`，垂直主內容區 `padding: 2rem 1.5rem`，維持 `min-height: calc(100vh - 160px)`。
- **垂直節奏**：區塊間距 `3.5rem`（`.topics-container`）、區塊標題下距 `1.5rem`、文章列表項間距 `1.25rem`（末項歸零）。
- **響應式網格**：攝影縮圖網格採 `repeat(auto-fit, minmax(min(280px, 100%), 1fr))`（間距 `1.25rem–1.5rem`），文章少時自動平衡滿欄，窄於 `320px` 視窗亦不水平溢位。
- **斷點**：行動導覽切換於 `768px`（`≤768px` 顯示漢堡選單與 44×44px 頂部按鈕；`≥769px` 自動隱藏行動選單並透過 `matchMedia` 同步收起狀態）；寬螢幕文章側邊 TOC 顯示於 `≥1280px`（關於頁 `≥1600px`）。

## Elevation & Depth

本系統採**預設平面（Flat by Default）**策略，以表面色階差（`--bg` → `--bg-subtle` → `--bg-surface`）與 `1px` 細邊框界定層次，卡片在靜止與 hover 狀態皆不加發光光暈或浮動位移。僅於頂部毛玻璃導覽列與展開式行動選單保留輕微背景分隔。

### Named Rules
**The Zero-Glow Rule.** 禁止使用零位移彩色外光暈（如 `box-shadow: 0 0 0 ... var(--accent)` 或大範圍 `--accent-glow` 卡片陰影）與卡片 hover 上浮位移，讓視線專注於文字與照片。

## Shapes

- **卡片容器**：圓潤克制的 `12px` 圓角搭配 `1px solid var(--border)`，hover／焦點時邊框轉為 `var(--border-hover)`。
- **導覽膠囊與頭像**：主題切換膠囊群採全圓角 `9999px`；品牌頭像與主題切換鈕採正圓 `50%`。
- **程式碼與次級按鈕**：`8px` 圓角；鍵盤 `:focus-visible` 外框採 `2px solid var(--accent)` 與 `3px` offset（`4px` 基礎圓角並由各元件自身圓角覆寫）。
- **攝影縮圖裁切**：統一 `aspect-ratio: 16 / 10`（`object-fit: cover`），無縮圖時保留同比例 `--bg-subtle` 佔位維持網格齊高；圖片與標題之間不加分隔線。

## Components

### Buttons & Theme Toggle
克制俐落的單一圖示圓形控制項，全站 DOM 僅保留一顆（桌機與行動共用）。
- **Shape:** 正圓（`50%`），桌機 `36×36px`，行動版（`≤768px`）擴大至 `44×44px`。
- **Default:** `var(--bg-subtle)` 底色、`1px solid var(--border)`、`var(--fg)` 線條 SVG（`aria-hidden="true"`）。
- **Hover / Focus:** 切換至 `var(--bg-surface)`、`var(--border-hover)`、`var(--accent)` 圖示色；無縮放位移；以動態 `aria-label` 宣告目標動作（不混用 `aria-pressed`）。

### Cards / Containers
平穩、不搶戲的內容容器，區分文字列表卡與攝影縮圖卡。
- **Post Card (`12px` 圓角):** `var(--bg-surface)` 底、`1px solid var(--border)`、`padding: 1.35rem 1.5rem`。採 stretched-link（`h3 > a::after` 鋪滿卡片），使整卡可點同時保持螢幕閱讀器連結簡潔。
- **Photo Card (`12px` 圓角):** 頂部為滿版無邊線 `16:10` 響應式 WebP 縮圖（`widths={[480, 720, 960]}`），下方 `padding: 1.15rem 1.25rem` 放 `h3`/`h2` 標題與等寬 `<time>`；hover 時僅微調背景與邊框色，圖片微幅縮放 `scale(1.02)`（`prefers-reduced-motion` 下停用）。

### Chips / Tags
文章卡片內的標籤為純文字等寬連結（無外框膠囊），避免假互動預期。
- **Style:** `JetBrains Mono`、`0.82rem`、`var(--muted)`、無背景無邊框，置於 `z-index: 1` 覆於 stretched-link 之上。
- **State:** hover 時轉 `var(--accent)` 並顯示底線（`text-underline-offset: 3px`），實際導向 `/tags/<tag>`。

### Navigation
三段式毛玻璃頂部導覽（左側品牌頭像＋名稱、中間主題膠囊、右側輔助連結與主題切換），全程純文字＋單色線條 SVG，不使用系統 emoji。
- **Active State:** 主題膠囊採 `var(--accent)` 底配 `var(--accent-fg)` 粗體字（`aria-current="page"`）；右側輔助連結採 `var(--accent)` 文字與 `2px` 底線。
- **Mobile (`≤768px`):** 保留單一 `44×44px` 主題鈕與 `44×44px` 漢堡鈕；展開選單限高 `calc(100dvh - 64px)` 可捲動，支援 `Escape`（還原焦點）、外部點擊與拉寬至桌機自動關閉。

## Do's and Don'ts

### Do:
- **Do** 所有色彩一律使用 `src/styles/global.css` 的語意變數，並確保深淺模式文字對比 ≥4.5:1。
- **Do** 圖片與連結使用 Astro `<Image>` 響應式 `widths`/`sizes` 與語意標籤（`<time datetime>`、`aria-current="page"`、`.skip-link`）。
- **Do** 讓所有互動狀態在 `@media (prefers-reduced-motion: reduce)` 下安全降級為無動畫。
- **Do** 卡片內含次級連結（如 `#tag`）時採 stretched-link 模式，禁止巢狀 `<a>` 或不可點擊的假按鈕樣式。

### Don't:
- **Don't** 在導覽列、區塊標題或按鈕使用系統 emoji 充當圖示系統。
- **Don't** 為卡片加上發光光暈（`--accent-glow` 外框陰影）或 hover 浮動位移（`translateY`）。
- **Don't** 在樣式中寫死固定 hex 色碼或宣告未載入的 `font-weight: 600`。
- **Don't** 在行動版與桌機版重複渲染相同控制項（如兩顆主題切換鈕），或讓行動端主要按鈕小於 `44×44px`。
