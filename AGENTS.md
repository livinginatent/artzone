<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes. APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Content lives in Sanity

All visible site content (page copy, facts, contact details, images) must come from Sanity, never hardcoded in components or `messages/*.json` (those hold UI labels only). Follow the `sanity-content` skill in `.claude/skills/sanity-content/SKILL.md`.
