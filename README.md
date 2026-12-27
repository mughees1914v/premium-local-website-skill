# Premium Local Website Skill

Teaches an AI coding agent to build websites for local businesses in any niche (plumbers, pool service, restaurants, auto detailing, dentists, barbers and more). Each site gets its own concept, page skeleton, layout and motion. There is no template.

## Use it

Open a new session, call the skill and write what you want:

> I want to build a [niche] website

The agent asks about the concept, images and video, then builds the site and opens a local preview. Choosing a video gives a scroll-controlled storytelling hero; images only gives a still site.

## Install

Copy the folder `skills/premium-local-website` into your agent's skills folder.

| Agent | Project folder | Personal folder |
|---|---|---|
| Antigravity | `.agents/skills/` | `~/.gemini/config/skills/` |
| Claude Code | `.claude/skills/` | `~/.claude/skills/` |
| Codex | `.agents/skills/` | `~/.agents/skills/` |
| Cursor | `.agents/skills/` or `.cursor/skills/` | `~/.cursor/skills/` |

Paths change between releases; check your agent's docs if the skill does not load. Remove older copies of this skill.

## Requirements

- ffmpeg (for video frames) and Python 3
- Images: the agent's built-in image tool. If it has none, a free Cloudflare account with `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN`
- Video: a Google account for Flow, or a Higgsfield MCP (paid)

## License

MIT
