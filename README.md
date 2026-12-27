# Premium Local Website Skill

Teaches an AI coding agent to build websites for local businesses in any niche (plumbers, pool service, restaurants, auto detailing, dentists, barbers and more). Each site gets its own concept, page skeleton, layout and motion. There is no template.

## Use it

Open a new session, call the skill and write what you want:

> I want to build a [niche] website

The agent asks in popups (every question also takes a typed answer): business, concept, images, image approval, video. Paid generation always waits for your approval with the credit cost. With video, the hero is a scroll-controlled story made from two 5 to 6 second clips; images only gives a still site. At the end you get a `http://localhost:8000` preview link.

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
- Images: the agent's built-in image tool (for example in Antigravity). If it has none or runs out of quota, the skill gives you prompts to use in Meta AI, or you can use Higgsfield MCP (paid). No API key setup.
- Video: a Google account for Flow, or a Higgsfield MCP (paid)

## License

MIT
