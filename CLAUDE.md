# Mocca Test 4 — project rules (Hepherus coding)

This project is built by Hepherus jobs, run from the workspace with `/hepherus`. The workspace `CLAUDE.md` one
folder up holds the shared rules; this file holds what is specific to this project.

- **Hepherus project:** Mocca Test 4
- **GitHub repository:** `chckprjct/mocca-test-4` (private)
- **Default branch:** `main` — never commit or push to it; every job works on its own `hepherus/job-*` branch and
  ends as a pull request the owner merges.
- **Project log:** `PROJECT_LOG.md` in this folder (kept on this computer only; it is in `.gitignore`). Read it
  before every round and append one entry per round.
- **Settings:** setting names only in `.env.example`; values live in `.env.local`, which is never read, printed
  or committed.
- **Checks:** `.github/workflows/hepherus-checks.yml` runs the Hepherus check on every push and pull request;
  `.github/workflows/hepherus-pages.yml` publishes the website preview to GitHub Pages after a merge to `main`.
  Do not edit either file — Hepherus verifies them by checksum.

## Stack
Not chosen yet — the first Hepherus job records it here.
