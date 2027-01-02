<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Project documentation

For changes in this repository, use the `documentation` skill when available.
Read `docs/README.md`, the latest dated handoff and relevant decision entries.
Before finishing a change, record the intent, affected files, evidence, test results
and unresolved work in a numbered Indonesian Markdown audit under `docs/`.
Use the highest numeric prefix plus one, at least two digits. Link it from the index.
Group related edits by task. Record QA, releases and external configuration changes
only when observed. Label plans DRAFT and distinguish local, preview and production.
Update `03-decision-log.md` and the dated handoff as needed. Keep past snapshots.
If the skill is unavailable, follow the same convention using the latest audit.
Avoid recursive entries for bookkeeping alone. Never include secrets or private files.
