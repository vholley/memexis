# Memexis

Memexis is a personal study and project wiki: an interlinked set of HTML pages covering curriculum the owner is learning, reference material, and hands-on practice work.

It is maintained entirely by an agent. The owner does not edit the repository by hand. They direct changes through conversation, and the agent writes the files. This means the conventions below are not suggestions; they are the only thing keeping the wiki consistent, because no human is reviewing the markup.

Pages are read three ways: in VS Code's Live Preview, by opening the HTML files directly in a browser, and by the agent. Every page is a self-contained HTML file that links three shared assets. There is no build step and no server requirement. Relative asset paths resolve under both Live Preview and direct file access.

## Repository structure

| Path | Holds |
|------|-------|
| `courses/` | Curriculum. Each course is a folder with a README and module subfolders; each module holds study notes, an exercise set, and an exercise `code/` folder. |
| `notes/` | Standalone referenceable notes, organized by topic. |
| `resources/` | Canonical reference articles, organized by topic. |
| `projects/` | Portfolio projects. Each is a folder with a README, subproject pages, and a dashboard. |
| `sources/` | Raw ingested material (papers, articles, transcripts), stored as markdown. |
| `archive/` | Retired content, kept for reference. |
| `assets/` | The three shared files: `base.css`, `prism-vellum.css`, `memexis.js`. |
| `templates/` | One HTML template per page type. |
| `CLAUDE.md` | This file. |
| `log.md` | The agent's working log. Markdown, agent-only. Not a published page. |

A course folder nests: `courses/{course}/README.html`, then a subfolder per module. A module folder holds `README.html`, the study notes under `study/{NN-name}.html`, an `exercises.html` page, and a `code/` folder whose per-exercise subfolders (`code/{NN}-{slug}/`) hold practice code. A project folder is flat: a `README.html`, the subproject pages alongside it, and a `dashboard.html`. Project build code lives in the separate deliverable repository, not in the wiki.

## Page types

There are nine HTML page types. Each has a template in `templates/`.

| `type:` | Purpose | Canonical location | Template |
|---------|---------|--------------------|----------|
| `course` | Course landing page; lists its modules | `courses/{course}/README.html` | `course-readme.html` |
| `module` | Module landing page; lists its study notes | `courses/{course}/{module}/README.html` | `module-readme.html` |
| `study-note` | A unit of curriculum learning | `courses/{course}/{module}/study/{NN-name}.html` | `study-note.html` |
| `exercise` | A module's practice problem set | `courses/{course}/{module}/exercises.html` | `exercise.html` |
| `note` | A standalone referenceable note | `notes/{topic}/{name}.html` | `note.html` |
| `resource` | A canonical reference article | `resources/{topic}/{name}.html` | `resource.html` |
| `project` | A portfolio project landing page | `projects/{topic}/{project}/README.html` | `project-readme.html` |
| `subproject` | One build step of a project | `projects/{topic}/{project}/{NN-name}.html` | `subproject.html` |
| `project-dashboard` | A project's progress tracker | `projects/{topic}/{project}/dashboard.html` | `project-dashboard.html` |

Study notes, notes, and resources differ in intent. A study note is curriculum learning inside a course's structured path. A note is a standalone observation, not bound to a course. A resource is polished, canonical reference. When study material on a topic stabilizes, it can be promoted into a resource.

Course work runs in three tiers: study, practice, and build. Study notes cover a topic. An exercise set gives the module's practice problems, so a topic is applied in context rather than only read; there is one `exercises.html` per module, and each exercise's practice code lives in its own `code/{NN}-{slug}/` subfolder within the module. A project is a portfolio deliverable, a substantial build whose outcome may be published in a separate public repository. A project breaks into subprojects, the ordered build steps, and a dashboard tracks their progress.

## Creating a page

Copy the matching template from `templates/`, fill every `{{PLACEHOLDER}}`, and save it at the canonical path. Each template's asset links (`../../assets/...`) assume the canonical depth; if a page lands at a different depth, adjust the `../` count on the three asset references (two `<link>` in the head, one `<script>` near the end).

Templates mark optional sections as commented-out blocks with an "include only if" note. Uncomment them when they apply; delete the comment when they do not. Repeating elements (cards, rows, list items) appear once with a "repeat per X" note.

## The metadata block

Every page opens with a YAML block inside an HTML comment, placed before `<!DOCTYPE html>`:

```
<!--
memexis:
  type: study-note
  related:
    - ../README
    - 02-vector-search-basics
  sources:
    - reimers-2019
-->
```

| Field | Applies to | Notes |
|-------|-----------|-------|
| `type` | all | One of the nine type values above. |
| `related` | all | Relative paths to related pages. |
| `sources` | all | Source IDs (the filename in `sources/`, without extension). Empty `[]` if none. |
| `status` | `project`, `subproject` | `pending`, `in-progress`, `complete`, or `archived`. |
| `due` | `project`, `subproject` | A date, `YYYY-MM-DD`. |
| `completed` | `subproject` | A date, `YYYY-MM-DD`. Present only when `status: complete`. |
| `deliverable_url` | `project` | URL of the separate public repository holding the build. Present once that repository exists. |
| `revision_needed` | `study-note`, `note` | A short reason string. Present only when the page needs review. |

Lists always use block form (one `  - item` per line), never inline flow (`[a, b, c]`).

## Conventions

### Dates

All dates are `YYYY-MM-DD`. This covers the `due` and `completed` metadata fields and every displayed date (`Updated`, `Refreshed`, and so on). Bibliographic citation years such as `(2019)` and dates that appear inside a prose sentence keep their natural form; those are not date fields. Do not date the content itself: inline framings like "as of 2026" or "the current state in 2026" age the page and are avoided (see STYLE.md).

### Section numbering

Study notes and notes use numbered sections. The CSS auto-numbers each `<h2>` inside `<article>` as `§ 01`, `§ 02`. Write a plain `<h2 id="...">` with no class.

Every other page type uses unnumbered sections. Add `class="unnumbered"` to every `<h2>`. These pages are navigational or reference, not a linear read.

### Headings and IDs

Every `<h2>` and `<h3>` inside `<article>` gets a kebab-case ASCII `id`. The shared script injects a hover-revealed anchor link from each id. Section headings are short and direct. Title a section for its subject; avoid compound `X, and what does not` constructions and let the prose carry the contrast.

### Status

The vocabulary is `pending`, `in-progress`, `complete`, `archived`. A status pill's CSS class and visible text must agree: `status-pending` shows "Pending", `status-in-progress` shows "In progress", `status-complete` shows "Complete", `status-archived` shows "Archived".

### Tags

Lowercase, hyphenated, topical. No namespace prefixes: `pgvector`, not `tech:pgvector`.

### Naming

Folders and files are lowercase and hyphenated. Ordered items, meaning modules within a course and subprojects within a project, take a two-digit numeric prefix matching their position: `03-embeddings`, `01-embedding-a-corpus`.

### Asset paths

Pages link `assets/base.css`, `assets/prism-vellum.css`, and `assets/memexis.js` by relative path. The depth depends on the page's location. The templates encode the correct depth for each type's canonical path.

### Cross-references

Internal links carry `data-preview-type`, `data-preview-title`, and `data-preview-desc` attributes. The shared script renders these as hover preview cards. Apply them to see-also links, page-nav links, and inline links that point to other pages.

## Components

Markup for the building blocks.

**Page scaffold.** Every page has, in order: a `<nav class="breadcrumb">`, a `<div class="readout">` strip, a `<nav class="node-nav">` map, a `<div class="page-eyebrow">`, an `<h1>`, and a `<div class="meta-strip">` of `<span>` items. On study notes and module READMEs a `<nav class="page-nav-top">` sits between the node-nav and the page-eyebrow. The whole page body is one `<article class="page">`, and the `<body>` carries `data-backdrop`. A study note's meta strip carries a single `Updated {date}` span: no read-time estimate and no source count. The `readout` and `node-nav` are part of the SHRINE theme; see [The SHRINE theme](#the-shrine-theme).

**Callouts.** Four variants: `note`, `tip`, `warning`, `info`.

```
<div class="callout note">
  <span class="callout-label">Short label</span>
  <p>Body.</p>
</div>
```

Paired do/avoid examples use a `tip` callout labeled `Do` and a `warning` callout labeled `Avoid`, so the contrast is visible at a glance. The example, usually a code block, goes inside the callout.

**Code, single block.** Dual attributes: `data-lang` on `<pre>` drives the language pill, `language-X` on `<code>` drives Prism highlighting.

```
<pre data-lang="python"><code class="language-python">...</code></pre>
```

Escape `<` and `>` inside `<code>` as `&lt;` and `&gt;`. Long lines wrap automatically; do not hand-break code to fit the page width.

**Code, tabbed.** For one example across several languages.

```
<div class="code-tabs">
  <div class="tabs">
    <button class="code-tab active" type="button">Label</button>
    <button class="code-tab" type="button">Label</button>
  </div>
  <div class="code-panel active"><pre data-lang="..."><code class="language-...">...</code></pre></div>
  <div class="code-panel"><pre data-lang="..."><code class="language-...">...</code></pre></div>
</div>
```

**Math.** KaTeX. Inline is `$...$`, block is `$$...$$`. Content inside `<pre>` and `<code>` is left alone.

**Tables.** Wrap every table:

```
<div class="table-wrap">
<table>...</table>
</div>
```

Add `class="sortable"` to the `<table>` only when the rows are data worth sorting. Fixed reference tables stay plain.

**Figures.** A `<figure>` containing the content (often an inline `<svg>`) and a `<figcaption>`.

**Glossary terms.** `<dfn data-def="The definition.">term</dfn>` renders a hover tooltip for a term defined inline. To link to a page that defines the term instead, use a normal link with `data-preview-*` attributes.

**Highlight.** `<mark>key term</mark>` marks a key term being introduced. Use `<strong>` for stress emphasis. The two are not interchangeable.

**Note cards.** A responsive grid linking child pages: modules on a course README, study notes on a module README, subprojects on a project README.

```
<div class="note-cards">
  <a href="..." class="note-card">
    <span class="note-number">01</span>
    <div class="note-content">
      <span class="note-title">...</span>
      <span class="note-desc">...</span>
    </div>
  </a>
</div>
```

Optional inside `.note-content`: a `<span class="note-badge">Revision needed</span>`, used on module README cards when the linked study note has `revision_needed` set; a `<span class="note-meta">` holding a status pill and a due date, used on project README cards.

**Status pills.** `<span class="status status-{pending|in-progress|complete|archived}">Text</span>`. Class and text must agree, per the Status convention.

**Progress bar.** Project dashboard only. The fill width is completed divided by total, as a percentage.

```
<div class="progress">
  <div class="progress-track"><div class="progress-fill" style="width: 33%"></div></div>
  <div class="progress-label">1 of 3 subprojects complete</div>
</div>
```

**Revision banner.** On a study note or note whose metadata carries `revision_needed`, place a banner directly below the meta strip:

```
<div class="revision-banner"><div><strong>Needs revision:</strong> reason.</div></div>
```

**Page navigation.** A prev/next nav, used on study notes and module READMEs, the two sequential page types. On a study note it links the prev and next study note in the module; on a module README it links the prev and next module in the course.

```
<nav class="page-nav">
  <a href="..." class="prev" data-preview-type="..." data-preview-title="..." data-preview-desc="...">
    <span class="nav-label">&larr; Previous</span>
    <span class="nav-title">...</span>
  </a>
  <a href="..." class="next" data-preview-type="..." data-preview-title="..." data-preview-desc="...">
    <span class="nav-label">Next &rarr;</span>
    <span class="nav-title">...</span>
  </a>
</nav>
```

Omit the prev anchor on the first page in a sequence, the next anchor on the last. Course READMEs, exercise pages, resources, project pages, and dashboards have no page-nav; they are not a linear sequence.

**Footer.** Content pages end with sources, tags, and see-also. Sources is an `<h2 id="sources">` (numbered on study notes and notes, `unnumbered` on every other type) followed by `<div class="sources"><ol>...</ol></div>`. Tags is a `<div class="tags">` of `<a class="tag">` links. See-also is an `<aside class="see-also">` with an `<h3>` and a `<ul>` of preview-linked items.

### Visual and interactive content

The component catalog above covers the common case. Pages may also carry custom inline SVG and small interactive widgets where they make a concept clearer.

Use inline SVG for diagrams, charts, and illustrations beyond what a plain figure holds, such as an architecture, a data flow, a state machine, or a tradeoff curve. Wrap it in a `<figure>` with a `<figcaption>`.

Use a self-contained interactive widget when understanding depends on manipulation: a parameter slider, a live input, a small calculator or simulation. Put its markup, style, and script inline in the page. The page stays one file that works opened on its own; write the widget so the page still reads sensibly when its script does not run.

A static visualization is inline SVG. An interactive chart may load a visualization library such as Chart.js, D3, or Plotly from a pinned CDN version, the way pages already load Prism and KaTeX.

Custom SVG and widgets use the CSS custom properties from `base.css` for color, type, and spacing, so they match the theme. Do not hard-code values the palette already names.

Enrichment earns its place by making a concept clearer or faster to grasp. Study notes, notes, resources, exercises, and subprojects are where it belongs; course and module READMEs stay lean indexes.

Lean on the inline components, not just the big ones. A page written at practitioner depth should routinely reach for: a `<dfn data-def="…">` tooltip the first time it uses a term worth pinning down inline; `<mark>` on the key phrase a section introduces (and `<strong>` for stress — they are not interchangeable); and a `callout` where a point deserves to break out of the prose — `note`/`info` for an aside, `tip` for a recommended practice, `warning` for a trap (traps live inline next to their material, per Gotchas and traps). These cost little and make a page read as a designed reference rather than a wall of text. Use them where they genuinely help; do not sprinkle them so thickly that everything is marked and nothing stands out.

## The SHRINE theme

The wiki wears a corru.observer-inspired reskin: a dark pointillist base (gray/black primary), cyan and magenta as the only accents, Silkscreen pixel headers, IBM Plex Mono body. It is delivered entirely through the three shared assets — same filenames, same class contract. Every existing class and behavior renders unchanged under the skin; the theme is additive. The conventions below are the theme's own markup, which every page carries or may use.

Semantic color mapping: cyan = interactive / complete / glossary, magenta = emphasis / warning / in-progress, grays = everything else. Custom SVG and widgets draw from the palette tokens (see the palette table below), never hard-coded values.

### System panel

A ring-and-dot glyph, fixed in the page's top-right corner, opens a slide-over panel on the right (CRT flicker-in). The panel holds the readout info (signal, live clock, rev), the theme toggle, and the linked-nodes map. Esc or the ✕ closes it. The glyph and panel are injected automatically by `memexis.js`; a page supplies only the `.readout` strip and the `nav.node-nav`, both of which are invisible in place and render inside the panel.

The `.readout` strip sits directly after the breadcrumb:

```
<div class="readout">
  <span class="readout-live">signal stable</span>
  <span>clock <span data-clock></span></span>
  <span>rev 01</span>
</div>
```

`[data-clock]` ticks live. `rev` is a plain revision counter; use `rev 01` unless a page tracks its own.

### Node-map nav

The node map sits directly after the `.readout` strip. It renders inside the system panel as a mini node map — this page at the hub, each link a connected node — using real anchors that navigate.

```
<nav class="node-nav" data-backlinks="6" data-outlinks="4">
  <a href="godel.html">gödel</a>
  <a href="recursion.html">recursion</a>
  <!-- up to 6 links -->
</nav>
```

Populate the links from the page's `related` metadata: each becomes one node, `href` is the related path with `.html` appended, and the label is the short lowercase form of the target's `<h1>`. Cap at six links. `data-outlinks` is the number of node links; `data-backlinks` is the number of other pages whose `related` lists this page; both fill the panel's footer readout. `data-hub` overrides the hub label (the index uses `data-hub="memexis"`).

### Random page backdrop

`data-backdrop` on the `<body>` injects a fixed texture layer (stipple-shrine, fractal-void, or marble-warp) behind the page, under a theme-aware legibility veil that adapts when the theme toggles.

```
<body data-backdrop>            <!-- stable pick per page (hash of the path) -->
<body data-backdrop="random">   <!-- new draw on every load -->
<body data-backdrop="shrine">   <!-- pinned: shrine | void | marble -->
```

Convention: put bare `data-backdrop` on every content page, so each page keeps a stable backdrop; use `random` only where surprise is wanted (the index). This is the only place imagery appears in the wiki — there are no header or banner images. Do not place image banners at the top of pages; atmosphere comes from the backdrop alone.

### Cipher answers

```
<span class="cipher">The answer text.</span>
```

Renders as churning glyph noise; hovering the text decrypts it instantly, and leaving reseals it. Keyboard-focusable; screen readers get the plain text. Use only to hide quiz or exercise answers — never for prose.

**Self-check quiz.** Study notes and notes carry a short quiz near the end, one numbered `<h2 id="quiz">Quiz</h2>` placed just before the Sources footer. Three to six questions that check the note's key ideas; each answer is hidden in a `.cipher` span the reader hovers to reveal, so the page doubles as active recall.

```
<h2 id="quiz">Quiz</h2>
<p><strong>Q1.</strong> Question text?<br>
<span class="cipher">The answer.</span></p>
<p><strong>Q2.</strong> Question text?<br>
<span class="cipher">The answer.</span></p>
```

Add this only going forward — new study notes and notes get a quiz; do not retrofit the existing pages for now. Exercise pages are unaffected: they keep their own problem-set structure and, per the exercise workflow, still show no worked solutions.

### Header integrity decay

```
<h2 id="lost-section" data-integrity="38">Section title</h2>
```

`data-integrity` is 0–100; lower means more corrupted glyphs. Hovering restores the true text. Headers only — body text must always stay legible.

Two uses, both sparing. It can mark a stub or orphan (roughly 60 for a draft, 30 for a known-broken section, ~40 for a known stub). It can also be pure atmosphere: on the order of one decayed header every few pages, on a single randomly chosen non-critical `<h2>`/`<h3>`, so the wiki feels intermittently corrupted rather than uniformly clean. Keep it rare — more than one decayed header on a page, or a decayed header on most pages, turns the effect into noise and hurts scannability. Never decay a section heading a reader needs to navigate by (Sources, the first heading, a heading linked from elsewhere).

### Typewriter intro

```
<span data-typewriter>personal study archive online. awaiting input</span>
```

Types on load and leaves a blinking caret. Index only.

### Kill switch and reduced motion

`<html data-effects="off">` disables scanlines, the `h1` glitch flicker, and the glyph, header-bar, and node-panel animations. `prefers-reduced-motion` disables all churn and typing automatically.

### Palette reference

| Role | Dark (default) | Light |
|------|----------------|-------|
| Background | `#050505` | `#f4f3f5` |
| Body text | `#c8c8cc` | `#2a2a2e` |
| Bright text | `#f0f0f2` | `#0a0a0b` |
| Cyan accent | `#35e0e8` (ink: same) | ink `#0a8a90` |
| Magenta accent | `#e03ed8` (ink: `#f2a3ea`) | ink `#a01a98` |

## Gotchas and traps

Topic-specific traps and failure modes are documented inline, in the section whose material they qualify, as a `warning` callout:

```
<div class="callout warning">
  <span class="callout-label">Short label</span>
  <p>The trap and how to avoid it.</p>
</div>
```

Place each trap next to the content it concerns rather than collecting traps in a dedicated section at the end. There is no Gotchas section and no metadata field; a trap is part of the section it belongs to. One `warning` callout per trap.

## Writing style

Pages are written for the owner, a senior data professional. Write at practitioner level and do not define common terms. Prefer plain, direct prose that explains the reasoning behind a thing, not only the thing itself. Keep lede paragraphs short. Keep tool-specific specifics, such as exact API parameter names and version numbers, in the provider, comparison, or worked-example sections rather than in the conceptual explanation, so the explanation reads the same as tools change.

Study notes, notes, and resources can be substantive. Course and module READMEs stay lean; they are indexes, and their job is to point, not to explain. A project README is a portfolio brief: the problem, the deliverable, success criteria, and the subproject arc, with build detail in the subproject pages.

`STYLE.md` at the repository root is the full prose style guide, covering sentence-level phrasing, vocabulary, the rhetorical patterns to avoid, and a polish checklist. Read it before writing page content and run its checklist before presenting.

## Workflows

### Committing changes

Never commit to `main` directly. Every change goes onto a feature branch and into a pull request for the owner to review and merge: create the branch, push the change to it (including any `log.md` entry, in the same branch as the content), then open the pull request. The agent opens it; the owner merges. This applies to every commit, including small fixes and log-only updates.

### Ingesting a source

Raw material (a paper, article, or transcript) goes into `sources/` as a markdown file. The filename without its extension is the source ID, which `sources:` metadata references. Ingesting a source does not by itself create a page. The source becomes referenceable and may later inform a study note, note, or resource.

### Adding a note

Copy `templates/note.html` to `notes/{topic}/{name}.html` and fill it. Add `related` links to connected pages, and add a see-also link back from any page closely related to it.

### Adding a module's exercises

Copy `templates/exercise.html` to `courses/{course}/{module}/exercises.html` and fill it with the module's practice problems. Number each exercise and name the concept it practices. Create the module's `code/` folder alongside; when an exercise is started, add a `code/{NN}-{slug}/` subfolder for its practice code, numbered to match the exercise. Link the exercise page from the module README.

### Scaffolding a project

Create `projects/{topic}/{project}/` containing: `README.html` from `project-readme.html`; one subproject page per planned step, from `subproject.html`, named `NN-{name}.html`; and `dashboard.html` from `project-dashboard.html`. The README's subproject cards, the dashboard's schedule rows, and the `related` metadata lists all reference the subprojects. Keep the three in sync. Build code lives in the separate deliverable repository, not in the wiki; once that repository exists, record its URL in the project README's `deliverable_url`.

### Updating project progress

When a subproject's status changes, update all of: its `status` (and `completed`, if it is now done) in its metadata and meta strip; the matching status pill in the project README's subproject card; the project README's progress count in the meta strip; the dashboard's schedule row, progress bar fill width, and progress label; and the dashboard's `Refreshed` date.

### Archiving

Move retired content into `archive/`, preserving its folder structure. If it is a project, set `status: archived`.

### Lint pass

A consistency sweep over the wiki. Check that every page has a metadata block with a valid `type`; dates are `YYYY-MM-DD`; metadata lists are block-form; every `<article>` `<h2>` and `<h3>` has an id; section numbering matches the page type; status pill classes and text agree; internal links resolve; and `related` and `sources` entries point at real targets.

## Assets

Three shared files in `assets/`, linked by every page. Do not duplicate or override them per page. The theme is uniform across the wiki.

- `base.css` is the full theme: layout, typography, color tokens, and the styling for every component. Code blocks wrap long lines rather than scrolling horizontally.
- `prism-vellum.css` is the syntax-highlighting theme for code blocks, mapping Prism's token classes to the wiki's color tokens.
- `memexis.js` is page behavior: hover anchor links on headings, hover preview cards on cross-reference links, sortable tables, and tabbed code blocks.

Prism and KaTeX themselves load from pinned CDN versions. Only the three files above are local.
