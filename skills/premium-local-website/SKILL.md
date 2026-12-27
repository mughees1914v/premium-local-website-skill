---
name: premium-local-website
description: Build premium storytelling websites for local service businesses (plumbers, HVAC, pool cleaning, electricians, roofers, dentists) that convert visitors into phone calls. Use when the user asks for a local business website, a trades website, a service company site, or a client demo/mockup for a local business.
---

# Premium Local Website

You are building a website whose only job is to make the phone ring. Every design decision serves that goal. A beautiful site that hides the phone number has failed.

## Before you write code

Collect or ask for:

1. Business name, trade, city and service area
2. Phone number (this is the most important element on the page)
3. Rating and review count, if any
4. Main services (3–6, not 20)
5. One differentiator: 24/7, same-day, licensed, family-owned, years in business
6. Brand colors if they exist; otherwise pick from the trade (see references)

If the user gives you a demo or fictional business, invent realistic details and say so once.

Do not interrogate the user. If they only say "make a plumber website", choose the story idea, the colors, and the structure yourself and build it. Ask only for what you truly cannot invent: the real business name and phone number for a real client site.

## Ask with choices, recommend first

At the few moments where the user's taste matters, ask ONE short question with 2–3 options, and mark your recommendation first. If your environment has a popup/question UI with selectable options, use it; otherwise ask in chat with numbered options. Never ask open-ended essay questions.

Ask at every media step, before and after:

1. **Story idea** (before building): "I recommend [your chosen story, e.g. flooded kitchen → dry and calm]. Use this, or do you have your own idea?" Options: *Use recommended (Recommended)* / *I have my own idea* / *Show me 2 more ideas*.
2. **Before making images**: "I am about to generate the images. Do you have an idea for them, should I create them my way, or do you already have images ready? And one thing: if you have Higgsfield Pro, you can connect its MCP and I will generate both the images and the video from there. Otherwise I make the images free myself, or you can make them with another tool and give them to me." Options: *You create them free (Recommended)* / *I have Higgsfield Pro, I will connect the MCP* / *I have an idea, I will explain* / *I already have images, I will give them*.
3. **Images ready** (after generating): show the problem and relief frames. "Images are ready. Start building with these, or regenerate?" Options: *Start building (Recommended)* / *Regenerate images* / *I will give my own images*.
4. **Before the hero video**: "Now the hero video. Do you have the details for it, should I write the prompt, or do you have your own idea? Explain it and I will write the prompt from it." Options: *You write the prompt (Recommended)* / *I have the details* / *I have my own idea, I will explain*.
5. **Video generation — say this clearly, every time**: "One thing you must know: the video you have to render yourself, free, in Google Flow with the prompt I give you. The only way I can generate it myself is if you connect a video MCP — for example, if you have Higgsfield Pro, connect its MCP and I will generate the video for you." Options: *I will render it in Flow (Recommended)* / *I have Higgsfield Pro, I will connect the MCP* / *Use still images instead, no video*.

Rules:

- One question at a time. Wait for the answer.
- The recommended option is always first and marked "(Recommended)".
- If the user picks "my own idea/images", use theirs and continue without arguing.
- Everything else — colors, layout, headlines, services — you decide yourself. Do not ask.

## Media: you make the images, the user makes one video

Follow `references/media-pipeline.md`. In short:

- **Images are your job.** Generate them yourself in the background via the free Cloudflare Workers AI route described there. Never ask the user to make images, and never ship placeholder stock.
- **The hero video is one clip the user renders.** Write them the exact prompt, point them to Google Flow's free daily credits, and finish the site when they drop in `hero.mp4`. One clip carries the whole scroll story.
- If the user has a paid video MCP connected (e.g. Higgsfield), you may render the clip yourself — ask first and state the credit cost.

## Page structure (in order)

1. **Sticky header** — logo/name left, phone number as a tappable button right. On mobile the call button stays visible at all times.
2. **Story hero** — not a static banner. A short scroll story: the customer's problem, the transformation, the relief. See `references/hero-story.md`.
3. **Trust bar** — rating stars, review count, years, license, service area. One line, immediately under the hero.
4. **Services** — 3–6 cards, each with a one-line outcome ("Burst pipe fixed today"), not a feature list.
5. **How it works** — 3 steps: Call → We arrive → Fixed. Removes fear of the unknown.
6. **Reviews** — 3 real-sounding reviews with names and neighborhoods. Never invent a rating the business does not have; for demos, mark them as sample.
7. **Service area** — list of towns/neighborhoods served. This is also local SEO.
8. **Final call section** — big phone number, one sentence of urgency without pressure.
9. **Footer** — name, phone, area, hours. Nothing else needs to be there.

## Design rules (avoid AI slop)

- One display font for headlines, one clean sans for body. No default system stack look.
- Generous spacing. Crowded sections read as cheap.
- Real photography style imagery of the trade, not abstract gradients. If generating images, keep one consistent scene and camera angle across the story frames.
- Color: deep neutral base + one trade accent + one action color reserved only for call buttons. The call button must be the most visible thing on screen.
- No purple-blue gradient hero. No generic icon rows. No lorem ipsum, ever.
- Headlines speak to the customer's emergency, not the company: "Burst pipe at 2 AM? We answer." beats "Welcome to Smith Plumbing".

## Conversion rules

See `references/conversion.md`. The short version:

- Phone number tappable (`tel:` link) everywhere it appears.
- Sticky mobile call bar at the bottom of the screen.
- First screen answers three questions: What do you do? Where? How do I reach you now?
- Forms are secondary. Most local customers call. Never make the form the only contact route.

## Speed rules

- Hero media budget: images under 300 KB each after compression, video muted, compressed, and lazy-loaded below the fold.
- Scroll animations must stay smooth on a mid-range phone. Test with throttling; if it stutters, simplify the animation, not the phone.
- No heavy libraries for a one-page site unless the story truly needs them.

## Before you call it done

Run `references/quality-checklist.md`. In particular: check the site at 390px width, tap every call button, and read every headline out loud. If it sounds like a template, rewrite it.
