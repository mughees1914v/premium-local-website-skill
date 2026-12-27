# Premium Local Website Skill

Teach your AI coding agent to build premium storytelling websites for local businesses — plumbers, HVAC, pool cleaning, electricians, roofers — that turn visitors into phone calls.

Most AI-generated local business sites look generic, load slowly, and bury the phone number. This skill fixes that. It gives your agent a proven structure, design rules, and a quality checklist drawn from real client work.

## What your agent learns

- **Story-first hero** — a scroll-driven story (problem → transformation → relief) instead of a static banner
- **Call-first layout** — sticky call button on mobile, phone number visible without scrolling
- **Trust signals** — reviews, ratings, years in business, service area, placed where they convert
- **Premium look without slop** — typography, spacing, and color rules that avoid the generic AI template feel
- **Speed rules** — image and video budgets so the site stays smooth on a mid-range phone
- **Mobile-first checks** — tap targets, text sizes, and layout tests before calling it done

## Media: the agent does almost everything

- **Images: the agent generates them itself**, in the background, free — via Cloudflare Workers AI (10,000 free neurons/day, roughly 170 images, no credit card). No browser tabs, no placeholders.
- **Hero video: you render ONE clip.** The agent writes the exact prompt and gives you the first/last frames. Google Flow's free tier (50 credits/day) covers it. Drop in `hero.mp4` and the agent finishes the site.
- Have a paid video MCP like Higgsfield connected? The agent can render the clip itself too.

## Install

Copy the skill folder into your agent's skills directory:

```bash
cp -r skills/premium-local-website ~/.claude/skills/
```

Then ask your agent:

> Build a premium storytelling website for a plumbing company in Chandler, Arizona. 4.8 stars, 546 reviews, 24/7 emergency service.

## Structure

```
skills/premium-local-website/
├── SKILL.md          # the main instructions your agent follows
└── references/
    ├── hero-story.md       # scroll-story hero patterns
    ├── media-pipeline.md   # agent-made images, one user-made video
    ├── conversion.md       # call-first layout and trust placement
    └── quality-checklist.md # pre-launch checks
```

## Who this is for

Freelancers and agencies selling websites to local service businesses, and developers who want AI-built sites that do not look AI-built.

## License

MIT
