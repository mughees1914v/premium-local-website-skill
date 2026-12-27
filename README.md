# Premium Local Website Skill

Teaches an AI coding agent to build local-business websites where each site has its own concept, structure and interaction, and still gets the phone to ring.

There is no page template in this skill. The agent studies the trade, invents one signature concept, and derives layout, sections, buttons, colour, type, motion and media from it. Hard quality gates reject template output.

## What the agent does

- Runs a concept engine before writing code and records it in `concept.md`
- Invents the form of every section instead of filling cards
- Checks the page outline in greybox before styling
- Generates and matches images itself on Cloudflare's free daily allowance
- Writes the hero video brief; you render one clip in Google Flow (or connect a paid video MCP)
- Screenshots the result and runs swap, silhouette, button, motion, section and screenshot tests

## Install

Copy the folder `skills/premium-local-website` into the skills folder of your agent:

| Agent | Project folder | Personal folder |
|---|---|---|
| Antigravity | `.agents/skills/` | `~/.gemini/config/skills/` |
| Claude Code | `.claude/skills/` | `~/.claude/skills/` |
| Codex | `.agents/skills/` | `~/.agents/skills/` |
| Cursor | `.agents/skills/` or `.cursor/skills/` | `~/.cursor/skills/` |

Paths change between releases; check your agent's docs if the skill does not load. Start a new session after installing.

## Requirements

- Python 3 and ffmpeg
- A free Cloudflare account with a Workers AI API token, in `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN`
- A Google account for Flow, if you want the hero video

## Try it

> Build a website for a fictional plumbing company in Chandler, Arizona, with 24/7 emergency service.

## License

MIT
