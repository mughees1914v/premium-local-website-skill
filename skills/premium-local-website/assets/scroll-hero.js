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
  let wanted = 0, current = -1, drawn = '', last = 0, visible = false, raf = 0;
  section.style.height = `${(screens + 1) * 100}svh`;

  const order = [...Array(count).keys()].sort((a, b) => (a % 4 > 0) - (b % 4 > 0) || a - b);
  let next = 0;
  function load() {
    if (next >= order.length) return;
    const i = order[next++], img = new Image();
    const done = () => { frames[i] = img; drawn = ''; load(); };
    img.onload = () => img.decode ? img.decode().then(done, done) : done();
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
  function paint(img, cw, ch, alpha) {
    const k = Math.max(cw / img.width, ch / img.height);
    ctx.globalAlpha = alpha;
    ctx.drawImage(img, (cw - img.width * k) / 2, (ch - img.height * k) / 2, img.width * k, img.height * k);
  }
  function draw() {
    const base = Math.floor(current), i = nearest(base);
    if (i < 0) return;
    const mix = i === base && frames[base + 1] ? Math.round((current - base) * 20) / 20 : 0;
    const key = `${i}:${mix}`;
    if (key === drawn) return;
    const img = frames[i], w = canvas.clientWidth, h = canvas.clientHeight;
    const cover = Math.max(w / img.width, h / img.height);
    const scale = Math.min(window.devicePixelRatio || 1, 2, 1 / cover);
    const cw = Math.round(w * scale), ch = Math.round(h * scale);
    if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
    paint(img, cw, ch, 1);
    if (mix > 0) paint(frames[base + 1], cw, ch, mix);
    drawn = key;
  }
  function tick(now) {
    const box = section.getBoundingClientRect();
    const range = box.height - pin.offsetHeight;
    const p = range > 0 ? Math.min(1, Math.max(0, -box.top / range)) : 0;
    wanted = p * (count - 1);
    const dt = last ? Math.min(0.1, (now - last) / 1000) : 1 / 60;
    last = now;
    if (current < 0) current = wanted;
    current += (wanted - current) * (1 - Math.exp(-dt * 12));
    if (Math.abs(wanted - current) < 0.02) current = wanted;
    draw();
    if (onProgress) onProgress(current / Math.max(1, count - 1));
    raf = visible || current !== wanted ? requestAnimationFrame(tick) : 0;
    if (!raf) last = 0;
  }
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !raf) raf = requestAnimationFrame(tick);
  }).observe(section);
  addEventListener('resize', () => { drawn = ''; });
}
