# Motion and Performance

## Motion must explain
For each animation write the real process it shows, trigger, duration, easing and reduced-motion state. No process means delete it. New site, new motion ideas: do not reuse the signature movement of an earlier site.

```css
--t-press: 100ms; --t-ui: 220ms; --t-state: 600ms;
--ease-mechanical: cubic-bezier(.2,.8,.2,1);
--ease-fluid: cubic-bezier(.4,0,.2,1);
--ease-switch: cubic-bezier(.7,0,.3,1);
```
Fluids ease, switches snap, heavy doors start slowly. Scroll-linked motion follows the scroll exactly and reverses.

## Scroll
- `position: sticky` for pinned scenes; never override native scrolling.
- At most 3 screen heights pinned on phones.
- One `requestAnimationFrame` loop, running only while the scene is visible.
- Animate `transform`, `opacity`, small `clip-path` or canvas, never layout.

## Scroll-driven video
Never scrub `video.currentTime` from scroll; it stutters on phones. Draw extracted frames on a `<canvas>` with `assets/scroll-hero.js` (copy it into the site; its header shows the markup). Pass phone or desktop `src` and `count` using `matchMedia`. Set `count` to the number of files actually produced.

```bash
mkdir -p frames/m frames/d
ffmpeg -i media/hero.mp4 -vf "fps=12,crop=ih*9/16:ih,scale=608:-2" -c:v libwebp -quality 55 -f image2 frames/m/%03d.webp
ffmpeg -i media/hero.mp4 -vf "fps=15,scale='min(1280,iw)':-2" -c:v libwebp -quality 62 -f image2 frames/d/%03d.webp
```
- A centred phone crop often loses the subject. Look at the frames and set the crop x position per clip.
- Frame count sets smoothness: about 130 to 180 frames for two clips. Use about 3 pinned screen heights on phones, 4 on desktop.
- First frame is a normal `<img>`; load every 4th frame next, then fill in.
- The script eases toward the scroll position and blends neighbouring frames. Keep scroll work inside it: no per-frame framework re-renders, blend modes, blur or backdrop filters over the canvas.
- Device pixel ratio capped at 2 and never above frame size.
- With Save-Data, show key stills.
- Test on a throttled phone profile, slow and fast, both directions. Then ask the user to try it on a real phone; a desktop test does not prove phone smoothness.

## Budgets
| Item | Phone | Desktop |
|---|---|---|
| Frame sequence | 5 MB | 10 MB |
| Single image | 150 KB | 300 KB |
| JavaScript gzipped | 100 KB | 150 KB |
| Before first useful paint | 500 KB | 800 KB |

LCP under 2.5s, CLS under 0.1. Set media width and height. Self-host fonts.

## Reduced motion
Show the key states as captioned stills; tools change instantly.

## Responsive
- Design phone, tablet and desktop separately. Test 360, 390, 768, 1280, 1440px and a short landscape phone.
- Phones get their own crop or frames; horizontal mechanisms may turn vertical.
- Drag needs a tap alternative and must not trap scrolling.
- Use `svh`/`dvh`, respect safe areas, no hover-only information.
