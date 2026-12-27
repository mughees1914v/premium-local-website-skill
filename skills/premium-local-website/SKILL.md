---
name: premium-local-website
description: Design and build concept-driven websites for local service businesses (plumbers, HVAC, pool cleaning, electricians, roofers, landscapers, dentists and similar) that turn visitors into phone calls. Each site gets its own concept, structure, interactions and media instead of a template. Use for any local business, trades or service company website, redesign, demo or client mockup.
---

# Premium Local Website

Two jobs, both mandatory:

1. The phone rings.
2. The site could only belong to this business and this trade.

A beautiful site that hides the phone fails. A usable site that looks like every AI-built local page also fails.

**There is no default page structure.** If you catch yourself writing hero, trust bar, service cards, steps, reviews, area, call banner, stop. That is the failure this skill exists to prevent.

## Workflow

Follow in order. Do not write site code before step 4.

| Step | Do | Read | Output |
|---|---|---|---|
| 1 | Gather facts | this file | facts block in `concept.md` |
| 2 | Invent the concept | `references/concept-engine.md` | `concept.md` |
| 3 | Invent sections and design language | `references/section-invention.md`, `references/design-system.md`, `references/anti-slop.md` | section map and tokens in `concept.md` |
| 4 | Greybox the page and check its outline | `references/quality-gates.md` (silhouette) | unstyled page |
| 5 | Make media | `references/media-pipeline.md` | `media/` |
| 6 | Build | `references/motion-and-performance.md`, `references/conversion.md` | site |
| 7 | Pass every gate | `references/quality-gates.md` | `qa-report.md` |

Read each reference at its step, not from memory.

## Facts

Needed: business name, trade, city, service area, phone, main services, rating and review count, differentiators, existing brand assets.

- Real client: ask only for what cannot be invented (name, phone). Ask once for the rest and omit what is not supplied. Never invent ratings, reviews, licences, insurance, years, prices, response times or certifications.
- Demo or fictional business: invent what is needed, say so once, use a 555-01XX phone number, and visibly label sample reviews and sample prices.
- Brand colours that exist are kept and worked into the concept.

## Ask with choices, recommended first

Use the popup or question tool if the environment has one. Otherwise ask in chat with numbered options. One question at a time, 2-3 options, recommended first and marked "(Recommended)". Wait for the answer.

| When | Question | Options |
|---|---|---|
| Before building | "My concept: [name] - [one sentence on what the visitor sees and does]. Use it?" | Use recommended (Recommended) / I have my own idea / Show me 2 more |
| Before images | "I will generate the images. How should we do it?" | Create them free your way (Recommended) / I will give my own images or idea / I have a paid Higgsfield plan such as Pro, I will connect its MCP |
| Images ready | Show the key frames. "Build with these?" | Start building (Recommended) / Regenerate / I will give my own |
| Before the video brief | "How should the hero video be briefed?" | You write the prompt (Recommended) / I will give the details / I have my own idea |
| Video render | "You render this video yourself, free, in Google Flow with my prompt. I can only generate it if you connect a video MCP such as Higgsfield (paid, uses your credits)." | I will render it in Flow (Recommended) / I will connect Higgsfield / Use stills, no video |
| Video received | Show first, middle and last frame. "Use this clip?" | Use it (Recommended) / I will re-render with your revised prompt / Use stills instead |

The video statement is said every time, in those terms. If the user picks their own idea or assets, use them without arguing. Decide everything else yourself. If the user said not to ask questions, take the recommended option and say which you took.

## Invariants

These are behaviours. Their form and position come from the concept.

- A way to call is reachable at every scroll position, one thumb tap on mobile, using a `tel:` link.
- The first screen tells what is done, where, and how to call.
- Services, service area, hours and proof are findable and readable as plain text by people and search engines.
- Everything works with JavaScript animation failed, reduced motion on, and on a mid-range phone.
- Someone in an emergency never has to finish a story, game or tool before calling.

## Tools

Works in Antigravity, Claude Code, Codex and Cursor. Plain HTML, CSS and JavaScript unless the project already uses a framework. If a tool named here is missing, say what you could not do; do not claim it passed.
