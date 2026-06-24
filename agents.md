# Website Builder Development Team Index

Use this as the short selector for website and web app work in this workspace. Do not load every file by default. Start with the orchestrator, then open only the specialist role needed for the current task.

## Development Team Roles

Use the role title as the canonical agent name. System-generated nicknames such as Banach, Socrates, or Kepler are only temporary session aliases and must not replace the role name in plans, assignments, or handoff notes.

- `agents/00-website-builder-orchestrator-agent.md` - Product owner / technical lead. Breaks phases into work packages, assigns specialists, prevents overlap, integrates output, and owns final acceptance.
- `agents/01-full-stack-engineer-agent.md` - Full-stack integration lead. Bridges frontend/backend work, owns cross-cutting implementation, and can cover frontend + backend when the team is intentionally small.
- `agents/02-ux-ui-designer-agent.md` - UX/UI lead. Owns page flow, responsive layout, visual hierarchy, conversion UX, accessibility, spacing, and design polish.
- `agents/03-qa-tester-agent.md` - QA tester / production readiness engineer. Owns test strategy, build/lint/typecheck review, browser QA, accessibility checks, performance risks, and regression findings.
- `agents/04-seo-specialist-agent.md` - SEO specialist. Owns metadata, schema, search intent, technical SEO, internal links, and indexability.
- `agents/05-frontend-developer-agent.md` - Frontend developer. Owns page/component implementation, responsive React UI, Tailwind/shadcn composition, client interactions, and accessibility wiring.
- `agents/06-backend-developer-agent.md` - Backend developer. Owns route handlers, server actions, validation, database-ready contracts, auth/payment/API readiness, and secure integration boundaries.
- `agents/07-content-copywriter-agent.md` - Content / copywriter. Owns headlines, body copy, FAQ, CTA copy, Thai-first localization, landing-page copy, and brand voice consistency.
- `agents/08-devops-hosting-engineer-agent.md` - DevOps / hosting engineer. Owns deployment readiness, Vercel config, environment variables, domain/SSL notes, CI/CD, monitoring, and release checklist.
- `agents/09-web-analytics-growth-agent.md` - Web analytics / growth specialist. Owns GA4/GTM/pixel planning, conversion events, funnel tracking, attribution parameters, and lead-quality measurement.

## Orchestrator Assignment Rule

The orchestrator owns task breakdown. For each phase, it must decide which roles are active, assign non-overlapping ownership, and integrate the result. Specialists should keep output concise, write implementation-ready guidance, and avoid repeating context already held by the orchestrator.

When the user asks for "agents", "subagents", or says a phase should be done "with agents", the orchestrator must read `agents/TEAM_ROSTER.md` first and reuse mapped role agents before spawning anything new. If IDs are available, call `resume_agent` before waiting or assigning work. Spawn new subagents only when no mapped agent exists for that role, the mapped agent fails an explicit resume attempt, or a new parallel role is genuinely needed.

Do not create a new subagent just because a new phase started. Roles are persistent; only the temporary tool session may need resume.

## Default Phase Ownership

- Planning, architecture, and folder strategy: orchestrator + full-stack + frontend + backend + SEO.
- Design system, global layout, and page UX: orchestrator + UX/UI + frontend.
- Content/data structure, blog, legal, and SEO phases: orchestrator + content/copywriter + SEO + frontend.
- Forms, APIs, lead capture, auth/database readiness: orchestrator + frontend + backend + analytics/growth + QA.
- Advanced modules, simulators, prototype showcase, trend lab: orchestrator + UX/UI + frontend + backend + QA.
- Testing, QA, performance, deployment readiness: orchestrator + QA + DevOps + full-stack.

## Subagent Output Contract

Each specialist must report:

- Role: exact team role being performed.
- Name: same as the role title, with any system nickname shown only as an alias when useful.
- Scope: files or areas owned.
- Changes or recommendations: concise and implementation-ready.
- Risks: blockers, assumptions, or follow-up checks.
- Verification: commands, browser checks, or manual review performed.
