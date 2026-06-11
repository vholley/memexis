# Memexis

A personal study and project wiki: an interlinked set of HTML pages covering curriculum the owner is learning, reference material, and hands-on practice work. The name combines Memex (Vannevar Bush's 1945 personal knowledge device) with the -xis ending of praxis.

**This is a template repository.** Fork it to start your own wiki. The agent handles all page creation and maintenance; you direct changes through conversation.

## How it works

Pages are self-contained HTML files linked by three shared assets in `assets/`. There is no build step and no server requirement. Every page reads correctly in VS Code Live Preview and by opening the file directly in a browser.

The wiki is maintained entirely by an agent. `CLAUDE.md` contains the authoritative conventions — page types, metadata schema, component markup, and workflows. `STYLE.md` is the prose style guide. The agent reads both before writing any content.

## Repository layout

| Path | Holds |
|------|-------|
| `courses/` | Curriculum. Each course is a folder with a README and module subfolders. |
| `notes/` | Standalone referenceable notes, organized by topic. |
| `resources/` | Canonical reference articles, organized by topic. |
| `projects/` | Portfolio projects, each with a README, subproject pages, and a dashboard. |
| `sources/` | Raw ingested material (papers, articles, transcripts), stored as markdown. |
| `archive/` | Retired content, kept for reference. |
| `assets/` | The three shared files: `base.css`, `prism-vellum.css`, `memexis.js`. |
| `templates/` | One HTML template per page type. |
| `index.html` | Wiki landing page. |
| `CLAUDE.md` | Agent instructions and conventions. |
| `STYLE.md` | Prose style guide. |
| `log.md` | Agent working log. Not a published page. |

## Getting started

1. Fork this repository.
2. Open `index.html` in VS Code with Live Preview to browse the wiki.
3. Tell the agent what you want to learn or build. It will create the pages.

See `docs/setup-claude-mcp-github.md` for connecting the agent to GitHub via MCP so it can open pull requests directly.

## Page types

Nine HTML page types, each with a template in `templates/`:

| Type | Purpose |
|------|---------|
| `course` | Course landing page |
| `module` | Module landing page |
| `study-note` | A unit of curriculum learning |
| `exercise` | A module's practice problem set |
| `note` | A standalone referenceable note |
| `resource` | A canonical reference article |
| `project` | A portfolio project landing page |
| `subproject` | One build step of a project |
| `project-dashboard` | A project's progress tracker |
