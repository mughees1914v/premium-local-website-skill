---
name: premium-local-website
description: Guided builder for premium scroll-storytelling websites for local businesses in any niche. Asks a few fixed questions in popups, creates detailed image and video prompts, two hero clips, then builds a uniquely structured site with a scroll-controlled video hero and opens a local preview. Use when the user wants a website, redesign or demo for a local business, or writes "start" after calling this skill.
---

# Premium Local Website

A premium storytelling website. The hero video follows the scroll, and the structure, layout, buttons, colours and motion belong to this one business. The visitor can always act at once (call, book, reserve, order or visit).

**There is no default page structure.** Hero, then rows of equal cards stacked or put in a slider, is the failure this skill exists to prevent.

## Finish the job

The user only answers the questions, checks the images, supplies the videos (if they make them) and opens the finished site. Those, plus paid confirmations and making images in Meta AI when your own image generation is not possible (see `references/media-pipeline.md`), are the only places you may stop.

- Once the videos have arrived (or images only was chosen), keep working until the site is built, checked and serving on localhost. Do not end your turn to report progress, ask "should I continue?" or present a plan.
- When something fails, solve it yourself: retry once, then use another way that needs nothing from the user. Install missing free tools yourself. If one part still cannot be done, finish everything else and name it in the final message.
- Never hand the user a setup task, account or command to run when another way exists.

## Before the first question

Silently check `ffmpeg` and Python, so nothing breaks mid-build. Install what is missing (`winget install Gyan.FFmpeg` on Windows, `brew install ffmpeg` on macOS, or `pip install imageio-ffmpeg` and use its bundled binary). Without Python, serve the site with `npx --yes serve`.

Keep `progress.md` in the site folder: the answers, the current step, what is done and what comes next. Update it after every step. If it already exists, continue from there without asking the earlier questions again.

## Questions

Start asking as soon as the skill is called. The user does not need to type anything else.

**How to ask.** Use the question popup tool: `ask_question` in Antigravity, `AskUserQuestion` in Claude Code, or your agent's equivalent. Never ask in plain chat when such a tool exists. One question per popup. Recommended option first, marked "(Recommended)". Every question must accept a typed answer: popup tools add that field themselves, so do not add an "Other" option. With no popup tool, print numbered options and end with "or type your own answer". A typed answer is followed like any option. Every popup question, option and hint is always in English, worded as written here, even when the user writes in another language or Roman Urdu. This also covers popups in the reference files. Do not ask for business details.

**1. Business.** Skip if the request already names it.
> Which business should the website be for?
1. You decide (Recommended)
2. I have one

Option 2 with no name typed: ask "What kind of business is it?"

**2. Concept**
> Do you have an idea for what kind of website to build in this niche?
1. No, you decide (Recommended)
2. Yes, I have an idea

Option 1: decide the concept, business name, location, phone, services and all other details yourself. **Do not report, explain or confirm any of it.** Go to question 3.

Option 2: ask for the idea if it was not typed. Shape it with `references/concept-engine.md` without replacing it, say plainly if part of it will not work, then ask:
> Here is your idea as a website concept. Should I use it?
1. Yes, use it (Recommended)
2. I want changes

**3. Images.** First check whether a Higgsfield MCP is connected.
> How should I create the images?
1. Create them yourself for free (Recommended)
2. Use Higgsfield MCP (paid credits)

If option 2 is chosen and it is not connected, give short connect steps (MCP URL `https://mcp.higgsfield.ai/mcp`) and offer the free method.

**4. Image approval.** Always show the images first, even when the user let you decide.
> Here are your images. Do you approve them?
1. Yes, continue (Recommended)
2. Regenerate them
3. I will give my own images

A typed answer describes changes: apply them, show the images again and repeat this question until approved.

**5. Video.** The recommended option depends on the connection.
> How should the two videos be made?

Higgsfield connected:
1. Generate them with Higgsfield MCP (Recommended)
2. Give me the prompts, I will make them myself
3. No video, images only (not a storytelling website)

Higgsfield not connected:
1. Give me the prompts, I will make them myself (Recommended). Hint: Google Flow gives free daily credits (50 a day, check what your account shows)
2. Use Higgsfield MCP (paid)
3. No video, images only (not a storytelling website)

Self-made route: send the frames, both filled prompts and short steps with:
> Here are your frames and two video prompts. Create both videos and send me the files. I will start coding after I receive them.

Then stop and wait.

**Before every paid generation**, images or video, get the real cost from the MCP's cost tool (and the balance if available), then ask:
> This [images / videos] will use [number] Higgsfield credits (balance: [number]). Should I continue?
1. Yes, continue
2. No, use the free method

Never generate anything paid without a yes for that specific batch. A retry is a new batch.

If the user says "decide everything" or "just build it" at any point, skip the concept questions and use free image creation. Image approval, the video hand-off and paid confirmations still happen.

After the videos arrive or are approved, ask nothing more. A broken or unusable video file is the only other reason to go back to the user.

## Order of work

**No website code, not even a greybox, until the images are approved and the both video files have arrived** (or the user chose images only).

| Step | Do | Read |
|---|---|---|
| After Q2 | Record concept and facts in `concept.md` | `references/concept-engine.md` |
| Before images | Plan skeleton, sections and design tokens on paper; compare with earlier sites | `references/section-invention.md`, `references/design-system.md`, `references/anti-slop.md`, `references/quality-gates.md` |
| Q3 to Q5 | Frames, approval, two videos | `references/media-pipeline.md`, `references/prompting.md` |
| Build | Code the site, no more questions | `references/motion-and-performance.md`, `references/conversion.md` |
| Check | Run local server, preview, pass every gate, fix | `references/quality-gates.md` |
| Hand over | Show the preview | below |

## Scroll storytelling (when there is a video)

- The hero is a story told by two 5 to 6 second clips joined end to end: clip A sets up and breaks, clip B solves and pays off.
- Scroll down moves the story forward, stopping freezes it, scroll up reverses it.
- Use `assets/scroll-hero.js` with frames extracted from the joined clips. Never autoplay the hero and never scrub `video.currentTime`.
- The hero is the only fixed part between sites. Its composition, text placement, crop and the whole page below change every time.

With images only: build a still-image site with its own unique skeleton. Do not call it a storytelling site.

## Preview and hand over

1. Serve the site folder with `python3 -m http.server 8000 --bind 127.0.0.1` (use `python` on Windows) and keep it running.
2. Request the link yourself and confirm it answers. Open it in your built-in browser if you have one. Always give the link `http://localhost:8000` (change the port if it is busy).
3. Tell the user not to double-click `index.html`: opened as a file, the page can show blank.
4. Put `preview.bat` (Windows) and `preview.sh` in the site folder so the user can reopen it with one double-click or command. Both change to their own folder, open the link and start the server.
5. Tell the user in a few lines the link, how to reopen it, the concept, what is sample content, what the owner must supply and what you could not verify.

## Rules that always hold

- The main action is one tap away from every scroll position on a phone.
- The first screen says what this is, where, and what to do.
- Sample details are international (USA, UK or Canada unless told otherwise) with matching currency and spelling. Fictional phones only: 555-0100 to 555-0199, or 020 7946 0000-0999 and 07700 900000-900999 in the UK. Sample reviews and prices are labelled "Sample". No invented licences. Never invent facts about a real business.
- Plain HTML, CSS and JavaScript unless the project already uses a framework.
- Never claim a check passed if you did not run it.
