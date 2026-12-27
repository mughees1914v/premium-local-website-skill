/* Scroll-controlled frame hero. Scroll down = forward, stop = freeze, up = reverse.
   Markup:  <section id="story"><div class="pin"><img class="poster" src="frames/d/001.webp" alt="..."><canvas></canvas></div></section>
   CSS:     .pin{position:sticky;top:0;height:100svh;overflow:hidden}
            .pin img,.pin canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
   Do not put overflow:hidden on any ancestor of .pin, or sticky stops working.
   Use matching posters and frames for phone and desktop. */
function scrollHero({ section, count, src, screens = 3, onProgress }) {
  const saveData = navigator.connection && navigator.connection.saveData;
  if (saveData || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const pin = section.querySelector('.pin'), canvas = pin.querySelector('canvas');
  const ctx = canvas.getContext('2d'), frames = [];
  let wanted = 0, drawn = -1, visible = false, raf = 0;
  section.style.height = `${(screens + 1) * 100}svh`;

  const order = [...Array(count).keys()].sort((a, b) => (a % 4 > 0) - (b % 4 > 0) || a - b);
  let next = 0;
  function load() {
    if (next >= order.length) return;
    const i = order[next++], img = new Image();
    img.onload = () => { frames[i] = img; drawn = -1; load(); };
    img.onerror = load;
    img.src = src(i + 1);
  }
  for (let n = 0; n < 4; n++) load();

  function nearest(i) {
    for (let d = 0; d < count; d++) {
      if (frames[i - d]) return i - d;
      if (frames[i + d]) return i + d;
    }
    return -1;
  }
  function draw() {
    const i = nearest(wanted);
    if (i < 0 || i === drawn) return;
    const img = frames[i], w = canvas.clientWidth, h = canvas.clientHeight;
    const cover = Math.max(w / img.width, h / img.height);
    const scale = Math.min(window.devicePixelRatio || 1, 2, 1 / cover);
    const cw = Math.round(w * scale), ch = Math.round(h * scale);
    if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
    const k = Math.max(cw / img.width, ch / img.height);
    ctx.drawImage(img, (cw - img.width * k) / 2, (ch - img.height * k) / 2, img.width * k, img.height * k);
    drawn = i;
  }
  function tick() {
    const box = section.getBoundingClientRect();
    const range = box.height - pin.offsetHeight;
    const p = range > 0 ? Math.min(1, Math.max(0, -box.top / range)) : 0;
    wanted = Math.round(p * (count - 1));
    draw();
    if (onProgress) onProgress(p);
    raf = visible ? requestAnimationFrame(tick) : 0;
  }
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !raf) raf = requestAnimationFrame(tick);
  }).observe(section);
  addEventListener('resize', () => { drawn = -1; });
}
