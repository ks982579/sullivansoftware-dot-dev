# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**sullivansoftware-dot-dev** is a Next.js 15 portfolio website for Kevin Sullivan (Software Engineer), migrated from Astro. The site has two switchable themes, Retro Neon (dark, the default) and Japanese Retro (light), and includes pages for projects, blog posts, Master's programme notes with LaTeX support, a hierarchical todo list with localStorage persistence, a quiz application for creating and taking quizzes, and text-to-speech and file-to-speech tools.

- **Framework:** Next.js 15.5.9 (React 19, TypeScript 5)
- **Styling:** Tailwind CSS 3.4.1 + Material-UI 6.4.4
- **Deployment:** Netlify
- **Development:** Turbopack (via `next dev --turbopack`)

## Quick Commands

```bash
# Development
npm run dev              # Start dev server with Turbopack (http://localhost:3000)
npm run build            # Production build
npm start                # Run production server
npm run lint             # ESLint check
npm run typecheck        # TypeScript type checking
npm test                 # Vitest unit tests (single run)
npm run test:watch       # Vitest in watch mode
npm run netlify          # Netlify CLI
```

## Project Architecture

### Directory Structure

```
src/
├── app/                      # Next.js App Router pages
│   ├── page.tsx             # Landing/home page
│   ├── layout.tsx           # Root layout with MUI ThemeProvider
│   ├── globals.css          # Global styles and animations
│   ├── /about               # About page with timeline
│   │   ├── /[...slug]       # Markdown pages from src/content/about, nested folders included
│   │   └── /edu             # Degree pages from src/lib/education.ts
│   │       ├── /[slug]/page.tsx
│   │       └── /components  # CourseCard, ThesisCard
│   ├── /projects            # Projects listing, from src/lib/projects.ts
│   │   ├── page.tsx
│   │   └── /components/ProjectCard.tsx
│   ├── /blogs               # Blog index and dynamic [slug] routes
│   ├── /notes               # Master's programme notes with LaTeX support
│   │   ├── page.tsx         # Notes index with expandable topic cards
│   │   ├── /[topic]/[subtopic]/[slug]  # Dynamic route for individual notes
│   │   └── /components
│   │       ├── TopicCard.tsx           # Client component for expandable cards
│   │       ├── TTSSettings.tsx         # Collapsible TTS voice/rate/pitch panel (client)
│   │       ├── TTSParagraph.tsx        # Hoverable <p> wrapper with TTS start/stop (client)
│   │       └── TTSList.tsx             # Hoverable <ul>/<ol> wrapper with TTS start/stop (client)
│   ├── /x-to-speech         # Speech tools
│   │   ├── page.tsx         # Hub linking to both tools
│   │   ├── /text/page.tsx   # Paste or type text → TTS, with PDF text cleanup
│   │   └── /file/page.tsx   # File import (PDF, TXT, MD) → per-block TTS; UI only
│   ├── /todo                # Todo list feature (Projects/Epics/Stories/Tasks)
│   │   ├── page.tsx
│   │   ├── PROJECT.md       # Feature documentation
│   │   └── /components
│   │       ├── TodoItem.tsx          # Individual todo item with inline editing
│   │       ├── TodoForm.tsx          # Form to add new todos
│   │       ├── ProjectSection.tsx    # Top-level container (4-level hierarchy)
│   │       ├── EpicSection.tsx       # Epic + embedded StorySection
│   │       ├── ArchiveSection.tsx    # Archive view for soft-deleted items
│   │       └── WorkspaceTabs.tsx     # Workspace switcher/manager UI
│   └── /quiz-app            # Quiz application for creating and taking quizzes
│       ├── page.tsx         # Server component: reads templates, renders QuizAppClient
│       ├── QuizAppClient.tsx # Client component: quiz list, create/import, and templates
│       ├── /create          # Create new quiz page
│       ├── /edit/[id]       # Edit existing quiz page
│       ├── /take/[id]       # Take quiz with options, timer, and results
│       └── /components
│           ├── QuestionForm.tsx      # Reusable form for add/edit questions
│           ├── QuestionItem.tsx      # Question display with edit/delete/reorder
│           ├── QuizOptions.tsx       # Modal for quiz settings before starting
│           └── Timer.tsx             # Pause/resume timer component
├── components/              # Reusable components
│   ├── Footer.tsx           # Site footer with social links
│   ├── NavBar.tsx           # Top navigation with the theme switch
│   ├── ExternalLink.tsx     # New-tab link used by project and course cards
│   ├── ReferenceList.tsx    # APA 7 reference list shown under about pages
│   ├── ThemeToggle.tsx      # Button that swaps the two themes
│   ├── ThemeProvider.tsx    # MUI theme provider wrapper; follows the active theme
│   ├── MdxContent.tsx       # MDX content renderer with KaTeX support
│   └── TTSSettingsPanel.tsx # Shared TTS settings panel (voice/rate/pitch); used by Notes, file to speech, blogs
├── lib/                     # Utility functions
│   ├── blog.ts             # Blog post file-based data layer
│   ├── notes.ts            # Notes file-based data layer (nested structure)
│   ├── useTodos.ts         # Custom React hook for todo management (workspace-aware)
│   ├── useWorkspaces.ts    # Custom React hook for workspace management
│   ├── useQuizzes.ts       # Custom React hook for quiz CRUD operations
│   ├── quizTypes.ts        # TypeScript interfaces for Quiz, Questions, Answers, Templates
│   ├── quizTemplates.ts    # Server-side reader for quiz template JSON files
│   ├── about.ts            # About pages file-based data layer (nested)
│   ├── references.ts       # Typed sources and APA 7 formatting, used by the neurodivergence pages
│   ├── education.ts        # Typed degrees, thesis and course groups shown on /about/edu
│   ├── projects.ts         # Typed list of projects shown on /projects
│   ├── imageLoader.ts      # next/image loader: Netlify Image CDN in production, original file in development
│   ├── ttsStore.ts         # Module-level singleton for shared TTS settings (voiceId, rate, pitch) — all TTS pages
│   ├── ttsShell.ts         # Module-level lazy singleton: getShell() → shared TTSShell across all pages
│   ├── documents/          # Document parsing for /x-to-speech/file (PDF via mupdf, plain text)
│   │   ├── extractFromPdf.ts   # Lazy-loads mupdf; returns text and images in reading order
│   │   ├── pdfTextBlocks.ts    # MuPDF JSON → paragraph, heading and code blocks
│   │   ├── placeImages.ts      # Pure function: places images among text blocks, column-aware
│   │   ├── joinLines.ts        # Joins wrapped lines and hyphenated words
│   │   ├── extractFromText.ts  # Splits plain text and Markdown at blank lines
│   │   └── contentBlocks.ts, fileTypes.ts
│   └── tts/                # TTS service layer
│       ├── ITTSAdapter.ts          # ITTSAdapter, TTSSpeakOptions, IVoiceProvider interfaces
│       ├── splitIntoChunks.ts      # Sentence splitter (Intl.Segmenter) + 300-char length guard for Kokoro
│       ├── formatTextForSpeech.ts  # Markdown/PDF cleanup before speaking (used by /x-to-speech/text)
│       ├── *.test.ts               # Vitest unit tests for the two modules above
│       ├── __fixtures__/           # Test input texts (e.g. the unmatched-apostrophe regression)
│       ├── TTSShell.ts             # Public API — delegates to active adapter, selectVoice() switches provider
│       ├── TTSFactory.ts           # Static async factory — constructs a ready TTSShell
│       ├── adapters/
│       │   ├── BrowserAdapter.ts   # Wraps window.speechSynthesis; handles sync/async voice loading
│       │   └── KokoroAdapter.ts    # Wraps kokoro-js; WebGPU detection, streaming audio via produce/consume queue
│       └── voices/
│           ├── ITTSVoice.ts        # Shared voice type (id, name, provider, lang)
│           └── VoiceRegistry.ts    # Aggregates voices from registered IVoiceProvider instances
├── theme/                   # Design system (see theme/README.md)
│   ├── themeName.ts        # Theme names, storage key, pre-paint init script
│   ├── useThemeName.ts     # useThemeName() hook and setThemeName()
│   ├── theme.ts            # MUI theme per site theme
│   └── README.md           # Theme documentation and token class table
└── content/
    ├── /about              # neurodivergence.md and /neurodivergence (autism, adhd, what-helps-me, research-and-resources)
    ├── /posts              # Markdown blog posts (frontmatter format)
    ├── /notes              # Markdown notes (nested: [topic]/[subtopic]/*.md)
    │   ├── /algorithms
    │   │   ├── /graph-theory
    │   │   │   └── dijkstra.md
    │   │   └── /sorting
    │   │       └── quicksort.md
    │   ├── /claude-code
    │   │   ├── /advanced
    │   │   │   ├── custom-slash-commands.md
    │   │   │   ├── hooks.md
    │   │   │   ├── mcp.md
    │   │   │   └── slash-commands.md
    │   │   ├── /comparisons
    │   │   │   ├── agents-md.md
    │   │   │   ├── vs-cursor.md
    │   │   │   └── vs-github-copilot.md
    │   │   ├── /fundamentals
    │   │   │   ├── claude-md.md
    │   │   │   ├── dot-claude-directory.md
    │   │   │   └── essential-flags.md
    │   │   ├── /introduction
    │   │   │   ├── installation.md
    │   │   │   ├── overview.md
    │   │   │   ├── resources.md
    │   │   │   └── ways-to-use.md
    │   │   └── /mastery
    │   │       ├── parallel-agents.md
    │   │       ├── planning-workflow.md
    │   │       └── subagents.md
    │   └── /machine-learning
    │       ├── /neural-networks
    │       │   └── backpropagation.md
    │       └── /optimization
    │           └── gradient-descent.md
    └── /quiz-templates     # Quiz template JSON files (auto-loaded as template buttons)
```

### Data Flow

**Blog Posts (File-based, Japanese Retro Themed):**
- Markdown files in `src/content/posts/` with YAML frontmatter
- Parsed by `src/lib/blog.ts` using gray-matter
- Published to `/blogs` page and dynamic routes at `/blogs/[slug]`
- Both blog pages (`/blogs` and `/blogs/[slug]`) styled with Japanese Retro theme, including tan grid background and brown/slate color scheme
- MDX rendering via next-mdx-remote with light theme code highlighting (atom-one-light.css)
- Text colors optimized for readability: dark brown text on light background, primary color headings
- Code blocks styled with light backgrounds and proper contrast

**Todo Feature (localStorage with Workspaces):**
- Client-side state management via `useTodos(workspaceId)` hook in `src/lib/useTodos.ts`
- Workspace management via `useWorkspaces()` hook in `src/lib/useWorkspaces.ts`
- Hierarchical structure: Project → Epic → Story → Task (4-level nesting)
- Each workspace has isolated todo data: localStorage keys use format `todos_workspace_[id]`
- Default "Personal" workspace (id: "default") auto-created for backward compatibility
- Native HTML5 drag-and-drop for reordering/moving items within same parent
- Soft-delete archive pattern (items marked `archived: true` not displayed in main view)
- Inline editing: Click titles to edit Project/Epic/Story names; Task types use textarea
- Shift+Enter in task textarea adds newline; Enter alone saves the task

**Notes Feature (File-based with LaTeX Support + per-block TTS):**
- Master's programme notes organized in nested folder structure: `src/content/notes/[topic]/[subtopic]/*.md`
- Data layer: `src/lib/notes.ts` with recursive folder traversal and hierarchical grouping
- Full LaTeX/KaTeX support for mathematical equations (inline `$...$` and display `$$...$$`)
- Routes:
  - `/notes` - Index page with click-to-expand topic/subtopic cards
  - `/notes/[topic]/[subtopic]/[slug]` - Individual note pages with breadcrumbs
- Frontmatter schema: `topic`, `subtopic`, `title`, `date`, `description`, `tags`, `draft`
- Styling: Accent-blue (#0288D1) theme, left-aligned text, centered display math
- Features:
  - Static site generation (SSG) for all notes at build time
  - Expandable topic cards (mobile-friendly click-to-expand)
  - Count badges showing number of notes per topic/subtopic
  - Code syntax highlighting via highlight.js
  - Japanese Retro theme with grid background
  - **Per-block Text-to-Speech:** hover any paragraph, unordered list, or ordered list to reveal a dark-purple glowing border and Start/Stop buttons; reads the block's text content via Web Speech API
  - **TTS Settings panel:** collapsible panel above the content card with voice selector, rate slider, and pitch slider; settings apply to all blocks on the page via `ttsStore.ts`
- Architecture: Server component for data fetching, client components for interactivity and TTS
- TTS implementation files:
  - `src/lib/ttsStore.ts` — module-level singleton (`voiceId`, `rate`, `pitch`); avoids React Context issues across the RSC/client boundary
  - `src/lib/ttsShell.ts` — module-level lazy singleton (`getShell()`) returning the shared `TTSShell`; all block components call this instead of touching browser APIs directly
  - `src/components/TTSSettingsPanel.tsx` — canonical shared settings panel; loads voices from the registry (browser + Kokoro), calls `shell.selectVoice()` + writes to store; also used by the file-to-speech and blog pages
  - `src/app/notes/components/TTSSettings.tsx` — one-line re-export of `TTSSettingsPanel` for backward compatibility
  - `src/app/notes/components/TTSParagraph.tsx` — wraps MDX `<p>` elements; calls `getShell()` + `shell.speak()/stop()` on click
  - `src/app/notes/components/TTSList.tsx` — wraps MDX `<ul>` and `<ol>` elements (exports `TTSOl`, `TTSUl`); same shell integration as TTSParagraph
  - `src/components/MdxContent.tsx` accepts optional `components` prop (`MDXRemoteProps["components"]`) so any page can inject custom element renderers

**Text-to-Speech Tools (Browser-based):**

`/x-to-speech/text` — Manual TTS (`src/app/x-to-speech/text/page.tsx`):
- Uses its own local `TTSShell` ref (from `TTSFactory.create()`) rather than the shared singleton, since this page manages its own full playback controls (pause/resume)
- Provider-agnostic; the page calls only `TTSShell` — never a browser or Kokoro API directly
- Voice dropdown lists both browser and Kokoro AI voices; selecting a voice activates the matching adapter via `shell.selectVoice(voice)`
- Pitch slider is visually disabled when a Kokoro voice is selected (Kokoro ignores pitch)
- Two text processing modes:
  - **Copy Cleaned Text** (`cleanPdfText`): Same PDF cleanup as speech (rejoins hyphenated words, joins wrapped lines, keeps paragraph breaks) but keeps Markdown and citations
  - **Speech Processing** (`formatTextForSpeech` in `src/lib/tts/formatTextForSpeech.ts`): Strips Markdown and square bracket references, rejoins PDF line-break hyphens via `rejoinBrokenWords()` ("educa- tion" → "education"; skips "pre- and post-", capitals and digits), joins PDF line wraps, keeps blank-line paragraph breaks as sentence boundaries, and leaves snake_case underscores intact

**TTS Service Layer (`src/lib/tts/`):**
- `TTSFactory.create()` — static async factory; constructs `BrowserAdapter`, `KokoroAdapter`, `VoiceRegistry` (both registered), returns a `TTSShell`
- `TTSShell` — single stable API the page uses; `selectVoice(voice)` infers provider and calls `setAdapter()`; `speak/stop/pause/resume` delegate to the active adapter
- `BrowserAdapter` — wraps `window.speechSynthesis`; `loadVoices()` tries `getVoices()` synchronously then falls back to `onvoiceschanged` (cross-browser safe)
- `KokoroAdapter` — wraps `kokoro-js`; lazy model load on first `speak()`:
  - Detects WebGPU via `navigator.gpu.requestAdapter()` and uses `device: "webgpu", dtype: "fp32"` if available; falls back to `device: "wasm", dtype: "q8"`
  - Splits text with `splitIntoChunks()` (not kokoro-js's `TextSplitterStream`) and calls `tts.generate()` per chunk. Kokoro silently truncates input over ~510 phoneme tokens, and `TextSplitterStream` stops splitting after an unmatched apostrophe (e.g. "authors' rule"), so the end of long texts was dropped
  - `splitIntoChunks()` uses `Intl.Segmenter` sentences, rejoins digit-led fragments ("p." + "21)."), and breaks any sentence over 300 chars at `;:,—`, then at spaces
  - Produce/consume queue pattern: `produce()` generates each chunk and pushes blob-URL playback functions onto `audioQueue`; `consume()` plays them sequentially; both run concurrently via `Promise.all` so the next chunk is being synthesised while the current one plays
  - `stop()` sets `_stopped = true` (breaks the produce loop) and pauses any current `HTMLAudioElement`
  - Voice list is a hardcoded static array — no model load required just to populate the dropdown
- `VoiceRegistry` — aggregates voices from registered `IVoiceProvider` instances; adding a third TTS provider is a one-line `registry.register()` call
- `ttsStore.ts` stores `voiceId: string | null`, `rate`, `pitch` — shared by all block components (Notes paragraphs/lists, file-to-speech blocks, blog paragraphs/lists); it does not import the service layer
- `ttsShell.ts` provides a single shared `TTSShell` via `getShell()` — block components call `shell.stop()` before `shell.speak()` so only one block can speak at a time; stopping a block triggers its `onError` callback to reset the "speaking…" badge
- **Blog pages** now include `<TTSSettingsPanel />` and pass `{ p: TTSParagraph, ul: TTSUl, ol: TTSOl }` to `<MdxContent>`, giving blog post readers the same hover-to-speak experience as Notes pages

`/x-to-speech/file` — Document TTS (`src/app/x-to-speech/file/page.tsx`, parsing in `src/lib/documents/`):
- Supports **PDF**, **plain text** and **Markdown** by drag-and-drop, file picker or paste, entirely client-side
- `extractFromPdf()` uses **`mupdf`** (MuPDF.js v1.27, AGPL-3.0), lazy-loaded so the ~15 MB WASM only downloads when a PDF is opened
  - `next.config.ts` sets `experiments.asyncWebAssembly: true`, strips `node:` prefixes and stubs `fs` and `module` for browser builds
- Text comes from `StructuredText.asJSON()` with the `paragraph-break` option; blocks are classed as code (> 80% mono lines), heading (tag, ≥ 14 pt, or short and bold) or paragraph
- Images come from `StructuredText.walk()`, as the JSON has no pixel data. `placeImages()` puts each one before the first text block in its column that starts at or below it. Text keeps MuPDF's order: sorting everything by y would interleave two-column pages
- Reading aids: Bold Focus Reading and adjustable font size
- Playback uses the shared `<TTSSettingsPanel />` and `getShell()`

**Quiz Application (localStorage-based):**
- Located at `/quiz-app` route with create, edit, and take sub-routes
- Client-side state management via `useQuizzes()` hook in `src/lib/useQuizzes.ts`
- All data persisted in localStorage (no external database or API calls)
- Question types: Multiple Choice, Short Answer, and Long Answer
- Routes:
  - `/quiz-app` - Home page with create/import options and quiz list
  - `/quiz-app/create` - Create new quiz with save-as-you-go question builder
  - `/quiz-app/edit/[id]` - Edit existing quiz (reuses create page components)
  - `/quiz-app/take/[id]` - Take quiz with options modal, timer, and results
- Features:
  - **Quiz Creation**: Manual creation with title and optional description
  - **Question Management**: Add questions one at a time with inline editing and reordering (up/down arrows); all answer inputs use textarea for formatting preservation
  - **Multiple Choice**: 1 correct answer + minimum 1 incorrect answer (unlimited options); max 5 randomized choices shown during quiz; textarea inputs preserve formatting
  - **Short Answer**: Question + correct answer textarea (supports multi-line answers) for manual grading with fixed 2-point value
  - **Long Answer**: Question + correct answer textarea (supports multi-line answers) with custom point value (set during creation); manual grading with variable points
  - **JSON Import/Export**: Import quizzes from JSON with validation (available in both create and edit modes); export any quiz to JSON for backup or sharing
  - **Quiz Options**: Randomize questions (default on), custom question count per type (including long answer)
  - **Timer**: Pause/resume timer in top right during quiz
  - **Automatic Grading**: Multiple choice auto-graded with green checkmarks/red X's
  - **Manual Grading - Short Answer**: Display user and correct answers side-by-side with three grading buttons (Correct: 2 pts, Partial: 1 pt, Incorrect: 0 pts)
  - **Manual Grading - Long Answer**: Display user and correct answers side-by-side with two number inputs (Points Obtained, Total Points) for custom scoring
  - **Dynamic Scoring**: Results show Multiple Choice Score, Short Answer Score, Long Answer Score (all update as graded), and Final Grade with real-time percentage calculations
  - **Formatting Preservation**: All textareas and answer displays use `whitespace-pre-wrap` CSS to preserve line breaks and spacing
  - **Retake Option**: Ability to retake quiz with different settings
  - **Templates**: Pre-built quizzes loaded from `src/content/quiz-templates/*.json`; buttons appear automatically based on each file's `title` field; loaded at build time via server component
- Styled with Japanese Retro theme (Burnt Orange accent for secondary buttons, Dark Slate for long answer buttons)

### Design System: Two Themes

`data-theme` on `<html>` is `retro-neon` (dark, default) or `japanese-retro` (light). The choice is saved in localStorage under `theme` and applied by an inline script before first paint.

Colour values live in `src/app/globals.css` as CSS variables, and `tailwind.config.ts` maps token classes to them. **Never hardcode a colour**: use the token classes listed in `src/theme/README.md`, such as `text-on-primary` on a `bg-primary` button.

**Design Patterns:**
- Cards: `p-6 bg-paper rounded-lg border-2 border-primary/20 hover:border-primary/50`
- Buttons: `px-8 py-4 bg-primary text-on-primary font-semibold rounded-lg shadow-md hover:shadow-xl`
- Subtle corner accent borders (2-4px borders in corners for retro flair)
- Grid background pattern at 50px spacing (opacity 0.08)
- Smooth transitions: `transition-all duration-300`
- Border radius: 4-8px

**CSS Animations** (in `src/app/globals.css`):
- `fadeIn`, `slideInUp`, `slideInDown`, `float` - used on page load and interactions
- Implemented via CSS keyframes with classes like `.animate-fade-in`

### State Management & Data Persistence

**No Global State Library** - The project uses React's built-in hooks:
- `useState` for local component state
- `useEffect` for side effects
- Custom hook `useTodos()` for complex todo logic with localStorage sync

**localStorage Details:**
- Key: `todos_data`
- Format: JSON-stringified array of Todo objects
- Syncs on every state change (via useEffect)
- Loads on component mount (client-side only)

**Workspace Data Model:**
```typescript
interface Workspace {
  id: string;              // Unique identifier
  name: string;            // Display name
  createdAt: number;       // Timestamp
}
```

**Todo Data Model:**
```typescript
interface Todo {
  id: string;              // Unique ID (timestamp + random)
  title: string;
  type: 'project' | 'epic' | 'story' | 'task';
  completed: boolean;      // For archive/restore workflow
  archived: boolean;       // Soft-delete flag
  createdAt: number;       // Timestamp
  parentId: string | null; // Reference to parent (project/epic/story)
  order: number;           // Drag-and-drop sort order
}
```

**Quiz Data Model:**
```typescript
interface Quiz {
  id: string;              // Unique ID (timestamp + random)
  title: string;
  description?: string;
  questions: {
    multiplechoice: MultipleChoiceQuestion[];
    shortanswer: ShortAnswerQuestion[];
    longanswer: LongAnswerQuestion[];
  };
  createdAt: number;       // Timestamp
}

interface MultipleChoiceQuestion {
  id: string;
  question: string;
  choices: {
    correct: string;
    incorrect: string[];
  };
  order: number;
}

interface ShortAnswerQuestion {
  id: string;
  question: string;
  answer: string;
  order: number;
}

interface LongAnswerQuestion {
  id: string;
  question: string;
  answer: string;
  totalPoints: number;     // Custom point value (variable)
  order: number;
}
```

**Quiz Template Data Model** (on-disk format, no `id` or `createdAt`):
```typescript
interface QuizTemplateData {
  title: string;
  description?: string;
  questions: {
    multiplechoice: Array<{ question: string; choices: { correct: string; incorrect: string[] } }>;
    shortanswer: Array<{ question: string; answer: string }>;
    longanswer: Array<{ question: string; answer: string; totalPoints: number }>;
  };
}
```

**localStorage Keys:**
- `workspaces` - JSON array of all workspaces
- `active_workspace` - Current workspace ID
- `todos_workspace_[id]` - Todo array for specific workspace (e.g., `todos_workspace_default` for Personal workspace)
- `quizzes` - JSON array of all quizzes
- `theme` - `retro-neon` or `japanese-retro`

## Common Development Tasks

### Adding a New Page

1. Create `src/app/[route]/page.tsx`
2. Use `"use client"` directive if page needs interactivity
3. Style with theme token classes (see `src/theme/README.md`) and check both themes
4. The NavBar and Footer are automatically included via the root layout

### Styling Components

Use Tailwind with the theme token classes defined in `tailwind.config.ts`:
```tsx
<div className="p-6 bg-paper rounded-lg border-2 border-primary/20 hover:border-primary/50 transition-all duration-300">
  {/* Content */}
</div>
```

For MUI components, use `theme.ts` overrides (one palette per theme). For CSS animations, add keyframes to `globals.css`.

### Adding Projects

Add an entry to `projects` in `src/lib/projects.ts`. Cards appear in that order. `status` is `Working`, `In progress` or `Experiment`; `extraLink` is optional.

### Updating Education

Edit `src/lib/education.ts`. Courses sit in `courseGroups`; `projectSlug` links a course to an entry in `projects.ts`, and `thesis` is optional. Never publish grades, student numbers, or tutor and supervisor names.

### Neurodivergence Pages

Markdown in `src/content/about/neurodivergence.md` and the `neurodivergence/` folder beside it. A nested file becomes a nested route, so a new topic such as dyslexia is one new file plus a link from the main page. Frontmatter: `references` (ids from `src/lib/references.ts`) prints the APA list at the bottom, and `reviewed` shows as "Last reviewed". Run `/research-update` to look for new papers.

The pages say Kevin is neurodivergent. Never name their diagnoses, and never address their employer.

### Writing About Research

Applies to any page that brings in information from a source. The opening words must show what kind of statement it is, so it never reads as opinion:

| Opening | Use for |
|---|---|
| As measured by Hull et al. (2017), ... | a number or result |
| As reported by ... | what people said, or what a study did |
| As claimed by ... | the authors' conclusion |
| As stated by ... | official information, such as a health body's definition |
| A claim supported by several sources is that ... | the strongest wording; every source must make the claim itself |
| The limit of this claim is that ... | small samples, self-report, a narrow group |
| From this result we can reason that ... | our own reasoning, not the source's |
| In my experience, ... | Kevin's experience, never mixed with research in one sentence |

- Do not write "As proven by": one study rarely proves a claim.
- Take claims from the paper or its abstract, never from memory.
- APA 7 references with DOI links. `references.test.ts` fails if citations and the list do not match.
- Write simply: short sentences, everyday words, no em dashes.

### Adding Blog Posts

1. Create markdown file in `src/content/posts/[slug].md`
2. Include YAML frontmatter:
   ```yaml
   ---
   title: "Post Title"
   pubDate: "2025-01-15"
   description: "Brief description"
   author: "Kevin Sullivan"
   tags: ["tag1", "tag2"]
   draft: false
   ---
   ```
3. Posts are auto-indexed; use `/blogs` to list or `/blogs/[slug]` for individual post

### Adding Notes

1. Create nested folder structure: `src/content/notes/[topic]/[subtopic]/[note-name].md`
2. Include YAML frontmatter:
   ```yaml
   ---
   title: "Note Title"
   topic: "Machine Learning"        # Display name (e.g., "Machine Learning")
   subtopic: "Neural Networks"      # Display name (e.g., "Neural Networks")
   date: "2025-01-15"
   description: "Brief description" # Optional
   tags: ["tag1", "tag2"]           # Optional
   draft: false                     # Set to true to hide from production
   ---
   ```
3. Use LaTeX for equations:
   - Inline math: `$E = mc^2$`
   - Display math (centered): `$$\int_a^b f(x) dx$$`
4. Notes are auto-indexed by topic and subtopic
5. URL structure: `/notes/[topic-slug]/[subtopic-slug]/[note-slug]`
   - Slugs are auto-generated from display names (lowercase, hyphens)

### Modifying the Todo Feature

The todo feature is self-contained in `src/app/todo/` with workspace support:

**Core Hooks:**
- `useWorkspaces()` in `src/lib/useWorkspaces.ts` - Manages workspace CRUD operations and active workspace switching
- `useTodos(workspaceId)` in `src/lib/useTodos.ts` - All todo operations are workspace-scoped via the workspaceId parameter

**Components:**
- `src/app/todo/page.tsx` - Main page, integrates both hooks, renders WorkspaceTabs and all sections
- `src/app/todo/components/ProjectSection.tsx` - Top-level container with inline title editing
- `src/app/todo/components/EpicSection.tsx` - Mid-level container with inline editing, contains StorySection component
- `src/app/todo/components/TodoItem.tsx` - Individual items (complete with inline editing, checkbox, type badge, action buttons)
- `src/app/todo/components/TodoForm.tsx` - Add new items form with type selector
- `src/app/todo/components/WorkspaceTabs.tsx` - Tab UI for switching/creating/renaming/deleting workspaces
- `src/app/todo/components/ArchiveSection.tsx` - Soft-deleted items with restore functionality

**Editing & Input:**
- **Project/Epic/Story titles:** Click to edit inline with pencil button. Enter saves, Escape cancels.
- **Task textarea:** Multi-line editing. Shift+Enter adds newline, Enter alone saves. Escape cancels.
- **Workspaces:** Click workspace name to edit, or use dedicated edit buttons.

**Reference:** See `src/app/todo/PROJECT.md` for detailed feature documentation

### Using the Quiz Feature

**Creating Quizzes:**
1. Navigate to `/quiz-app`
2. Click "Create New Quiz" and enter title and optional description
3. Add questions one at a time using "Multiple Choice" or "Short Answer" buttons
4. Use up/down arrows to reorder questions within their type
5. Click "Finish Quiz" when done

**Importing Quizzes:**
1. Click "Import from JSON" on the quiz app home page
2. Paste JSON in the specified format (validation errors shown inline)
3. Quiz is immediately available in the quiz list

**Loading from Templates:**
1. Template buttons appear automatically under "Use a template" in the Create a Quiz section
2. Each button is labelled with the `title` from its JSON file
3. Click a template button to load it into Your Quizzes; it can then be taken or edited
4. To add new templates, drop a `.json` file into `src/content/quiz-templates/`

**Taking Quizzes:**
1. Click "Take Quiz" on any quiz from the list
2. Configure options: randomization, question count per type
3. Click "Start Quiz" to begin
4. Use pause/resume timer as needed
5. Click "Complete Quiz" to view results
6. Multiple choice questions are auto-graded; short answer questions show grading buttons (Correct/Partial/Incorrect) to manually assign points
7. Short Answer Score updates dynamically as questions are graded; Final Grade combines both MC and SA scores

### Modifying the Quiz Feature

The quiz feature is self-contained in `src/app/quiz-app/`:

**Core Hook:**
- `useQuizzes()` in `src/lib/useQuizzes.ts` - Manages all quiz CRUD operations with localStorage sync

**Pages:**
- `src/app/quiz-app/page.tsx` - Server component: reads quiz templates from disk, renders QuizAppClient
- `src/app/quiz-app/QuizAppClient.tsx` - Client component: quiz list, create/import/template UI, and action buttons
- `src/app/quiz-app/create/page.tsx` - Create new quiz with question builder
- `src/app/quiz-app/edit/[id]/page.tsx` - Edit existing quiz (reuses QuestionForm and QuestionItem components)
- `src/app/quiz-app/take/[id]/page.tsx` - Take quiz with options modal, timer, and results display

**Components:**
- `src/app/quiz-app/components/QuestionForm.tsx` - Reusable form for creating/editing questions (supports all three question types)
- `src/app/quiz-app/components/QuestionItem.tsx` - Display question with edit/delete/reorder controls (up/down arrows)
- `src/app/quiz-app/components/QuizOptions.tsx` - Modal for quiz settings (randomize, question count for all types)
- `src/app/quiz-app/components/Timer.tsx` - Pause/resume timer component

**Question Types:**
- **Multiple Choice**: Requires 1 correct answer and minimum 1 incorrect answer (all use textarea inputs). During quiz, shows max 5 randomized choices. Auto-graded (1 point per correct answer).
- **Short Answer**: Requires question text and correct answer textarea (multi-line support). Results display both user and correct answers side-by-side with three grading buttons. Each question worth 2 points: Correct (2 pts), Partial (1 pt), Incorrect (0 pts).
- **Long Answer**: Requires question text, correct answer textarea (multi-line support), and custom total points value. Results display both user and correct answers side-by-side with two number inputs for custom grading: Points Obtained (0 to totalPoints) and Total Points (read-only display).

**JSON Import/Export Format:**
```json
{
  "title": "Quiz Title",
  "description": "Optional description",
  "questions": {
    "multiplechoice": [
      {
        "question": "Question text",
        "choices": {
          "correct": "Correct answer",
          "incorrect": ["Wrong 1", "Wrong 2"]
        }
      }
    ],
    "shortanswer": [
      {
        "question": "Question text",
        "answer": "Correct answer"
      }
    ],
    "longanswer": [
      {
        "question": "Question text",
        "answer": "Correct answer",
        "totalPoints": 10
      }
    ]
  }
}
```

**Quiz Templates:**
- JSON files stored in `src/content/quiz-templates/`
- Read at build time by `src/lib/quizTemplates.ts` (same pattern as `blog.ts` and `notes.ts`)
- No `id` or `createdAt` fields needed in the JSON; `importQuiz()` generates them on load
- Button labels are derived from each file's `title` property; buttons sorted alphabetically
- Template format is identical to the JSON Import/Export format above

**Important Implementation Details:**
- Timer component uses separate useEffect cycles to avoid React state update errors during render
- All buttons use specific accent colors (`bg-accent-orange` for secondary, `bg-secondary` for long answer) with the matching `text-on-*` class
- Quiz Options modal uses `bg-paper` with dark overlay (`bg-black/50`) for visibility
- Questions are grouped by type and maintain separate order indices within their type
- Short answer grading uses state management (`shortAnswerGrades`) to track points per question; scoring updates dynamically
- Long answer grading uses state management (`longAnswerGrades`) with `{ obtained: number; total: number }` structure to track custom points per question; scoring updates dynamically
- QuestionForm uses textarea for ALL answer inputs (multiple choice, short answer, long answer) to support multi-line formatting
- All textareas and answer displays use `whitespace-pre-wrap` CSS class to preserve line breaks and spacing
- Grading buttons (short answer) use color-coded styling: green (Correct), yellow (Partial), red (Incorrect) with active state highlighting
- Long answer grading uses two number inputs: Points Obtained (editable, 0 to totalPoints) and Total Points (read-only display)

## TypeScript & ESLint Configuration

**TypeScript:**
- Strict mode enabled (`noUnusedLocals`, `noUnusedParameters`, `noImplicitAny`)
- Target: ES2017
- Path aliases configured (e.g., `@/components/*` → `./src/components/*`)

**ESLint:**
- Uses ESLint 9 with Next.js config
- Enforces React best practices and accessibility rules
- React rule: no `children` prop (use element nesting instead)
- HTML rule: no nested buttons (convert outer button to clickable div)

**Common Fixes:**
- Unescaped quotes in JSX: use `&apos;` or `&#39;`
- Unused variables: remove or prefix with `_` if intentional
- Type issues: always specify explicit types, avoid `any`

## Netlify Deployment

The site is configured for Netlify with:
- `netlify.toml` for build configuration
- Auto-deploy on git pushes to the main branch
- Redirects and build settings configured in netlify.toml

To deploy locally: `npm run build` then push to git or use Netlify CLI.

### Images

- Files under `public/images/` are tracked with **Git LFS** (`.gitattributes`) and stored on GitHub. No `.lfsconfig` is needed: LFS uses the GitHub remote by default.
- One-time setup per machine: install `git-lfs`, then run `git lfs install` and `git lfs pull`. Without it, images are ~130-byte pointer files and look broken locally. **Never run `git lfs migrate`**: it rewrites history. `README.md` has the full steps, and a fix for repeated SSH passphrase prompts on push.
- The 7 original images are still served by **Netlify Large Media**, deprecated since September 2023. New images go to GitHub LFS only; check the first one on a Netlify preview, as this is untested.
- `next/image` uses `src/lib/imageLoader.ts`, which resizes through Netlify Image CDN (`/.netlify/images`). The built-in optimizer returned "not a valid image" because it read the LFS pointer. Image CDN does not run under `npm run dev` or a local `npm start`.

### Known Deployment Issues

Most of these trace back to `kokoro-js` → `@huggingface/transformers`, which pulls in **both** `onnxruntime-web` (used by the site in the browser) and `onnxruntime-node` (never used, but installed).

- **`onnxruntime-node` CUDA download 404s during install (November 2026).**
  - Symptom: Netlify fails at *Install dependencies* with `npm error path .../node_modules/onnxruntime-node` and `Failed to download the binaries: 404 Not Found` for `onnxruntime-linux-x64-gpu-1.21.0.tgz`.
  - Cause: on Linux x64, `onnxruntime-node`'s postinstall script downloads CUDA binaries from GitHub, and that release asset no longer exists. It surfaced once `package-lock.json` was resynced and started pinning `onnxruntime-node@1.21.0`; before that, the lockfile was missing the kokoro-js dependency tree entirely.
  - Fix: `ONNXRUNTIME_NODE_INSTALL_CUDA = "skip"` in `[build.environment]` in `netlify.toml`. The script reads this variable first (`node_modules/onnxruntime-node/script/install.js`, `parseInstallCudaFlag()`).
  - Local installs need the same: `ONNXRUNTIME_NODE_INSTALL_CUDA=skip npm install` (or pass `--onnxruntime-node-install-cuda=skip`).
- **Server function bundle over 250 MB (April 2026, commit `a0c6c5e`).** `kokoro-js`, `onnxruntime-web` and `@huggingface/transformers` were bundled into the Netlify server handler. Fixed with `excluded_patterns` under `[functions."___netlify-server-handler"]` in `netlify.toml`. The site runs TTS client-side only, so the server never needs them.
- **Local `npm install` crashes with `Cannot read properties of null (reading 'edgesOut')`.** This is a bug in npm 10.9.x (bundled with Node 22) when resolving Vitest's optional peer dependencies. Use npm 11 (`npx npm@11.6.2 install ...`) or Node 24, which Netlify uses.

## File Path Aliases

Configured in `tsconfig.json`:
```
@/*          → ./src/*
@/components → ./src/components/*
@/lib        → ./src/lib/*
@/theme      → ./src/theme/*
@/app        → ./src/app/*
@/content    → ./src/content/*
```

Always use these aliases in imports for consistency and maintainability.

## Browser Compatibility

Target modern browsers (Chrome, Firefox, Safari, Edge) that support:
- HTML5 Drag and Drop API (for todo drag-and-drop)
- localStorage (for todo and quiz persistence)
- Web Speech API (for text-to-speech functionality)
- Clipboard API (for paste/copy utilities in TTS tool)
- ES6+ JavaScript and CSS Grid/Flexbox
- CSS custom properties (for theme variables)

## Key Dependencies

- **next-mdx-remote:** MDX processing for blog posts and notes (server-side)
- **gray-matter:** YAML frontmatter parsing for blog and note metadata
- **highlight.js:** Syntax highlighting for code blocks
- **katex:** LaTeX math rendering engine for notes (fast, lightweight)
- **remark-math:** Remark plugin to parse math syntax in markdown
- **rehype-katex:** Rehype plugin to render math with KaTeX
- **@mui/material:** Pre-built React components (used selectively alongside Tailwind)
- **tailwindcss:** Utility-first CSS framework (primary styling approach)
- **remark/rehype:** Markdown processing and HTML transformation

## Recent Updates

- **Neurodivergence pages (December 2026):** One general page became five, with sourced claims, APA 7 references, speech buttons and a "Last reviewed" date. `/about/[slug]` became `/about/[...slug]` to allow nested pages. Added the `/research-update` skill in `.claude/skills/`.
- **Education page (December 2026):** `/about/edu/msc-cs` now has real descriptions for all 18 courses, grouped by theme, plus a thesis section. Degree pages are server-rendered, which removed a flash of "Education not found". The Rust Quiz App was added to `/projects`.
- **Projects page (December 2026):** `/projects` now shows a card per project with a status, tech list and GitHub link, replacing the placeholder. Data lives in `src/lib/projects.ts`; the page makes no GitHub API calls.
- **Image loader and phone layout (December 2026):** `next/image` now resizes through Netlify Image CDN, as the built-in optimizer failed on Git LFS images (see Images under Netlify Deployment). About, Todo and education pages no longer overflow on phones. Text files with Windows line endings now split into paragraphs in `/x-to-speech/file`.
- **Retro Neon theme, nav bar and x-to-speech (December 2026):** Added Retro Neon as the default theme alongside Japanese Retro, with a switch in a new top nav bar. All colours moved to CSS variables, which also fixed `bg-paper` and bare `accent` classes that had never resolved. `/tts` moved to `/x-to-speech/text`; `/tts/filetts` and `/tts/filettsv2` merged into `/x-to-speech/file`, with no redirects. PDF images now appear in reading order instead of at the top of each page. Older entries below use the old routes.
- **Kokoro truncation fix + Vitest (November 2026):** Long texts read with a Kokoro voice could stop before the end. Cause: kokoro-js's `TextSplitterStream` treats a trailing possessive apostrophe ("authors' ") as an open quote and stops splitting, and Kokoro's tokenizer silently truncates any chunk over ~510 phoneme tokens. `KokoroAdapter` now chunks text itself via `src/lib/tts/splitIntoChunks.ts` (Intl.Segmenter + 300-char length guard) and calls `generate()` per chunk. `_fmtTextForSpeech` moved out of `/tts/page.tsx` to `src/lib/tts/formatTextForSpeech.ts`; it now keeps paragraph breaks, keeps snake_case underscores, and no longer lets list-marker removal swallow the preceding blank line. Added Vitest 5.1.0 (`npm test`, config in `vitest.config.mts`) with unit tests for both modules, including the failing text as a regression fixture. Follow-up: `rejoinBrokenWords()` now handles "word- break" hyphens with a space (common when copying from PDFs), not just `-\n`.
- **filetts paragraph detection — median spacing heuristic (April 2026):** Fixed paragraph detection in `/tts/filetts`. MuPDF groups entire text columns into a single text block, so the old one-block-per-MuPDF-block logic produced one giant paragraph for all body text. The fix: `beginLine(bbox)` captures each line's y-coordinates; `endTextBlock` computes midpoint-to-midpoint spacings between consecutive lines, finds the **median** spacing, and treats any gap ≥ 1.5× median as a paragraph boundary. This approach is adaptive — it works correctly for single-, 1.5×-, and double-spaced documents without any hard-coded point thresholds. The page was also renamed from `pdftts` to `filetts` to reflect its generic file-type architecture.
- **TTS integration — Notes, filetts, blogs (April 2026):** Extended the TTS service layer to all reading pages. A new `src/lib/ttsShell.ts` module-level singleton (`getShell()`) provides a single shared `TTSShell` across Notes, pdftts, and blog pages — clicking Start on any block stops whatever is currently playing. The duplicate `SettingsPanel` in pdftts was removed; the Notes `TTSSettings.tsx` component was replaced by a canonical `src/components/TTSSettingsPanel.tsx` that loads both browser and Kokoro voices from the registry and disables the pitch control for AI voices. `ttsStore.ts` was updated to store `voiceId: string | null` instead of the browser-specific `SpeechSynthesisVoice`. Blog post pages now render with `TTSSettingsPanel` and hover-to-speak on all paragraphs and lists, matching the Notes experience. `KokoroAdapter` was also fixed: `_stopped` flag is now reset at the start of each `speak()` call, and `stop()` notifies the interrupted caller via `onError` so UI badges reset correctly.
- **TTS Service Layer — `/src/lib/tts/` (April 2026):** Decoupled all TTS logic from `/src/app/tts/page.tsx` into a provider-agnostic service layer. `TTSFactory.create()` returns a `TTSShell` backed by a `BrowserAdapter` (wraps `window.speechSynthesis`) and a `KokoroAdapter` (wraps `kokoro-js`). The active adapter is chosen lazily when the user selects a voice. `KokoroAdapter` detects WebGPU at runtime (falls back to WASM), loads the model lazily on first `speak()`, and uses a streaming produce/consume queue to handle long paragraphs without timeout. `ttsStore.ts` was stripped to settings-only — the `SullySoftTTS` proof-of-concept class was removed. The `/tts` page now lists both browser and Kokoro voices; pitch control is disabled when a Kokoro voice is selected.
- **Document TTS page — mupdf rewrite (April 2026):** Replaced `pdfjs-dist` with `mupdf` (MuPDF.js v1.27) for proper structured extraction. The page now uses MuPDF's `StructuredText` walker to get MuPDF's own paragraph boundaries, per-character font metadata (`.isMono()` for code detection, `size` for headings), and inline image extraction (`image.toPixmap().asPNG()` → base64). `next.config.ts` updated with `asyncWebAssembly: true`, `NormalModuleReplacementPlugin` to strip `node:` prefixes, and `resolve.fallback` to stub out Node.js built-ins in browser builds. Page is now a generic multi-file-type architecture controlled by a `SUPPORTED_FILE_TYPES` constant. `pdfjs-dist` package remains installed but is no longer used by this page.
- **Notes TTS — list support (April 2026):** Extended per-block TTS in the Notes feature to cover `<ul>` and `<ol>` elements in addition to paragraphs. `TTSList.tsx` contains a shared `TTSList` component parameterised by tag, exporting `TTSOl` and `TTSUl`. Both are passed via the `components` prop to `MdxContent` alongside `TTSParagraph`.
- **Notes per-block Text-to-Speech (April 2026):** Added hover-activated TTS to every note page. Hovering a paragraph, unordered list, or ordered list shows a dark-purple glowing border and ▶ Start / ■ Stop buttons beneath the block. A collapsible "Text-to-Speech Settings" panel above the content card exposes voice, rate, and pitch controls. State is shared between the settings panel and paragraph/list components via a module-level singleton (`src/lib/ttsStore.ts`) — this sidesteps the React Context / RSC boundary issue that arises when `MDXRemote` (server-only) and interactive client components must share state. `MdxContent` was updated to accept an optional `components` prop so the pattern can be reused elsewhere.
- **Quiz JSON Import Fix (February 2026):** Fixed React state batching issue in JSON import functionality for both create and edit modes. Previously, when importing multiple questions via JSON, only the last question of each type would be added due to React batching state updates. The fix batches all imported questions into a single state update, ensuring all questions are properly imported. Also added migration logic to `useQuizzes` hook to ensure old quizzes in localStorage have all three question type arrays (multiplechoice, shortanswer, longanswer) to prevent undefined errors.
- **Long Answer Questions & Formatting Preservation (February 2026):** Added new Long Answer question type with custom point values (set during creation). Long answer grading uses two number inputs (Points Obtained and Total Points) for flexible scoring. All answer inputs now use textarea instead of text input for all question types (multiple choice, short answer, long answer). Added `whitespace-pre-wrap` CSS class to all textareas and answer displays to preserve formatting, line breaks, and spacing throughout creation, taking, and grading workflows. Updated JSON import/export format, quiz options, and all related components to support long answer questions.
- **Quiz Manual Grading System (February 2026):** Enhanced short answer grading in quiz results with three-button grading interface (Correct: 2 pts, Partial: 1 pt, Incorrect: 0 pts). Results now display dynamic scoring with Multiple Choice Score, Short Answer Score (updates in real-time as questions are graded), and Final Grade combining both scores. Short answer correct answer input changed from single-line input to textarea for multi-line formatting support. Grading state persists during results view and resets on quiz retake.
- **Quiz Templates & Footer Link (February 2026):** Added file-based quiz templates in `src/content/quiz-templates/`. Template JSON files are read at build time and rendered as buttons under "Use a template" on the quiz app home page. Buttons are auto-generated from the `title` field — adding a new template is as simple as dropping a `.json` file in the directory. Includes a starter "Networks Quiz" template. The quiz app page was split into a server component (`page.tsx`) and client component (`QuizAppClient.tsx`) to support server-side template loading. A Quiz App link was also added to the site footer Quick Links.
- **Quiz Application (January 2026):** New `/quiz-app` feature for creating and taking quizzes with localStorage persistence. Supports multiple choice and short answer questions with save-as-you-go editing. Features include JSON import/export, randomization options, pause/resume timer, automatic grading for multiple choice, and manual review for short answers. Fully styled with Japanese Retro theme using Burnt Orange accent color.
- **Notes Feature (December 2025):** New `/notes` section for Master's programme study materials with full LaTeX/KaTeX support. Features nested folder organization (topic/subtopic/note), expandable topic cards, accent-blue theme, static generation, and proper left-aligned text with centered display equations. Includes sample notes demonstrating math equations, code blocks, and tables.
- **Next.js Security Update:** Upgraded to Next.js 15.5.9 to patch critical CVE-2025-55182, CVE-2025-55184, and CVE-2025-55183 vulnerabilities.
- **Text-to-Speech Tool:** New `/tts` page provides browser-based text-to-speech with PDF cleanup utilities. Features voice selection, rate/pitch controls, playback management, and two text processing modes (basic cleanup vs. speech-optimized formatting). Fully styled with Japanese Retro theme.
- **Blog Theme Integration:** Both `/blogs` and `/blogs/[slug]` now fully themed with Japanese Retro design system (tan grid background, brown/slate colors). Text colors optimized for readability with dark brown body text and primary color headings.
- **Workspace System:** Todo feature now supports multiple workspaces with isolated data and workspace-specific localStorage keys.
- **4-Level Todo Hierarchy:** Project → Epic → Story → Task structure with proper parent-child relationships.
- **Inline Editing:** All hierarchy levels (Project/Epic/Story) support click-to-edit with pencil buttons; Task items use textarea with Shift+Enter for newlines.

## Documentation Sync

After making structural changes to the project (new pages, routes, components, features, or content directories), update this file to reflect:
- New files/directories in the Directory Structure section
- New features in the Project Overview or Recent Updates sections
- Any new commands, development patterns, or data models

Also update `README.md` if the change affects how someone would set up or run the project.

The Directory Structure and Recent Updates sections are especially important to keep current, as they are the primary reference for understanding the codebase.

## Next Steps & Known Considerations

- **Quiz Feature:** Architecture supports IndexedDB migration path if localStorage limit is reached; future enhancements could include more question types (true/false, fill-in-blank, matching), automated short/long answer grading (keyword matching, fuzzy matching, AI-based scoring), quiz attempt history tracking, and customizable rubrics for long answer questions
- **Todo Feature:** Architecture supports IndexedDB migration path if localStorage limit is reached
- **Drag-and-Drop:** Uses native HTML5 API; consider react-beautiful-dnd for advanced features if needed
- **Performance:** Use `next/image` for new images so they are resized by Netlify Image CDN
- **Testing:** Vitest is configured (`npm test`), currently covering the TTS text pipeline (`src/lib/tts`), document parsing (`src/lib/documents`) and theme logic (`src/theme`); extend to other `src/lib` modules as they change. Tests are not yet part of the Netlify build command
- **Mobile Responsiveness:** Todo and Quiz pages could benefit from mobile-first design improvements for smaller screens
