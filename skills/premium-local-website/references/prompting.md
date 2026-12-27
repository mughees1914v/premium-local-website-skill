# Image and Video Prompts

Weak prompts give weak sites. Write every prompt fully, from `concept.md`. Never send a template with brackets left in it.

## Plan the story frames first

Two clips need three keyframes:

```
K1  the problem or "before" moment     clip A: K1 -> K2
K2  the turning point                  clip B: K2 -> K3
K3  the result
```

K2 ends clip A and starts clip B, so the join is invisible. Use one place and one camera setup across K1 to K3. If the story needs a change of place, make four frames and join the clips with a short fade.

## Image prompt: all of these, in full sentences

1. **Shot:** photo or render style, aspect 16:9, lens in mm, camera height, distance and angle.
2. **Place:** city climate, building type, room or yard, era, wear.
3. **Subject:** the exact object, its material, age, condition and position in the frame (for example "centre third, lower half").
4. **Foreground, middle, background:** what is in each.
5. **Light:** source, direction, time of day, hardness, colour temperature.
6. **Palette:** 3 or 4 named colours from the design tokens.
7. **State:** the physical evidence of this moment (drips, dust, steam, crumbs).
8. **People:** none, or one with clothing, pose, what the hands do, face turned away.
9. **Safe areas:** where page text will sit (kept plain) and what must survive a portrait crop.
10. **Exclusions:** no text, no logos, no watermark, no extra people, no warped hands.

For K2 and K3, edit from the previous frame: "Keep the camera, framing, architecture and every object exactly where it is. Change only: ..." then list the changes one by one. If the model redraws the room, retry with the reference attached and a shorter change list.

## Video prompt: one per clip

```
Start frame: [attached]. End frame: [attached].
Length: 6 seconds (or the closest option of 5 seconds or more). 16:9.
Camera: [one slow continuous move, with direction and distance, e.g. slow push-in from wide to medium]
Second by second:
0-2s: [what moves, how fast, physical detail]
2-4s: [...]
4-6s: [...] ending exactly on the end frame.
Physics: [how water, smoke, cloth, metal or food behaves]
Keep: objects, layout, light direction and the person's appearance unchanged unless listed.
Avoid: cuts, fades, speed changes, new objects, text, morphing, flicker.
Silent. Photorealistic.
```

Something must visibly change in every second. A locked camera with tiny motion looks frozen or jerky when scroll drives it.

## Check before sending

Each prompt names this niche's real objects and process. If it would also work for another niche, rewrite it.
