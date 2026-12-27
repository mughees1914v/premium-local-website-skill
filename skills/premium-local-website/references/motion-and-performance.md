# Motion and Performance

## Motion must explain

For every animation write: **what real process it shows**, trigger, duration, easing, reduced-motion state. If the first field is empty, delete the animation.

Good: water level falling, a crack sealing, heat leaving a room, a route being drawn to the customer's area, a breaker resetting.

## Timing tokens

```css
--t-press: 100ms;
--t-ui: 220ms;
--t-state: 600ms;
--ease-mechanical: cubic-bezier(.2,.8,.2,1);
--ease-fluid: cubic-bezier(.4,0,.2,1);
--ease-switch: cubic-bezier(.7,0,.3,1);
```

Pick easing by material: fluids ease, switches snap, heavy doors start slowly. Scroll-linked motion follows scroll position with no added easing delay, and reverses when the visitor scrolls back.

## Scroll behaviour

- Use `position: sticky` for pinned scenes. Never override native scrolling.
- Total pinned distance on phones: at most 3 screen heights.
- A skip link and the call control stay available during pinned scenes.
- Read scroll in one `requestAnimationFrame` loop, only while the scene is visible (`IntersectionObserver`).
- Animate `transform`, `opacity`, `clip-path` on small areas, or canvas. Do not animate layout properties.

## Scroll-driven video

Do not scrub `video.currentTime` from scroll: it stutters, especially on phones. Extract frames and draw them on a `<canvas>`.

```bash
mkdir -p frames/m frames/d
# 8 second clip: about 72 phone frames, 120 desktop frames
ffmpeg -i media/hero.mp4 -vf "fps=9,crop=ih*4/5:ih,scale='min(720,iw)':-2" -c:v libwebp -quality 62 -f image2 frames/m/%03d.webp
ffmpeg -i media/hero.mp4 -vf "fps=15,scale='min(1280,iw)':-2" -c:v libwebp -quality 68 -f image2 frames/d/%03d.webp
```

Check the crop: move the crop window if the subject is off centre.

- Show the first frame as a normal `<img>` immediately; load the rest after it, coarse first (every 4th), then fill in.
- Draw the nearest loaded frame. Redraw only when the frame index changes.
- Canvas backing size: device pixel ratio capped at 2, never above the frame size.
- Do not hold every frame as a decoded `ImageBitmap`; that can exhaust phone memory.
- No canvas sequence if Save-Data is on; show key stills.

If the clip simply plays by itself, use `<video muted playsinline autoplay loop preload="metadata" poster="...">`.

## Budgets

| Item | Phone | Desktop |
|---|---|---|
| Hero frame sequence | 3 MB | 6 MB |
| Single image | 150 KB | 300 KB |
| JavaScript (gzipped) | 100 KB | 150 KB |
| Content before first useful paint | 500 KB | 800 KB |

Targets: LCP under 2.5s, CLS under 0.1, no long tasks during scroll. Set width and height on all media. Self-host and subset fonts. Add a library only if it replaces much more code than it weighs.

## Reduced motion

Not "animation off and a blank space". Show the key states as still images with captions, side by side or stacked, and make tools change instantly.

## Responsive art direction

Design phone, tablet and desktop separately; do not just shrink.

- Test at 360, 390, 768, 1280, 1440px wide, plus a short landscape phone.
- Give phones their own crop or their own frames; keep the subject clear of headline and call control.
- Turn horizontal mechanisms into vertical ones where needed.
- Drag interactions need a tap or button alternative and must not trap vertical scrolling.
- Use `svh`/`dvh` rather than `vh` for full-screen scenes. Respect safe-area insets.
- No hover-only information.
