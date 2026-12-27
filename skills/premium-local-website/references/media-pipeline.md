# Media Pipeline

Media carries the mechanism. List every asset in `concept.md` with where it is used. Draw diagrams, maps and gauges in code; never ask an image model for readable text.

## Images

Follow the answer to question 3.

**Free (default): you make the images yourself.** No accounts, keys or setup.
- Use your built-in image generation tool (`generate_image` in Antigravity), or any other image tool already connected. Check your tool list before deciding you have none. Pass the previous keyframe as the reference.
- Image quota can be very small. Generate only the keyframes the hero needs (3, or 4 for a change of place). Draw service, team, gallery and interface parts in code and crop the keyframes for phones. Write each prompt fully the first time, and keep at most 2 retries in total.

**Fallback: no image tool, or generation fails or runs out of quota.** Do not stop or set anything up. Ask with a popup:
> I cannot generate the images here. How should we make them?
1. I will make them in Meta AI with your prompts (Recommended). Free and quick
2. Use Higgsfield MCP (paid credits)

For option 1:
- Send all remaining prompts in one message, written with `prompting.md`, numbered with the file name to save each as (`k1.jpg`, `k2.jpg`, `k3.jpg`), each in its own copy block. Keep images already made.
- Each prompt must work when pasted alone: full scene description, "16:9 wide image", no placeholders. For K2 and K3 add: "Attach the previous image and keep the same camera, room and objects. Change only: ...", and repeat the fixed scene description in case attaching is not possible.
- Tell them: open meta.ai, make the images in one chat in order, download them, send them back. Do not suggest Gemini, because it puts its logo on images.
- Check every returned image for matching scene, size, stray text and visible watermarks. Ask only for the ones that fail. Crop to 16:9 yourself; remove nothing that marks the image as AI-made, and plan text and crop around it.

**Higgsfield:** use the connected MCP. State cost and get a yes before generating.

Always:
- Look at every image. Reject changed framing, moved objects, warped hands, impossible pipework, stray text. At most 3 retries, then simplify.
- Keep the subject inside the phone crop or make a portrait version (9:16).
- Compress to budget. No stock placeholders. Real team photos come from the owner.

## Video

Follow the answer to question 5. Write both prompts with `prompting.md`. Make two clips of 5 to 6 seconds: A from K1 to K2, B from K2 to K3.

- **Higgsfield:** check the cost, get a yes, then generate.
- **User makes them:** send K1 to K3 as files and both prompts. Steps in plain words: open the video tool (for Google Flow, choose video from frames), add start and end image, paste the prompt, generate, download, send or save as `media/clip-a.mp4` and `media/clip-b.mp4`. Free credits, models and lengths change; tell the user to check what the tool shows. If no end-frame option is offered, use the start frame and describe the end.
- If only a longer length is available, trim with ffmpeg without cutting the action.
- Check each clip before using it: right order, no morphing, no warped hands, something moving throughout.
- Each clip must read well frame by frame and backwards, because scroll controls it.
- Join them into one file (same size and frame rate):

```bash
ffmpeg -i media/clip-a.mp4 -i media/clip-b.mp4 -filter_complex "[0:v]scale=1280:720,fps=24,setsar=1[a];[1:v]scale=1280:720,fps=24,setsar=1[b];[a][b]concat=n=2:v=1:a=0" -an media/hero.mp4
```
- If the two clips do not meet cleanly, use `xfade=transition=fade:duration=0.4` in place of `concat`, with `offset` equal to clip A's length minus 0.4.
- Images only: no scroll story; use the stills inside a uniquely structured page.
