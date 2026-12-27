# Media Pipeline: Images by the Agent, One Video by the User

This skill splits media work honestly:

- **Images: the agent generates them itself**, in the background, no browser tabs.
- **Hero video: the user generates ONE clip** and drops it in. One clip is enough for the whole scroll story.

Do not ask the user to make images. Do not pretend you can make video for free in the background. Follow this split.

## Images: agent-generated, free, background

Use Cloudflare Workers AI (FLUX.1 schnell). Every Cloudflare account gets 10,000 free neurons per day, roughly 170 images at 1024×1024. No credit card.

Setup the user does once:

1. Create a free Cloudflare account.
2. Create an API token with Workers AI permission.
3. Give the agent the account ID and token (environment variables `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN`). Never hardcode them in the site code.

Then the agent calls the API directly:

```bash
curl -X POST "https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run/@cf/black-forest-labs/flux-1-schnell" \
  -H "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"prompt": "flooded kitchen, burst pipe spraying water, photorealistic, morning light", "steps": 4}' \
  --output hero-problem.jpg
```

Generate these images for every site:

1. **Problem frame** — the customer's emergency (also the video's first frame reference)
2. **Relief frame** — the fixed, calm result (also the video's last frame reference)
3. **Team/technician image** — a real-looking worker for the trust section
4. **Service images** — one per service card, same visual style

Rules:

- One consistent scene and camera angle for problem and relief frames. They are the same place before and after.
- Photorealistic, natural light, no text inside images, no logos.
- Keep the subject inside the center crop so mobile portrait framing works.
- Compress every image under 300 KB before shipping.

If Cloudflare is not set up, ask the user once to set it up (5 minutes, free). Do not fall back to generic stock-photo placeholders.

## Hero video: one clip, made by the user

The agent cannot generate video free in the background. Paid MCP services (for example Higgsfield) can, but this skill must work without them.

So the agent does everything except the render:

1. **Write the exact video prompt** for the user, using the problem and relief frames as first and last frame.
2. **Tell the user where to make it free:** Google Flow gives 50 free credits a day, about 5 clips, no card. One clip is all this site needs.
3. **Wait for the file.** The user drops `hero.mp4` into the project. Then the agent compresses it, wires it into the scroll story, and finishes the site.

Video prompt template the agent fills in:

```
Fixed camera, no camera movement. Start frame: [problem frame]. End frame: [relief frame].
[Transformation in one sentence, e.g. "The flood water drains away, the floor dries,
sunlight returns, and the kitchen is calm and clean again."]
Photorealistic, smooth slow motion, 8 seconds, 16:9.
```

Rules for the clip:

- Camera must not move. The scroll drives the story; a moving camera breaks it.
- One continuous transformation, no cuts.
- Muted playback, compressed hard. If the final file stutters on a mid-range phone, compress more or fall back to crossfading the problem and relief stills.

## If the user has a paid video MCP

If the user has Higgsfield or a similar MCP connected, the agent may generate the hero clip itself using the same prompt and frames. Ask before spending their credits, and state the cost first.
