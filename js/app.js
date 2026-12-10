{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const V = 'assets/v/', C = 'assets/car/', G = 'assets/gfx/', B = 'assets/bags/';

/* ---------- content ---------- */
const SERVICES = [
  ['Video editing', 'Reels, Shorts, YouTube long-form and ads — captions, motion graphics, B-roll, sound.', '<path d="M4 6h11v12H4z"/><path d="M15 10l5-3v10l-5-3"/>'],
  ['Carousels', 'LinkedIn and Instagram carousels that people save and share — one hit 177K+ impressions.', '<rect x="3" y="5" width="12" height="15" rx="2"/><path d="M18 7v11M21 9v7"/>'],
  ['Product graphics', 'E-commerce listing sets: hero shots, feature callouts, infographics.', '<path d="M6 7h12l-1 13H7z"/><path d="M9 7a3 3 0 0 1 6 0"/>'],
  ['Ad creatives', 'Meta and Google ad videos and statics built around one clear hook.', '<path d="M4 10v4l12 5V5L4 10z"/><path d="M19 9a4 4 0 0 1 0 6"/>'],
  ['Social media management', 'Content calendar, posting, captions and growth for coaches, founders and brands.', '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/>'],
  ['Meme marketing', 'Brand memes that ride the trend without losing the message.', '<circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>'],
];
const REELS = [
  ['hap_diwali', 'Hapsman', 'Diwali gifting campaign', -3], ['po_r1', 'Pro-Orator Academy', 'Talking-head + motion chips', 2],
  ['dm_bath', 'DM Living', '8-pc bath collection', -2], ['po_r2', 'Pro-Orator Academy', 'Kinetic word cards', 3],
  ['wakefit', 'Wakefit (spec)', 'Explainer — company assignment', -2], ['hap_cookies', 'Hapsman', 'Cookies product reel', 2],
  ['po_r3', 'Pro-Orator Academy', 'Before / after story', -3], ['po_r4', 'Pro-Orator Academy', 'Hook-first reel', 2],
  ['po_r5', 'Pro-Orator Academy', 'Infographic reel', -2], ['po_r6', 'Pro-Orator Academy', 'Illustrated explainer', 3],
  ['po_r7', 'Pro-Orator Academy', 'Motion graphics', -2], ['po_r8', 'Pro-Orator Academy', 'Polaroid story', 2],
  ['po_r9', 'Pro-Orator Academy', 'Captioned talking-head', -3],
];
const YT = [['yt1', 'Confidence isn’t communication', 'Pro-Orator Academy · YouTube'], ['yt2', 'How to speak up in meetings', 'Pro-Orator Academy · YouTube'], ['yt3', 'When your mind goes blank', 'Pro-Orator Academy · YouTube']];
const ADS = [['ad1', 'Meta ad'], ['ad2', 'Motion-text ad'], ['ad3', 'Google ad'], ['ad4', 'Meta ad']];
const CINE = [['pb_before', 'Before Posting', 'Personal brand · Insta reel'], ['pb_sheis', 'She Is', 'Personal brand · intro reel'], ['pb_kabhi', 'Kabhi Kabhi', 'Personal brand · aesthetic edit']];
const DECKS = [
  ['dosa', 'Sundar Pichai’s 7 Dosa Rules', 'Pro-Orator Academy'], ['dm', 'Kids comforter carousel', 'DM Living'],
  ['freelance', '5 freelancing habits', 'Personal brand'], ['chai', 'Ratan Tata’s 7 Cutting Chai Rules', 'Pro-Orator Academy'],
  ['creators', 'Why some creators make money', 'Personal brand'], ['samosa', 'Narayana Murthy’s 7 Samosa Rules', 'Pro-Orator Academy'],
  ['coffee', '7 coffee rules of executive presence', 'Pro-Orator Academy'], ['comm', '7 communication rules for leaders', 'Pro-Orator Academy'],
  ['floor', '6 lines to take the floor back', 'Pro-Orator Academy'], ['mic', 'The mic died — 7 lessons', 'Pro-Orator Academy'],
  ['noise', 'Your detail is their noise', 'Pro-Orator Academy'],
];
const BAGS = ['11_skuba_blue', '13_incredible-2-0', '16_22-yards_black-gold', '15_fusion_blue', '12_skuba_black', '17_22-yards_black-teal', '14_fusion_black'];
const FEAT = ['0_main-white', '1_usb-port', '2_wheels', '3_multi-compartments', '4_waterproof'];
const WALL = [['velour_hiring', 'Velour — hiring creative'], ['maverick_1', 'FS Focus — Maverick Grey'], ['okay_manage', 'Pro-Orator — illustrated post'], ['public_speaking', 'Public speaking poster'],
  ['maverick_3', 'FS Focus — feature callout'], ['collab', 'Illustrated quote post'], ['po_leadership', 'Pro-Orator — ad creative'], ['thoughts', 'Pro-Orator — illustrated post'],
  ['confidence', 'Text card'], ['maverick_2', 'FS Focus — feature callout'], ['mind_reader_photo', 'Photo quote post'], ['helpful', 'Text card'],
  ['mind_reader', 'Illustrated post'], ['maverick_4', 'FS Focus — feature callout']];
const MEMES = [['meme_cred', 'CRED', -3], ['meme_goibibo', 'Goibibo', 2], ['meme_fantasy', 'Fantasy Akhada', -2]];
const BRANDS = [['Pro-Orator Academy', 'proorator.png'], ['Kreelab', 'kreelab.png'], ['Hapsman', 'hapsman.png'], ['DM Living', 'dmliving.png'], ['Velour', 'velour.png'], ['FS Focus', 'fsfocus.png'], ['Meme Marketing Agency', '']];
const STEPS = [['Brief', 'A 20-minute call on your goals, audience and what’s working now.'], ['Plan', 'A content calendar and hooks you approve before anything is made.'], ['Create', 'Reels, carousels and graphics — with two rounds of changes.'], ['Grow', 'Posting, tracking and doubling down on what performs.']];
const MQ = ['Video editing', 'Carousels', 'Product graphics', 'Ad creatives', 'Social media', 'Meme marketing', 'YouTube long-form'];

/* ---------- render ---------- */
const mq = MQ.map(esc).join(' ✦ ') + ' ✦ ';
$('#mq1').textContent = (mq + mq).replace(/&amp;/g, '&');
$('#mq2').textContent = $('#mq1').textContent;
$('#svc').innerHTML = SERVICES.map(([t, d, ic]) => `<div class="card sv rv"><svg viewBox="0 0 24 24" aria-hidden="true">${ic}</svg><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('');
const vid = (id, ar) => `<video data-src="${V}${id}.mp4" poster="${V}${id}.jpg" muted loop playsinline preload="none" aria-label="Video preview"></video>`;
$('#reels').innerHTML = REELS.map(([id, b, s, r]) => `<div class="ph" style="--rt:${r}deg"><div class="fr">${vid(id)}</div><b>${esc(b)}</b><span>${esc(s)}</span></div>`).join('');
const tile = ([id, t, s]) => `<div class="card vt rv">${vid(id)}<div><b>${esc(t)}</b><span>${esc(s)}</span></div></div>`;
$('#yt').innerHTML = YT.map(tile).join('');
$('#cine').innerHTML = CINE.map(tile).join('');
$('#ads').innerHTML = ADS.map(([id, t], i) => `<div class="ph rv" style="width:auto;--rt:${i % 2 ? 2 : -2}deg"><div class="fr">${vid(id)}</div><b>Pro-Orator Academy</b><span>${esc(t)}</span></div>`).join('');
$('#decks').innerHTML = DECKS.map(([k, t, c]) => `<div class="deck rv" tabindex="0" role="button" aria-label="Flip through ${esc(t)}"><div class="stk">${[4, 3, 2, 1].map(n => `<img loading="lazy" src="${C}c_${k}_${n}.webp" alt="${n === 1 ? esc(t) : ''}">`).join('')}</div><b>${esc(t)}</b><span>${esc(c)}</span></div>`).join('');
$('#ring').innerHTML = BAGS.map((b, i) => `<img src="${B}cut_${b}.webp" alt="" style="transform:rotateY(${i * 360 / BAGS.length}deg) translateZ(clamp(240px,30vw,400px))">`).join('');
const allBags = BAGS.flatMap(b => FEAT.map(f => `${B}${b}_${f}.webp`));
const half = Math.ceil(allBags.length / 2);
const rowHtml = arr => (arr.concat(arr)).map(s => `<img loading="lazy" src="${s}" alt="">`).join('');
$('#row1').innerHTML = rowHtml(allBags.slice(0, half)); $('#row2').innerHTML = rowHtml(allBags.slice(half));
$('#wall').innerHTML = WALL.map(([k, c]) => `<figure class="rv"><img loading="lazy" src="${G}${k}.webp" alt="${esc(c)}"><figcaption>${esc(c)}</figcaption></figure>`).join('');
$('#memes').innerHTML = MEMES.map(([k, c, r]) => `<div class="meme rv" style="--rt:${r}deg"><img loading="lazy" src="${G}${k}.webp" alt="${esc(c)} meme"><b>${esc(c)}</b></div>`).join('');
$('#brands').innerHTML = BRANDS.map(([b, f]) => `<div class="brand rv" title="${esc(b)}">${f ? `<img src="assets/logos/${f}" alt="${esc(b)}" onerror="this.replaceWith(Object.assign(document.createElement('span'),{textContent:this.alt}))">` : `<span>${esc(b)}</span>`}</div>`).join('');
$('#steps').innerHTML = STEPS.map(([t, d], i) => `<div class="card step rv"><span class="s" style="font-size:28px">Step ${i + 1}</span><b>${esc(t)}</b><p>${esc(d)}</p></div>`).join('');

/* ---------- look (final: sticker) ---------- */
const root = document.documentElement;
let look = 'sticker'; root.dataset.look = look;
try { localStorage.removeItem('sr-look'); } catch (e) {}

/* ---------- loader ---------- */
const lnum = $('#lnum'); let p = 0;
const lt = setInterval(() => { p = Math.min(100, p + Math.ceil(Math.random() * 9)); lnum.textContent = p; if (p >= 100) { clearInterval(lt); setTimeout(() => $('#loader').classList.add('done'), 250); } }, 45);

/* ---------- reveal, counters, videos ---------- */
const count = el => {
  const n = +el.dataset.n, s = el.dataset.s || ''; const t0 = performance.now();
  const step = now => { const k = Math.min(1, (now - t0) / 1400); el.textContent = Math.round(n * (1 - (1 - k) ** 3)) + s; if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
};
const revealObs = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  $$('[data-n]', e.target).forEach(count); if (e.target.dataset.n) count(e.target);
  revealObs.unobserve(e.target);
}), { threshold: .15 });
$$('.rv').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 0.08 + 's'; revealObs.observe(el); });
const vidObs = new IntersectionObserver(es => es.forEach(e => {
  const v = e.target;
  if (e.isIntersecting) { if (!v.src && v.dataset.src) v.src = v.dataset.src; v.play().catch(() => {}); } else v.pause();
}), { rootMargin: '200px' });
$$('video[data-src]').forEach(v => vidObs.observe(v));
const sr = $('#showreel');
new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? sr.play().catch(() => {}) : sr.pause()), { threshold: .3 }).observe(sr);
$('#snd').addEventListener('click', () => { sr.muted = !sr.muted; $('#snd').textContent = sr.muted ? 'Sound on' : 'Sound off'; sr.play().catch(() => {}); });

/* ---------- decks ---------- */
$$('.deck').forEach(d => {
  let i = 0; const imgs = $$('img', d).reverse();
  const flip = () => { i = (i + 1) % imgs.length; imgs.forEach((im, j) => { const k = (j - i + imgs.length) % imgs.length; im.style.zIndex = 10 - k; im.style.transform = `translate(${k * 10}px,${k * -8}px) rotate(${k * 3}deg)`; im.style.opacity = k > 2 ? 0 : 1; }); };
  imgs.forEach((im, j) => { im.style.zIndex = 10 - j; im.style.transform = `translate(${j * 10}px,${j * -8}px) rotate(${j * 3}deg)`; im.style.opacity = j > 2 ? 0 : 1; });
  d.addEventListener('click', flip); d.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
  d._flip = flip;
});
setInterval(() => { const ds = $$('.deck'); ds[Math.floor(Math.random() * ds.length)]?._flip(); }, 1600);

/* ---------- scroll-driven bits ---------- */
const nav = $('#nav'), hs = $('#work'), track = $('#reels'), ring = $('#ring'), reelbox = $('#reelbox');
const onScroll = () => {
  const y = scrollY, vh = innerHeight;
  nav.classList.toggle('sc', y > 40);
  if (innerWidth > 760) {
    const r = hs.getBoundingClientRect(); const tot = hs.offsetHeight - vh;
    const k = Math.min(1, Math.max(0, -r.top / tot));
    track.style.transform = `translateX(${-k * Math.max(0, track.scrollWidth - innerWidth)}px)`;
  }
  const rr = ring.getBoundingClientRect();
  ring.style.transform = `rotateX(-6deg) rotateY(${(rr.top - vh / 2) * 0.25}deg)`;
  const rb = reelbox.getBoundingClientRect(); const kk = Math.min(1, Math.max(0, 1 - (rb.top - vh * 0.15) / (vh * 0.8)));
  reelbox.style.transform = `scale(${0.82 + 0.18 * kk}) rotateX(${(1 - kk) * 14}deg)`;
};
addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();

/* ---------- 3D hero ---------- */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
import('./three.module.min.js').then(THREE => {
  const cv = $('#gl'); const hero = $('#top');
  const r3 = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true });
  r3.setPixelRatio(Math.min(devicePixelRatio, 1.6));
  const scene = new THREE.Scene(); const cam = new THREE.PerspectiveCamera(50, 1, 0.1, 100); cam.position.set(0, 0, 12);
  const group = new THREE.Group(); scene.add(group);
  const mobile = innerWidth < 760;
  const srcs = [...REELS.map(r => V + r[0] + '.jpg'), ...DECKS.map(d => `${C}c_${d[0]}_1.webp`), ...WALL.slice(0, 8).map(w => G + w[0] + '.webp'), ...BAGS.map(b => `${B}${b}_1_usb-port.webp`), ...YT.map(y => V + y[0] + '.jpg')];
  const list = mobile ? srcs.filter((_, i) => i % 3 !== 2) : srcs;
  const loader = new THREE.TextureLoader(); const cards = [];
  list.forEach((src, i) => {
    loader.load(src, tex => {
      tex.colorSpace = THREE.SRGBColorSpace;
      const a = tex.image.width / tex.image.height; const h = mobile ? (a < 0.8 ? 1.75 : 1.35) : (a < 0.8 ? 2.1 : 1.6);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(h * a, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide }));
      // laptop: wide ring; phone: tall helix that fits a portrait screen
      const ang = i / list.length * Math.PI * 2 * (mobile ? 3.2 : 2.2); const rad = mobile ? 2.7 + (i % 3) * 0.45 : 6.4 + (i % 3) * 1.1;
      const ySpread = mobile ? 15 : 9;
      m.position.set(Math.cos(ang) * rad, ((i / list.length) - 0.5) * ySpread + Math.sin(i * 1.7) * 0.6, Math.sin(ang) * rad);
      m.userData = { ang, rad, y: m.position.y, sp: 0.6 + (i % 5) * 0.08 };
      group.add(m); cards.push(m);
    });
  });
  let mx = 0, my = 0; addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; } });
  // phone: swipe sideways on the hero to spin the work cloud (vertical scroll still works), tilt the phone for parallax
  let spin = 0, vel = 0, tx = null;
  hero.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  hero.addEventListener('touchmove', e => { if (tx === null) return; const x = e.touches[0].clientX; vel = (x - tx) * 0.006; spin += vel; tx = x; }, { passive: true });
  hero.addEventListener('touchend', () => { tx = null; }, { passive: true });
  addEventListener('deviceorientation', e => { if (e.gamma == null) return; mx = Math.max(-0.5, Math.min(0.5, e.gamma / 60)); my = Math.max(-0.5, Math.min(0.5, (e.beta - 45) / 90)); });
  if (mobile) { cam.fov = 62; cam.position.z = 10; }
  const size = () => { const w = hero.clientWidth, h = hero.clientHeight; r3.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  size(); addEventListener('resize', size);
  let vis = true; new IntersectionObserver(es => vis = es[0].isIntersecting).observe(hero);
  const clock = new THREE.Clock();
  const tick = () => {
    requestAnimationFrame(tick); if (!vis) return;
    const t = clock.getElapsedTime(); const sc = Math.min(1, scrollY / innerHeight);
    if (tx === null) { vel *= 0.94; spin += vel; }
    const intro = reduce ? 1 : Math.min(1, t / 1.6), ie = 1 - Math.pow(1 - intro, 3);
    group.scale.setScalar(0.35 + 0.65 * ie);
    group.rotation.y = (reduce ? 0 : t * (mobile ? 0.13 : 0.08)) + sc * 1.2 + spin + (1 - ie) * 2.4;
    cards.forEach(m => { const u = m.userData; m.position.y = u.y + (reduce ? 0 : Math.sin(t * u.sp + u.ang) * 0.25); m.lookAt(cam.position.x * 0.3, m.position.y, cam.position.z); const wp = m.getWorldPosition(new THREE.Vector3()); m.material.opacity = mobile ? Math.max(0.3, Math.min(1, (wp.z + 5) / 6)) : Math.max(0.15, Math.min(1, (wp.z + 8) / 10)); });
    cam.position.x += (mx * 2.2 - cam.position.x) * 0.05; cam.position.y += (-my * 1.4 - cam.position.y) * 0.05;
    cam.position.z = (mobile ? 10 : 12) - sc * (mobile ? 5 : 7); cam.lookAt(0, 0, 0);
    r3.render(scene, cam);
  };
  tick();
}).catch(() => {});
}
