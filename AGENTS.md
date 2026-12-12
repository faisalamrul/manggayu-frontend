## Agent skills

### Issue tracker

Issues and specs live as GitHub issues in `faisalamrul/manggayu-frontend` (via `gh` CLI). See `docs/agents/issue-tracker.md`.

Close a ticket with a short completion summary once its work is committed.

### Triage labels

Uses the default five canonical triage labels (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context repo (`GLOSSARY.md` and `docs/adr/` at repo root). See `docs/agents/domain.md`.

### Design docs

Design tokens, responsive rules, and layout conventions live in `docs/DESIGN-SPEC.md`.

### Code layout

- UI components: `src/components/ui/<name>/` with `index.ts` and `type.ts`.
- Pure logic and Vitest tests: `src/lib/`.
- Pages: `src/pages/`.
