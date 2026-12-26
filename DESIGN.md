---
name: EngStudyMate
description: A quiet, minimalist workspace for independent English practice.
colors:
  paper: "#fff"
  sheet: "#fff"
  surface-subtle: "#f9f9fa"
  surface-hover: "#f4f4f6"
  ink: "#18181b"
  text: "#3a3a42"
  muted: "#5f5f6b"
  line: "#e8e8ec"
  accent: "#6d28d9"
  accent-hover: "#5b21b6"
  accent-ink: "#4c1d95"
  tint: "#f6f3fe"
  tint-strong: "#ede7fd"
  nav: "#f9f9fa"
  nav-active: "#ede7fd"
  gold: "#b45309"
  focus: "#7c3aed"
  control-border: "#d3d3da"
  correct: "#eff7f2"
  incorrect: "#fdf1f0"
  error-text: "#962626"
typography:
  display:
    fontFamily: "Be Vietnam Pro, sans-serif"
    fontSize: "28px"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Be Vietnam Pro, sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Be Vietnam Pro, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Be Vietnam Pro, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.7
  passage:
    fontFamily: "Be Vietnam Pro, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.95
  label:
    fontFamily: "Be Vietnam Pro, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.5
  metadata:
    fontFamily: "Be Vietnam Pro, sans-serif"
    fontSize: "12px"
    lineHeight: 1.8
rounded:
  tag: "5px"
  control: "8px"
  card: "12px"
spacing:
  action-gap: "10px"
  mobile-gutter: "18px"
  card-padding: "20px"
  grid-gap: "16px"
  section-gap: "52px"
  workspace-padding: "25px"
  workspace-gap: "26px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.sheet}"
    rounded: "{rounded.control}"
    padding: "12px 19px"
  button-secondary:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "10px 15px"
  button-secondary-hover:
    backgroundColor: "{colors.surface-hover}"
  button-text:
    textColor: "{colors.accent}"
    padding: "7px 0"
  field:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.text}"
    rounded: "{rounded.control}"
    padding: "11px 12px"
  filter-selected:
    backgroundColor: "{colors.tint-strong}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.control}"
    padding: "6px 13px"
  card:
    backgroundColor: "{colors.sheet}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-padding}"
  workspace:
    backgroundColor: "{colors.sheet}"
    rounded: "{rounded.card}"
    padding: "{spacing.workspace-padding}"
---

# Design System: EngStudyMate

## Overview

EngStudyMate is a practical self-study workspace for Vietnamese university students. The interface is minimalist: white and neutral grey, generous spacing, hairline borders and one accent colour. Learning content is the most visible thing on every screen. Audience relevance comes from clarity and useful information, without gender stereotypes.

The interface uses direct Vietnamese instructions alongside English learning material. Tokens live in `src/styles/tokens.css`; component styles reference them. Never add raw hex colors or pixel font sizes outside the token file.

**Key Characteristics:**

- A light navigation rail and white pages; grey fills instead of extra boxes.
- One filled violet button per view where possible, for the action the learner most likely wants next.
- One sans-serif family with clear task hierarchy.
- Explicit states, and study information derived from actual work.

**Where styles live.** `theme.css` holds the base elements, the app shell (rail, top bar, tab bar, page heading, footer), workspace and guide pages. `refresh.css` holds shared pieces plus Tổng quan and Bài học. `lesson.css` holds the lesson reader. `features.css` holds the other pages. Edit the original rule; do not add an override further down.

## Colors

Violet marks what can be acted on or is currently selected. Everything else is neutral. Frontmatter records the light values; the single dark block in `tokens.css` holds the dark ones.

### Primary

- **Violet action** (`accent`): the primary button, links, progress fills, the current step.
- **Selected** (`tint-strong` fill with `accent-ink` text): the active navigation item, filters and tabs. Selected controls never use the filled button style, so the primary action stays unique.
- **Reference tint** (`tint`): selected choices and the linked-practice row.
- **Focus violet** (`focus`): visible keyboard focus.

### Secondary

- **Gold** (`gold`): the day-streak icon only.
- **Skill colours:** Listening teal, Speaking orange, Reading blue, Writing green. They appear as a small dot or icon beside the skill name, never as a fill, border or progress colour.

### Neutral

- **White** (`paper`, `sheet`): the page and cards.
- **Light grey** (`surface-subtle`): the suggested-lesson block, notes, answer sheets, and the rail (`nav`).
- **Ink, text, muted**: readable hierarchy. All text meets WCAG AA (4.5:1) in both themes.
- **Hairlines** (`line`): card edges and row separators.

Correct and incorrect answers use pale state fills with explicit review text. Green completion styling indicates a completed task, without implying an assessed band score.

**The State Evidence Rule.** Use color alongside a visible label or explanation; color alone never communicates study results.

## Typography

**Display and body font:** Be Vietnam Pro, with sans-serif fallback. Latin and Vietnamese subsets are self-hosted at weights (400), (500), and (600).

The same clear family carries navigation, interface instructions, English passages, and drafts. Weight and spacing establish hierarchy; literary serif and decorative monospace treatments do not belong to this identity.

### Hierarchy

- **Display:** page headings use `--text-4xl` (28px), and (26px) on mobile.
- **Headline and title:** general section headings use the frontmatter roles. Compact panel headings commonly use (15–17px).
- **Body:** ordinary interface copy uses the body role; task instructions commonly use (13px) with generous leading.
- **Passage:** English source material uses the passage role, bounded at (72ch). Models use (14px) with the same generous leading.
- **Labels:** medium weight distinguishes controls. Secondary metadata uses `--text-xs` (12px), the smallest size in the scale; dates, counters, and timers use tabular numerals where defined.

The type scale has eight steps: `--text-xs` 12, `--text-sm` 13, `--text-md` 14, `--text-lg` 16, `--text-xl` 18, `--text-2xl` 22, `--text-3xl` 26, `--text-4xl` 28 (px). Nothing renders below 12px.
- **Writing:** drafts use (15px) with (1.9) line height; planning fields use (13px).

**The One Family Rule.** Use Be Vietnam Pro for both learning material and interface chrome; preserve Vietnamese glyph coverage.

## Layout

Desktop has a sticky navigation rail (240px, or 69px when collapsed) and a main region bounded at (1280px) with (40px 48px) padding. The rail lists six daily destinations, then a "Hỗ trợ" group with Cẩm nang, Cộng đồng and Công cụ. Its foot holds the account button and one compact row: save status, theme and collapse.

Tổng quan reads top to bottom: one suggested lesson on a grey block, a slim row of three counters, a one-line no-pressure note, then unboxed sections separated by (52px) of space.

Study workspaces use two equal columns when each pane gets at least 420px and a single column otherwise (`auto-fit`), so they adapt without a breakpoint. Each pane has independent white framing and workspace padding. Reading text, models, and supporting descriptions have bounded line lengths.

The layout uses two breakpoints: compact (1200px and below) and mobile (760px and below).

At (1200px) and below, the rail narrows to (228px) and main padding becomes (32px 28px).

At (760px) and below, a top bar holds the brand, account, save status and theme. The main destinations sit in a bottom tab bar that scrolls on its own and keeps the current destination in view. Study panes use mutually exclusive source/work views controlled by sticky tabs. Filters and actions wrap, and long provenance text wraps anywhere. Keep every content column shrinkable.

The lesson reader has a sticky left column (250px) with the five stages and a table of contents, beside an unframed reading column. At (1200px) and below the stages become a row above the content, and source provenance moves into an in-content disclosure. Tables scroll inside their own focusable regions instead of widening the page.

## Elevation & Depth

The interface has no shadows. White surfaces, light grey fills, hairline borders and spacing establish depth. Avoid a bordered box inside another bordered box: drop the inner border or use a grey fill.

A short workspace entrance uses (180ms) timing with a small vertical shift and blur. Button state transitions use (150ms). Reduced-motion preference disables animation, transitions, and smooth scrolling.

## Shapes

Three radii: `--radius-tag` (5px) for small labels, `--radius-control` (8px) for buttons, fields and tiles, `--radius-card` (12px) for cards and panes. Lesson filters and progress bars are the only pill shapes.

## Components

### Buttons

Primary actions use violet fill and white text. When a list repeats the same action (lesson cards, sample decks, practice cards), use the secondary style; only the item in progress or the suggested one gets the fill. Secondary actions use white fill, dark text, and a neutral border. Text actions use violet without a surrounding box and gain an underline on hover. Standard controls have a minimum height of (44px). Disabled buttons use (0.55) opacity and a not-allowed cursor.

Focus is a (3px) outline with (4px) offset. Inside the rail the outline is inset so it is never clipped. Preserve the focus-visible skip link.

### Inputs and fields

Inputs and textareas use white fill, a fine field border, control corners, and the field padding. Disabled fields use a pale tinted fill while retaining readable text. Textareas resize vertically. Native radio and checkbox controls use violet accents. File import exposes focus on its visible label.

### Navigation and filters

Navigation combines line icons with visible labels. The active route uses the selected style, an accent icon, and `aria-current`. When the mobile labels do not fit, the row scrolls on its own (never the page) and keeps the current destination in view. Filters and workspace tabs expose pressed state.

### Containers and indexes

Cards use a white background, a hairline border and card corners. Link lists are rows separated by hairlines, without an outer box. Counts show actual available activities. Study summary values show actual completed work and saved questions.

### Daily progress, flashcards and level suggestions

Tổng quan shows a study strip of three cells (streak, today's goal, due flashcards) separated by hairlines. Values use tabular numerals; a met goal adds a green "Đã đạt" label rather than relying on color. A first-visit level picker uses three bordered choices with `aria-pressed`; after a choice, a suggestions panel pairs three tips with the next lessons. Flashcard review shows one card at a time: the meaning stays hidden until requested, then Quên/Nhớ state their next interval in text, and focus stays inside the card. Styles live in `src/styles/features.css` and use tokens only.

### Study workspace and feedback

Source and work panes share equal visual weight. Source material, charts, native audio, answer fields, and provenance remain live, readable content. Answer review combines tinted feedback with explanations. Completion uses a restrained green banner. Storage failures, recording permissions, saved drafts, reveal states, and recovery actions remain explicit.

The redesign ships no decorative raster imagery. Source charts and audio remain learning material with their existing provenance. Historical campus-journal art is archived outside shipping assets.

### Lesson reader and source material

The Bài học index presents 17 source modules as cards with a five-part progress bar. Each module has five independently accessible stages: Lý thuyết, Hướng dẫn làm bài, Bài tập nhỏ, Bài tập đầy đủ, and Đáp án & xem lại. Stage controls pair a number with a visible label. The current step uses the reference tint and `aria-current="step"`; a check replaces the number for learner-marked completion. The completion toggle exposes `aria-pressed`. Its count describes stages the learner marked as studied, not objectively correct answers or an assessed score.

Source sections use native disclosures with ruled boundaries. The initial theory section opens by default; model answers remain closed with an explicit suggestion to open after attempting the exercise. Search appears for stages with more than five sections and has a visible no-results message. Source paragraphs use (14px), (1.95) leading, and a (75ch) maximum; on mobile they use (13px) and (2) leading. Figures preserve their source proportions, cap their height at (750px), and link to the original image for enlargement. Tables retain source rows with (12px) text, a tinted first row, and a (400px) minimum width within horizontal scrolling. Mobile table cells use (11px) text.

Audio is grouped in a labeled disclosure with native players, deferred preload, and explicit load failure/retry controls. Source filenames and limitations remain available through Nguồn & lưu ý, including the in-content disclosure when the overview is hidden. Figures and audio are source evidence; embedded figure provenance and `src/content/curriculum-assets.json` record their origin.

Per-exercise notebooks and stage notes use labeled, vertically resizable fields, (14px) text, and visible local-save guidance. Notes survive stage changes. Save status and storage failures remain explicit. Linked practice actions open the existing answer or recording workspace. Lesson JSON loads on demand with a visible loading status and a recoverable error alert; retry preserves saved work. Use the same recovery pattern for audio failure.

## Do's and Don'ts

### Do:

- **Do** keep surfaces white or neutral grey and save violet for actions, progress and the current selection.
- **Do** keep selected, saved, submitted, and error states explicit in text and semantics.
- **Do** preserve keyboard focus, readable learning material, and reduced-motion behavior.
- **Do** derive study counts and progress from actual activity and saved work.
- **Do** label learner-marked stage completion separately from assessed answer correctness.

### Don't:

- **Don't** reintroduce botanical imagery, literary serif styling, motivational slogans, or decorative code.
- **Don't** add shadows, gradients, or a second accent colour.
- **Don't** nest bordered boxes.
- **Don't** invent analytics, official endorsement, or automated band scores.
- **Don't** use decorative artwork or generated copy as learning evidence.
