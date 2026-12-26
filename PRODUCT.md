# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Implemented: React, TypeScript, Vite, ordinary CSS, reusable components, and self-hosted Be Vietnam Pro fonts. Local attempts, drafts, and recordings use IndexedDB. The production build is static; hosting provider remains undecided. See `README.md` for run and verification commands.

## Users

Primarily Vietnamese university students in technology-related majors; the owner reports the audience is mostly male. Learners range from lost-foundation beginners to intermediate and advanced students practicing practical four-skill English (Listening, Speaking, Reading, Writing) usable for both real-world communication and certificate exams (TOEIC, IELTS, VSTEP, etc.).

## Product Purpose

Turn supplied guides into repeatable 20–30 minute study sessions: learn one technique, attempt an activity, review evidence or a model, and retry a weakness.

## Positioning

A focused, zero-pressure English study workspace built around four-skill task types, with actionable review and preserved work. Progress indicators exist strictly to encourage learners and sustain motivation, never to penalize missed days or certify exam scores.

## Operating Context

Students study on mobile and desktop. Vietnamese navigation and explanations support English exercises and model answers. Guest access saves work on the current browser and device. Provide export and deletion; local storage may be cleared and does not provide cross-device sync.

## Capabilities and Constraints

- Four skills: Listening, Speaking, Reading, and Writing, organized by task type rather than exam-specific part/task labels so content applies to both general proficiency and certificate preparation.
- Optional local-first learner accounts (`#account`) with a single role (`Người học`), SHA-256 salted password hashing, per-account IndexedDB storage isolation, automatic Community display-name prefill, and frictionless guest mode.
- Overview (`#today`) frames progress milestones as motivation without pressure and presents dedicated resource tracks for beginners/lost-foundation learners versus intensive learners.
- Beginner Starter Kit (`#starter`): 14 Vietnamese-targeted IPA pronunciation groups with slow 0.7x Web Speech audio, 8 survival sentence frames with saved practice inputs, a 6-question untimed 5-minute warm-up quiz, a 15-word starter IPA flashcard deck, and 0.75x–1.25x audio speed controls across lessons and Listening practice.
- A source-backed lesson library has 17 task-type modules: four Listening types, three Speaking types, two Writing types, and eight Reading question types.
- Each module exposes theory, exercise/planning guide, small exercises, full exercises, and answer review. Source tables, figures, and audio remain available. “Full exercise” follows the source terminology and does not imply a complete mock test.
- Lesson stages, self-marked completion, per-exercise answers, and notes save locally and enter backups. Most imported exercises use an answer notebook and the original key; six curated workspaces provide the existing structured practice controls. Do not imply that all imported tasks auto-grade.
- A three-step start guide for first-time visitors: how the app works, choose a level, open the first suggested lesson. It can be skipped and reopened from Cẩm nang.
- Study habits: a study day is recorded when a lesson step is marked done or a practice attempt is completed; Tổng quan shows the streak and a small daily goal (default 1 step, about 20 minutes). The app does not time sessions, so minutes are an estimate per step.
- Learner-made vocabulary flashcards with a fixed 1–3–7–14–30 day schedule (remembered: up one level; forgotten: back to level 1), quick-add from lessons, a due count on Tổng quan, and five optional sample decks the learner can copy in.
- A self-reported level (Mới bắt đầu, Trung bình, Khá) reorders suggested lessons and tips. Learners can choose directly or answer a five-question yes/no self-check that recommends a level they then confirm. It is a suggestion, never a lock or an assessment, and the self-check is not a placement test.
- A free tools page (`#tools`) and suggestions for free speaking practice. Free options come first because most surveyed students spend nothing on learning.
- A short note that UIT's outcome is measured in TOEIC (standard programmes, 2024 intake onward: Listening–Reading ≥ 450, Speaking–Writing ≥ 185) and that EngStudyMate's four-skill task-type lessons support both practical proficiency and certificate preparation.
- A feedback button on every page opens the team's Google Form (link set in `src/config.ts`).
- Automatically mark objective questions using checked, question-specific rules.
- Speaking supports preparation, recording, playback, download, deletion, and guided self-review.
- Writing supports planning, autosaved drafts, word counts, revisions, and model comparison.
- Use existing short Reading drills first. The owner will add deeper exercise sets later.
- Preserve unfinished work, saved mistakes, and attempts.
- Reveal answers and models after an attempt or explicit request.
- Defer cloud sync, multi-role admin/teacher accounts, payments, private messaging, AI conversation, automated exam scoring, complex adaptive learning, and university eligibility checking. Local-first learner accounts (`Người học`) and a community board are in scope.
- Preserve original source files during conversion. Check provenance and content accuracy before publication.

## Brand Commitments

The owner rejected the campus-journal aesthetic. The replacement is a practical technical field-manual interface. Its look is minimalist: white and neutral-grey surfaces, a light navigation rail, and violet (chosen by the owner) kept for primary buttons, links, progress and the current selection. Gold appears only on the day-streak icon. Clear sans-serif typography, direct interface copy, and useful study information carry the rest. Avoid botanical decoration, literary styling, motivational slogans, and decorative code. Audience relevance comes through task clarity, not gender stereotypes. See `DESIGN.md` for implementation tokens. The product name is EngStudyMate.

## Evidence on Hand

The project survey of 132 students reports: 42.4% name low motivation as the largest barrier, 70.5% self-study under 2 hours a week, 54.5% find vocabulary hard to remember, 43.9% hesitate to speak, 61.1% spend nothing on learning, and 60.6% want a clear roadmap. Streaks and goals, flashcards, speaking suggestions, free tools and level-based suggestions respond to these findings respectively. These are survey results, not measured outcomes of the app.

Eight DOCX files, 76 MP3 files, and one eight-page PDF in the original skill and research directories. See `docs/content-audit.md` for findings and verification limits. Research documents are supplied evidence, not independently validated product claims.

## Product Principles

1. Make the next useful study action obvious.
2. Connect review to evidence and a concrete retry.
3. Preserve student work through refreshes and navigation.
4. Keep learning content separate from presentation.
5. Show only progress and assessment the app can substantiate.

## Accessibility & Inclusion

Support keyboard operation, visible focus, readable typography, responsive layouts, and reduced motion. Explain recording permissions and storage failures. Provide transcripts for checked Listening content, with deliberate reveal during practice.

## Success and Open Decisions

Pilot with 5–8 students. Observe whether students finish an activity, use feedback, retry, and return. Do not invent numerical success thresholds before collecting a baseline.

Open: product name, hosting provider (Netlify or Vercel steps are in `README.md`), the feedback form link, broader browser support matrix, content publication permissions, verified audio alignment, and future sync requirements. Chromium desktop/mobile flows have been tested; this does not establish cross-browser coverage.
