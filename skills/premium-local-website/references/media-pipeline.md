# Media Pipeline

Media carries the mechanism. List every asset in `concept.md` with where it is used. Draw diagrams, maps and gauges in code; never ask an image model for readable text.

## Images

Follow the answer to question 3.

**Free (default), in this order:**
1. Your own built-in image generation tool, if you have one. Use the master frame as a reference for every other state.
2. Otherwise `scripts/cf_image.py` (Cloudflare Workers AI, free daily allowance; large frames cost more). The user sets up once: free account, Workers AI API token, `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` as environment variables. Never write them into files.

```bash
python3 <skill folder>/scripts/cf_image.py "Wide view of a laundry room, water heater leaking, tile floor, morning light, photorealistic, no text" -o media/start.jpg
python3 <skill folder>/scripts/cf_image.py "Same camera, room, objects and framing. Leak fixed, floor dry, warmer light." --ref media/start.jpg -o media/end.jpg
```

**Higgsfield:** use the connected MCP. State cost and get a yes before generating.

Always:
- Look at every image. Reject changed framing, moved objects, warped hands, impossible pipework, stray text. At most 3 retries, then simplify.
- Keep the subject inside the phone crop or make a portrait version (`--width 768 --height 1344`).
- Compress to budget. No stock placeholders. Real team photos come from the owner.

## Video

Follow the answer to question 5. For Flow give the user the start image, end image and this prompt, filled in:

```
Camera: [locked, no movement | one slow move that follows the subject]
Start frame: [attached]. End frame: [attached].
One continuous shot, no cuts. [The process in order, with physical detail.]
Objects, layout and light direction stay consistent. No new objects, no text.
Photorealistic. 8 seconds. 16:9.
```

- Then steps in plain words: open Google Flow, choose video from frames, add both images, paste the prompt, generate, download, put the file at `media/hero.mp4`.
- Flow's free daily credits, models and eligibility change; tell the user to check what Flow shows. If no end-frame option is offered, use the start frame and describe the end.
- One clip by default. If a second is truly needed, say why before credits are spent.
- The clip must read well frame by frame and backwards, because scroll controls it.
- Images only: no scroll story; use the stills inside a uniquely structured page.
