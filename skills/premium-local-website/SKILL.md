---
name: premium-local-website
description: Guided, concept-driven website builder for local businesses in any niche (plumbers, pool service, restaurants, auto detailing, dentists, barbers, HVAC, roofers and more). Asks step by step about idea, details, images and video, then builds a site with its own unique structure that drives calls, bookings or orders. Use when the user wants a website, redesign or demo for a local business, or writes "start" after calling this skill.
---

# Premium Local Website

Two jobs, both mandatory:

1. The visitor can act at once (call, book, reserve, order or visit).
2. The site could only belong to this business and this niche.

**There is no default page structure.** Hero, then rows of equal cards, stacked one under another on a phone or put in a slider, is the failure this skill exists to prevent.

## How a session runs

The user calls the skill with a sentence such as "I want to build a website for plumbers", or just "start". Do not build anything yet. Ask the questions below in order.

### Question rules

- Use the popup or question tool if there is one. Otherwise ask in chat with numbered options.
- One question per message. Wait for the answer.
- 2-3 options, recommended first, marked "(Recommended)". The user may always type something else.
- Ask in the language and script the user writes in. Website content is English unless the user or the business needs another language.
- Do not ask again what the user already said.
- Ask nothing outside these questions unless you are blocked, or about to spend money or credits.

### Q0. Niche (only if missing)
"Which kind of business is the website for?" Skip if the first message names it.

### Q1. Idea
"Do you have an idea for the website, or should I suggest one?"
- Suggest one for me (Recommended)
- I have my own idea

Own idea: listen, then shape it with `references/concept-engine.md` without replacing it. Say plainly if part of it will be slow, confusing or unbuildable, and offer a fix.

Then show the concept in plain words (name, what the visitor sees and does, how the page is laid out) and ask:
- Use this (Recommended)
- Show me a different one
- I want changes

Do not go on until it is approved.

### Q2. Details
"Business name, city, phone, services and hours. Will you give them, or should I fill them in?"
- Fill them in with sample details (Recommended)
- I will give the details

Sample details are international by default: USA, UK or Canada (Australia also fine), matching currency, spelling and units. Use another country only if the user asks. Rules:
- Fictional business name. Fictional phone numbers only: 555-0100 to 555-0199 (US, Canada), 020 7946 0000-0999 or 07700 900000-900999 (UK), ACMA drama numbers (Australia).
- Sample reviews and prices are visibly labelled "Sample". No invented licence numbers or certifications.
- Real client: use only what the user supplies. Never invent anything about a real business; leave it out.

### Q3. Images
"How should the images be made?"
- I will create them myself, free (Recommended)
- Use Higgsfield (connect its MCP; needs a paid plan and uses your credits)

The user can also hand over their own images at any time.

### Q4. Images ready
Show the key frames.
- Start with these (Recommended)
- Regenerate
- I will give my own

### Q5. Video
Say what applies, briefly:
"For the video you have two ways. You render it free in Google Flow: I give you the start image, end image and prompt, you generate it and give me the file. I cannot operate Flow for you. Or I generate it through Higgsfield MCP, which is paid and uses your credits."
- I will render it in Flow (Recommended)
- Use Higgsfield
- No video, use still images

If Higgsfield is already connected, do not ask to connect it again: name the option "Use the connected Higgsfield". State model and cost and get a yes before every paid generation.

### Q6. Video received
Show the first, middle and last frame.
- Use it (Recommended)
- I will render it again
- Use still images instead

If the concept needs no video, skip Q5 and Q6 and say so in one line.

## Then build

| Step | Do | Read | Output |
|---|---|---|---|
| After Q1 | Invent and record the concept | `references/concept-engine.md` | `concept.md` |
| After Q2 | Invent sections and design language | `references/section-invention.md`, `references/design-system.md`, `references/anti-slop.md` | section map, tokens |
| Before images | Greybox the page, compare its skeleton with earlier sites | `references/quality-gates.md` | unstyled page |
| Q3-Q6 | Make media | `references/media-pipeline.md` | `media/` |
| Build | Code the site | `references/motion-and-performance.md`, `references/conversion.md` | site |
| Finish | Pass every gate | `references/quality-gates.md` | `qa-report.md` |

Read each file at its step.

## Invariants

- The main action is reachable from every scroll position, one tap on a phone.
- The first screen tells what this is, where, and what to do.
- Services or menu, area or address, hours and proof exist as real text.
- Content and the main action work if animation fails, with reduced motion, and on a mid-range phone.
- Nobody has to finish a story, game or tool before acting.

Plain HTML, CSS and JavaScript unless the project already uses a framework. If you cannot do or verify something, say so. Never claim it passed.
