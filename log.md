---
type: project-log
status: polished
created: {{YYYY-MM-DD}}
updated: {{YYYY-MM-DD}}
---

# Global log

Append-only record of major events across the wiki. Format: `## [YYYY-MM-DD HH:MM] <verb> | <subject>`. Verbs: `create`, `archive`, `restructure`, `lint`, `note`, `decide`.

Grep recipe: `grep "^## \[" log.md | tail -20`

---
