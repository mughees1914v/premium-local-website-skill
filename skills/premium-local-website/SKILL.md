---
name: premium-local-website
description: Guided builder for premium scroll-storytelling websites for local businesses in any niche. Asks a few fixed questions, creates images and video, then builds a uniquely structured site with a scroll-controlled video hero and opens a local preview. Use when the user wants a website, redesign or demo for a local business, or writes "start" after calling this skill.
---

# Premium Local Website

A premium storytelling website. The hero video follows the scroll, and the structure, layout, buttons, colours and motion belong to this one business. The visitor can always act at once (call, book, reserve, order or visit).

**There is no default page structure.** Hero, then rows of equal cards stacked or put in a slider, is the failure this skill exists to prevent.

## Questions

Ask only these, in this order, with this wording. One per message, using the popup tool if there is one, otherwise numbered options. Recommended option first. If the user writes another language, you may translate. Do not add niche examples to any question. Do not ask for business details.

**1. Niche.** Only if the user's message does not name it.
> What kind of business is this website for?

**2. Concept**
> Do you have a concept idea for the website?
1. No, you decide everything (Recommended)
2. Yes, I have my own idea

Option 1: decide the concept, business name, location, phone, services and all other details yourself. **Do not report, explain or confirm any of it.** Go to question 3.

Option 2: ask "Tell me your idea." Shape it with `references/concept-engine.md` without replacing it, say plainly if part of it will not work, then ask:
> Here is your idea as a website concept. Should I use it?
1. Yes, use it (Recommended)
2. I want changes

Details the user mentions are used as given. Fill the rest yourself.

**3. Images**
> How should I create the images?
1. Create them yourself for free (Recommended)
2. Use Higgsfield MCP (paid)

**4. Image approval.** Always show the images first, even when the user let you decide.
> Here are your images. Do you approve them?
1. Yes, continue (Recommended)
2. Regenerate them
3. I will give my own images

**5. Video**
> How should the video be made?
1. I will make it myself in Google Flow (Recommended)
2. Use Higgsfield MCP (paid)
3. No video, use images only (the website will not be a storytelling website)

Flow: send the start image, end image, filled prompt and short steps with:
> Here are your start image, end image and video prompt. Create the video in Google Flow and send me the file. I will start coding after I receive it.

Then stop and wait.

**Before every paid generation**
> This will use [number] Higgsfield credits. Should I continue?
1. Yes, continue
2. No, use the free method

If the user says "decide everything" or "just build it" at any point, skip the concept questions and use free image creation. Image approval, the video hand-off and paid confirmations still happen.

The only other interruption allowed is a setup you cannot work without (a missing tool or token, an MCP not connected, a broken video file).

## Order of work

**No website code, not even a greybox, until the images are approved and the video file has arrived** (or the user chose images only).

| Step | Do | Read |
|---|---|---|
| After Q2 | Record concept and facts in `concept.md` | `references/concept-engine.md` |
| Before images | Plan skeleton, sections and design tokens on paper; compare with earlier sites | `references/section-invention.md`, `references/design-system.md`, `references/anti-slop.md`, `references/quality-gates.md` |
| Q3 to Q5 | Images, approval, video | `references/media-pipeline.md` |
| Build | Code the site, no more questions | `references/motion-and-performance.md`, `references/conversion.md` |
| Check | Run local server, preview, pass every gate, fix | `references/quality-gates.md` |
| Hand over | Show the preview | below |

## Scroll storytelling (when there is a video)

- Scroll down moves the story forward, stopping freezes it, scroll up reverses it.
- Use `assets/scroll-hero.js` with extracted frames. Never autoplay the hero and never scrub `video.currentTime`.
- The hero is the only fixed part between sites. Its composition, text placement, crop and the whole page below change every time.

With images only: build a still-image site with its own unique skeleton. Do not call it a storytelling site.

## Preview and hand over

1. Serve the site folder with `python3 -m http.server 8000 --bind 127.0.0.1` (use `python` on Windows) and keep it running.
2. Open it in your built-in browser if you have one and show it. Otherwise give the link `http://localhost:8000`.
3. Put `preview.bat` (Windows) and `preview.sh` in the site folder so the user can reopen it with one double-click or command. Both change to their own folder, open the link and start the server.
4. Tell the user in a few lines the link, how to reopen it, the concept, what is sample content, what the owner must supply and what you could not verify.

## Rules that always hold

- The main action is one tap away from every scroll position on a phone.
- The first screen says what this is, where, and what to do.
- Sample details are international (USA, UK or Canada unless told otherwise) with matching currency and spelling. Fictional phones only: 555-0100 to 555-0199, or 020 7946 0000-0999 and 07700 900000-900999 in the UK. Sample reviews and prices are labelled "Sample". No invented licences. Never invent facts about a real business.
- Plain HTML, CSS and JavaScript unless the project already uses a framework.
- Never claim a check passed if you did not run it.
