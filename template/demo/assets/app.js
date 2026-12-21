/* Media Kit Template · engine.
   You don't need to edit this file. All content lives in content.js. */
(function () {
'use strict';
const D = window.MEDIAKIT;
const $ = id => document.getElementById(id);

/* Friendly message if content.js has a typo */
if (!D) {
  document.body.innerHTML = '<div style="max-width:620px;margin:12vh auto;padding:28px;font:17px/1.6 system-ui,sans-serif;color:#ece8e2;background:#1b1b1b;border:1px solid #333;border-radius:16px">' +
    '<h2 style="margin:0 0 12px">Almost there!</h2><p>The file <b>content.js</b> could not be read. Usually a comma, a quotation mark or a bracket is missing or one too many.</p>' +
    '<p>Tip: undo your last change in content.js, save, and reload this page. The guide (START-HERE.html) shows how to find the mistake.</p></div>';
  return;
}

const S = D.settings || {}, P = D.profile || {};
const L = Object.assign({ about: 'About', reach: 'Reach', audience: 'Audience', content: 'Content', partnerships: 'Partnerships', brands: 'Brands', contact: 'Contact', viewProfile: 'View profile ↗', women: 'Women', men: 'Men', gender: 'Gender', ageGender: 'Age and gender', topCountries: 'Top countries', largestGroups: 'Largest follower groups', sumOn: 'on these {n} reels and posts', views: 'Views', likes: 'Likes', shares: 'Shares', saves: 'Saves', tapToExplore: 'Tap to open', phoneHint: 'Tap a reel to watch it, or switch to Posts.<br>Tap the numbers or the profile picture for details.', posts: 'posts', followers: 'followers', views30: 'views (30d)', reels: 'Reels', postsTab: 'Posts', close: 'Close', open: 'Open ↗', otherSide: 'Tap to see the other side ↻', turnBack: 'Tap to turn back ↺', tapToFlip: 'Tap to flip', prev: 'Previous', next: 'Next', requestForm: 'Request form' }, D.labels || {});
const arr = x => Array.isArray(x) ? x : [];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const k = n => { if (n == null || n === '' || isNaN(n)) return '–'; n = +n; if (n >= 1e6) return (Math.round(n / 1e5) / 10) + 'M'; if (n >= 1e4) return Math.floor(n / 1000) + 'k'; if (n >= 1000) return (Math.floor(n / 100) / 10) + 'k'; return String(Math.round(n)) };
const abs = u => { try { return new URL(u, location.href).href } catch (e) { return u } };
const plain = s => String(s ?? '').replace(/<[^>]*>/g, '').replace(/&amp;/g, '&');

/* ---------- colours, meta ---------- */
{
  const c = S.colors || {}, r = document.documentElement.style;
  if (c.background) { r.setProperty('--bg', c.background); document.querySelector('meta[name=theme-color]').content = c.background }
  if (c.panel) r.setProperty('--panel', c.panel);
  if (c.text) r.setProperty('--ink', c.text);
  if (c.soft) r.setProperty('--soft', c.soft);
  const M = D.meta || {};
  if (M.title) document.title = M.title;
  const set = (sel, v) => { const m = document.querySelector(sel); if (m && v) m.content = v };
  set('meta[name=description]', M.description); set('meta[property="og:title"]', M.title); set('meta[property="og:description"]', M.description);
  if (M.shareImage) { try { set('meta[property="og:image"]', new URL(M.shareImage, location.href).href) } catch (e) {} }
  const ico = document.createElement('link'); ico.rel = 'icon'; ico.href = P.avatar || ''; if (P.avatar) document.head.appendChild(ico);
}

/* ---------- zoom overlays ---------- */
const openZ = (html, cls) => { let z = $('zoom'); if (z) z.remove(); z = document.createElement('div'); z.id = 'zoom'; if (cls) z.className = cls; z.innerHTML = html; document.body.appendChild(z); requestAnimationFrame(() => requestAnimationFrame(() => z.classList.add('on'))); return z };
const closeZ = z => { z.classList.remove('on'); setTimeout(() => z.remove(), 380) };
function zoomImg(src, round) {
  let z = $('zoom'); if (z) z.remove(); z = document.createElement('div'); z.id = 'zoom'; z.innerHTML = '<img alt=""><button class="zx" type="button" aria-label="Close">×</button>';
  const im = z.querySelector('img'); if (round) im.className = 'round';
  const show = () => requestAnimationFrame(() => requestAnimationFrame(() => z.classList.add('on')));
  im.onload = show; im.src = src; document.body.appendChild(z); if (im.complete) show();
  const key = e => { if (e.key === 'Escape') close() }; const close = () => { closeZ(z); removeEventListener('keydown', key) };
  addEventListener('keydown', key); z.addEventListener('click', close);
}
function zoomNum(n, l) { const z = openZ(`<div class="znum"><b>${n}</b><span>${esc(l)}</span></div><button class="zx" type="button" aria-label="Close">×</button>`); z.addEventListener('click', () => closeZ(z)) }
function zoomCard(html) { const z = openZ(`<div class="zcard">${html}</div><button class="zx" type="button" aria-label="Close">×</button>`); z.addEventListener('click', () => closeZ(z)) }
function zoomBub(a) {
  const ex = String(a.examples || '').split(',').map(x => x.trim()).filter(Boolean);
  const z = openZ(`<div class="zbub"><div class="zbc"${a.photo ? ` style="--bi:url('${esc(abs(a.photo))}')"` : ''}></div><div class="zbt"><h3>${a.title}</h3><ul>${ex.map(x => `<li>${esc(x[0].toUpperCase() + x.slice(1))}</li>`).join('')}</ul></div></div><button class="zx" type="button" aria-label="Close">×</button>`);
  z.addEventListener('click', () => closeZ(z));
}
function zoomFlip(src, back) {
  const z = openZ(`<div class="fwrap"><div class="fcard"><div class="fface ffront"><img src="${esc(src)}" alt=""></div><div class="fface fback"><div class="fbi"><h3>${back.title || ''}</h3>${arr(back.paragraphs).map(p => `<p>${p}</p>`).join('')}</div></div></div><button class="fhint" type="button">${L.otherSide}</button></div><button class="zx" type="button" aria-label="Close">×</button>`, 'zflip');
  const card = z.querySelector('.fcard'), hint = z.querySelector('.fhint');
  const flip = e => { e.stopPropagation(); const b = card.classList.toggle('flipped'); hint.textContent = b ? L.turnBack : L.otherSide };
  card.addEventListener('click', e => { if (card.classList.contains('flipped')) { e.stopPropagation(); return } flip(e) }); hint.addEventListener('click', flip);
  z.addEventListener('click', e => { if (e.target === z || e.target.classList.contains('zx') || e.target.classList.contains('fwrap')) closeZ(z) });
}

/* ---------- icons ---------- */
const ICON = {
  instagram: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24"><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.4 2.6 2.2 4.4 5 4.6"/></svg>',
  youtube: '<svg viewBox="0 0 24 24"><rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="M10 9.5v5l4.5-2.5z"/></svg>',
  pinterest: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M11 8.5c3-1 5 .6 5 3 0 2.3-1.6 3.8-3.3 3.3M12 10l-2.5 10"/></svg>',
  twitch: '<svg viewBox="0 0 24 24"><path d="M4 3h16v11l-5 5h-4l-3 3v-3H4z"/><path d="M11 8v4M15 8v4"/></svg>',
  other: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9S14.5 18.5 12 21c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z"/></svg>',
  form: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>',
  mail: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>'
};
const I = { views: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', likes: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>', comments: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>', shares: '<path d="M22 3 11 14"/><path d="M22 3 15 21l-4-7-7-4z"/>', saves: '<path d="M6 3h12v18l-6-4-6 4z"/>' };

/* ---------- intro ---------- */
(() => {
  const el = $('intro'); const IN = D.intro || {};
  const bail = () => { try { el.remove() } catch (e) {} document.documentElement.classList.remove('intro-lock') };
  if (S.showIntro === false) { bail(); return }
  let seen = false; try { seen = sessionStorage.getItem('mk-intro') === '1' } catch (e) {}
  if (seen) { bail(); return }
  setTimeout(() => { if (document.body.contains(el) && !el.querySelector('.word span.in')) bail() }, 4000);
  try {
    document.documentElement.classList.add('intro-lock');
    const w = el.querySelector('.word'), title = IN.title || 'MEDIA KIT'; w.setAttribute('aria-label', title);
    [...title].forEach(ch => { const s = document.createElement('span'); if (ch === ' ') s.className = 'sp'; else s.textContent = ch; w.appendChild(s) });
    el.querySelector('.isub').textContent = IN.subtitle || ''; el.querySelector('.ent').textContent = IN.button || 'Enter'; el.querySelector('.skip').textContent = IN.skip || 'Skip intro';
    const fg = [...el.querySelectorAll('.fog')];
    if (S.fog !== false) {
      fg.forEach(f => requestAnimationFrame(() => f.classList.add('in')));
      const t0 = performance.now(); const fl = now => { if (!document.body.contains(el)) return; const t = (now - t0) / 1000, h = innerHeight / 100; if (fg[0]) fg[0].style.transform = `translate3d(${-(t / 50 * 152 * h) % (152 * h)}px,0,0)`; if (fg[1]) fg[1].style.transform = `translate3d(${-(152 * h) + (t / 34 * 112 * h) % (112 * h)}px,0,0)`; requestAnimationFrame(fl) }; requestAnimationFrame(fl);
    }
    const sp = [...w.children]; requestAnimationFrame(() => sp.forEach(s => setTimeout(() => s.classList.add('in'), 180)));
    const ent = el.querySelector('.ent'), sub = el.querySelector('.isub');
    sp.forEach((x, i) => { setTimeout(() => x.classList.add('gl'), 490 + i * 32); setTimeout(() => x.classList.remove('gl'), 740 + i * 32) });
    setTimeout(() => sub.classList.add('in'), 530); setTimeout(() => ent.classList.add('in'), 1000);
    let busy = false;
    const reveal = async () => {
      const hero = document.querySelector('.hero'), iw = el.querySelector('.iw'); el.style.willChange = 'opacity';
      const T = 950, eo = x => 1 - Math.pow(1 - x, 3), ei = x => x * x, t0 = performance.now();
      await new Promise(res => { const f = now => { const u = Math.min(1, (now - t0) / T);
        if (iw) { iw.style.transform = `scale(${1 + 1.8 * ei(Math.min(1, u / .75))})`; iw.style.opacity = String(1 - eo(Math.min(1, u / .5))) }
        fg.forEach(x => { x.style.scale = String(1 + .5 * eo(u)) });
        el.style.opacity = String(1 - eo(Math.max(0, (u - .15) / .85)));
        if (hero) { hero.style.transform = `scale(${1.3 - .3 * eo(u)})`; hero.style.opacity = String(.4 + .6 * eo(u)) }
        u < 1 ? requestAnimationFrame(f) : res() }; requestAnimationFrame(f) });
      el.remove(); document.documentElement.classList.remove('intro-lock'); if (hero) { hero.style.transform = ''; hero.style.opacity = '' }
      try { sessionStorage.setItem('mk-intro', '1') } catch (e) {}
    };
    const go = () => { if (busy) return; busy = true; el.querySelector('.iw').style.transition = 'none'; reveal() };
    ent.addEventListener('click', go); el.querySelector('.skip').addEventListener('click', go);
  } catch (e) { bail() }
})();

/* ---------- nav + hero ---------- */
document.querySelectorAll('.js-avatar').forEach(i => { i.src = P.avatar || ''; i.alt = P.name || '' });
$('nav-handle').textContent = P.handle || P.name || '';
$('hero-name').textContent = P.handle || P.name || '';
$('hero-bio').innerHTML = arr(P.bio).map(l => `<span>${l}</span>`).join('<br>');
$('tags').innerHTML = arr(P.tags).map(t => `<span>${esc(t)}</span>`).join('');
$('hero-btn').textContent = P.button || 'Work with me →';
$('foot-name').textContent = P.handle || P.name || '';
$('foot-upd').textContent = (D.footer || {}).updated || '';
{ const fp = $('foot-priv'), t = (D.footer || {}).privacy; if (t) fp.textContent = t; else fp.remove() }
const ringImgs = arr(D.heroPhotos);
$('ring').style.setProperty('--n', Math.max(ringImgs.length, 6));
$('ring').innerHTML = ringImgs.map((s, i) => `<figure style="--i:${i}"><img src="${esc(s)}" alt="" loading="eager"></figure>`).join('');
if (ringImgs.length < 12) $('ring').style.setProperty('--z', (ringImgs.length / 6).toFixed(2));
{ const av = document.querySelector('.avw'); av.style.cursor = 'zoom-in'; av.addEventListener('click', () => zoomImg(P.avatar, true)) }

/* ---------- about ---------- */
{
  const A = D.about || {}, T = arr(D.topics);
  const sm = arr(A.smallPhotos).slice(0, 3);
  $('about').innerHTML = `<div class="in"><div>
   <h2 style="margin-bottom:28px">${A.title || 'About me'}</h2>
   ${A.headline ? `<h2 class="aph">${A.headline}</h2>` : ''}
   ${arr(A.paragraphs).map(p => `<p class="atx">${p}</p>`).join('')}
   ${arr(A.cards).length ? `<div class="facts">${arr(A.cards).map(c => `<div class="card tilt"><b>${c.title || ''}</b><span>${c.text || ''}</span></div>`).join('')}</div>` : ''}
  </div>
  ${A.mainPhoto ? `<div class="awrap"><figure class="apic"><img src="${esc(A.mainPhoto)}" alt=""></figure>${sm.map((s, i) => `<img class="asat s${i + 1}" src="${esc(s)}" alt="">`).join('')}${A.pill ? `<span class="aquote">${A.pill}</span>` : ''}${A.hint ? `<p class="ahint">${A.hint}</p>` : ''}</div>` : ''}
  </div>
  ${T.length ? `<div class="sportgrid">${T.map(t => `<div class="sport"><div class="sw">${arr(t.photos).map(p => `<img src="${esc(p)}" alt="${esc(plain(t.title))}">`).join('')}</div><div class="cap"><h3>${t.title || ''}</h3><p>${t.text || ''}</p></div></div>`).join('')}</div>` : ''}`;
  const back = A.backside || {}, hasBack = arr(back.paragraphs).length > 0;
  document.querySelectorAll('#about .apic img,#about .asat').forEach(i => { i.style.cursor = 'zoom-in'; i.addEventListener('click', () => (i.closest('.apic') && hasBack) ? zoomFlip(i.currentSrc || i.src, back) : zoomImg(i.currentSrc || i.src)) });
  document.querySelectorAll('#about .facts .card').forEach(c => c.addEventListener('click', () => zoomCard(c.innerHTML)));
}

/* Audience + Content: bars grow, ring turns and numbers count up as soon as they scroll into view (fast, JS so it also runs with "reduce motion") */
const animIn=function(sel){const sec=document.querySelector(sel);if(!sec||sec.dataset.an)return;sec.dataset.an=1;
const eo=x=>1-Math.pow(1-x,3);
const bars=[...sec.querySelectorAll('.bar i,.gb i,.bar2 i')].map(i=>{const w=parseFloat(i.style.width)||0;i.style.animation='none';i.style.width='0%';return [i,w]});
const nums=[...sec.querySelectorAll('.row b,.gr b,.tg b,.donut b,.csum b')].map(b=>{const m=b.textContent.trim().match(/^([\d.]+)(.*)$/);if(!m)return null;const d=(m[1].split('.')[1]||'').length;b.textContent=(0).toFixed(d)+m[2];return [b,+m[1],d,m[2]]}).filter(Boolean);
const svg=sec.querySelector('.donut svg'),arc=svg&&svg.querySelectorAll('circle')[1];let da=0;if(arc){da=parseFloat(arc.getAttribute('stroke-dasharray'))||0;arc.setAttribute('stroke-dasharray','0 100')}
const run=()=>{const t0=performance.now(),T=900,TB=600,G=20,end=Math.max(T,TB+bars.length*G);const f=now=>{const e=now-t0,u=eo(Math.min(1,e/T));
 bars.forEach(([i,w],k)=>{i.style.width=(w*eo(Math.min(1,Math.max(0,(e-k*G)/TB))))+'%'});
 nums.forEach(([b,v,d,s])=>{b.textContent=(v*u).toFixed(d)+s});
 if(arc){arc.setAttribute('stroke-dasharray',`${da*u} ${100-da*u}`);svg.style.transform=`rotate(${-90-270*(1-u)}deg)`}
 if(e<end)requestAnimationFrame(f)};requestAnimationFrame(f)};
if(!('IntersectionObserver' in window)){run();return}
const io=new IntersectionObserver(es=>{if(es.some(x=>x.isIntersecting)){io.disconnect();run()}},{threshold:.2});io.observe(sec)};

/* ---------- swipe cards ---------- */
function swipe(box) {
  const sw = box.querySelector('.sw'); if (!sw) return; const n = sw.children.length; if (n < 2) return;
  const go = i => sw.scrollTo({ left: i * sw.clientWidth, behavior: 'smooth' }); const cur = () => Math.round(sw.scrollLeft / sw.clientWidth);
  [['pv', '‹', -1], ['nx', '›', 1]].forEach(([c, t, dir]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'arr ' + c; b.textContent = t; b.setAttribute('aria-label', dir < 0 ? 'Previous photo' : 'Next photo'); b.onclick = e => { e.preventDefault(); e.stopPropagation(); go((cur() + dir + n) % n) }; box.appendChild(b) });
  const upd = () => { const i = cur(); box.classList.toggle('first', i === 0); box.classList.toggle('last', i === n - 1) }; sw.addEventListener('scroll', upd, { passive: true }); upd();
}

/* ---------- count-up ---------- */
function count(el, v) {
  if (v == null || v === '') { el.textContent = '–'; return }
  if (typeof v === 'string') { el.textContent = v; return }
  const io = new IntersectionObserver(es => { if (!es[0].isIntersecting) return; io.disconnect(); const t0 = performance.now(); const step = t => { const p = Math.min(1, (t - t0) / 1100), e = 1 - (1 - p) ** 3; el.textContent = k(v * e); if (p < 1) requestAnimationFrame(step); else el.textContent = k(v) }; requestAnimationFrame(step) }, { threshold: .4 });
  el.textContent = k(0); io.observe(el);
}

/* ---------- reach ---------- */
const PL = arr(D.platforms);
{
  const R = D.reach || {}, st = arr(R.stats);
  $('reach').innerHTML = `<div class="in"><h2>${R.title || 'Reach'}</h2><div class="kpis">
   <div class="card kpi big tilt"><span class="lbl">${R.totalLabel || 'Total followers'}</span><b id="k-total">–</b>${S.fog !== false ? '<i class="kfog" aria-hidden="true"></i><i class="kfog k2" aria-hidden="true"></i>' : ''}${R.bigPhoto ? `<img src="${esc(R.bigPhoto)}" alt="">` : ''}</div>
   ${st.map((s, i) => `<div class="card kpi tilt"><b id="k-s${i}">–</b><span>${s.label || ''}</span></div>`).join('')}
  </div><div class="plats">${PL.map(p => `<a class="card plat tilt" target="_blank" rel="noopener" href="${esc(p.link || '#')}"><div class="ic">${ICON[p.type] || ICON.other}</div><div><b>${k(p.followers)}+</b><small>${esc(p.label || p.type)} · @${esc(p.handle)}</small><small class="go">${L.viewProfile}</small></div></a>`).join('')}</div>${R.note ? `<p class="note">${R.note}</p>` : ''}</div>`;
  count($('k-total'), PL.reduce((s, p) => s + (+p.followers || 0), 0));
  st.forEach((s, i) => count($('k-s' + i), s.value));
  const kb = document.querySelector('.kpi.big'); if (kb && R.bigPhoto) { kb.style.cursor = 'zoom-in'; kb.addEventListener('click', () => zoomImg(R.bigPhoto)) }
  const K = [...document.querySelectorAll('.kfog')], t0 = performance.now();
  if (K.length) { const f = now => { const t = (now - t0) / 1000; K.forEach((d, i) => { const w = d.offsetHeight * (i ? 1.8 : 2.4); if (!w) return; const x = ((i ? 1 : -1) * t * w / (i ? 40 : 55)) % w; d.style.backgroundPosition = i ? `${x}px 80%` : `${x}px 30%, 0 0, 0 0` }); requestAnimationFrame(f) }; requestAnimationFrame(f) }
}

/* ---------- audience ---------- */
{
  const A = D.audience || {}, AG = arr(A.ageGroups), CO = arr(A.countries);
  const tot = (+A.women || 0) + (+A.men || 0) || 1, f = (+A.women || 0) / tot * 100;
  const rows = a => { const m = Math.max(...a.map(r => +r[1] || 0), 1); return a.map((r, i) => `<div class="row"><span>${esc(r[0])}</span><div class="bar"><i style="width:${(+r[1] || 0) / m * 100}%;animation-delay:${i * .08}s"></i></div><b>${esc(Math.round(r[1]))}%</b></div>`).join('') };
  let age = '', core = '';
  if (AG.length) {
    const mx = Math.max(...AG.flatMap(a => [+a[1] || 0, +a[2] || 0]), 1);
    const br = (c, l, v, i) => `<div class="gr ${c}"><span>${l}</span><div class="gb"><i style="width:${v / mx * 100}%;animation-delay:${i * .06}s"></i></div><b>${(+v).toFixed(1)}%</b></div>`;
    age = AG.map((a, i) => `<div class="ag"><div class="agl">${esc(a[0])}</div>${br('f', L.women, +a[1] || 0, i)}${br('m', L.men, +a[2] || 0, i)}</div>`).join('');
    const top = []; AG.forEach(a => { top.push(['f', a[0], +a[1] || 0]); top.push(['m', a[0], +a[2] || 0]) }); top.sort((x, y) => y[2] - x[2]);
    core = `<div class="core"><h3>${L.largestGroups}</h3>${top.slice(0, 5).map((t, i) => `<div class="tg"><span class="n">${i + 1}</span><span class="dot ${t[0]}"></span><span>${t[0] === 'f' ? L.women : L.men} ${esc(t[1])}</span><b>${t[2].toFixed(1)}%</b></div>`).join('')}</div>`;
  }
  const hasG = A.women != null && A.men != null;
  if (!hasG && !AG.length && !CO.length) $('audience').remove();
  else $('audience').innerHTML = `<div class="in"><h2>${A.title || 'Audience'}</h2><div class="grid">
   ${hasG || AG.length ? `<div class="card tilt">${hasG ? `<h3>${L.gender}</h3><div class="donut"><svg viewBox="0 0 42 42"><circle cx="21" cy="21" r="15.9" fill="none" stroke="#7f9bb8" stroke-width="5"/><circle cx="21" cy="21" r="15.9" fill="none" stroke="var(--ink)" stroke-width="5" stroke-dasharray="${f} ${100 - f}" stroke-linecap="round"/></svg><div><div><b>${Math.round(f)}%</b> <span class="lbl">${L.women.toLowerCase()}</span></div><div style="margin-top:8px;color:#9fb3c8"><b style="font-size:26px;color:#9fb3c8">${Math.round(100 - f)}%</b> <span class="lbl" style="color:#9fb3c8">${L.men.toLowerCase()}</span></div></div></div>` : ''}${AG.length ? `<h3 style="margin-top:34px">${L.ageGender}</h3><div class="lg"><span><i class="f"></i>${L.women}</span><span><i class="m"></i>${L.men}</span></div>${age}` : ''}</div>` : ''}
   ${CO.length || core ? `<div class="card tilt">${CO.length ? `<h3>${L.topCountries}</h3>${rows(CO)}` : ''}${core}</div>` : ''}
  </div>${A.note ? `<p class="note">${A.note}</p>` : ''}</div>`;
}

/* ---------- filmstrip ---------- */
{
  const st = arr(D.filmstrip), sd = $('strip'), sw = sd.parentElement;
  if (!st.length) sw.remove();
  else {
    sd.innerHTML = [...st, ...st].map(s => `<img src="${esc(s)}" alt="">`).join('');
    let x = 0, vel = 0, drag = null, last = performance.now(); const sp = -1 / 60000;
    const f = now => { const dt = Math.min(64, now - last); last = now; const half = sd.scrollWidth / 2 || 1; if (!drag) { x += (sp * half + vel) * dt; vel *= Math.pow(.94, dt / 16); if (Math.abs(vel) < .001) vel = 0 } x = ((x % half) - half) % half; sd.style.transform = `translate3d(${x}px,0,0)`; requestAnimationFrame(f) }; requestAnimationFrame(f);
    sw.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, lx: e.clientX, lt: performance.now(), moved: false, id: e.pointerId, tg: e.target }; vel = 0 });
    sw.addEventListener('pointermove', e => { if (!drag || e.pointerId !== drag.id) return; if (!drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 6) { drag.moved = true; try { sw.setPointerCapture(e.pointerId) } catch (_) {} } if (!drag.moved) return; const n = performance.now(), dx = e.clientX - drag.lx; x += dx; vel = .7 * vel + .3 * (dx / Math.max(8, n - drag.lt)); drag.lx = e.clientX; drag.lt = n });
    sw.addEventListener('pointerup', () => { if (!drag) return; const d = drag; drag = null; if (!d.moved) { if (d.tg.tagName === 'IMG') zoomImg(d.tg.src) } else if (performance.now() - d.lt > 90) vel = 0 });
    sw.addEventListener('pointercancel', () => { drag = null }); sw.setAttribute('aria-hidden', 'false');
  }
}

/* ---------- content (phone) ---------- */
{
  const C = D.content || {}, items = arr(C.items), ph = C.phone || {};
  if (items.length) {
    const R = items.filter(c => c.type !== 'post'), PO = items.filter(c => c.type === 'post');
    const tile = c => `<a class="tile" href="${esc(c.link || '#')}" data-type="${c.type === 'post' ? 'post' : 'reel'}"${c.video ? ` data-video="${esc(c.video)}"` : ''} data-st="${esc(JSON.stringify({ views: c.views, likes: c.likes, comments: c.comments, shares: c.shares, saves: c.saves }))}">${c.image ? `<img src="${esc(c.image)}" alt="" loading="lazy">` : '<span class="tnone">View</span>'}${c.type !== 'post' ? '<svg class="ti" viewBox="0 0 24 24"><path d="M7 4.5v15l13-7.5z"/></svg>' : ''}<span class="tv"><svg viewBox="0 0 24 24">${c.type !== 'post' ? I.views : I.likes}</svg>${k(c.type !== 'post' ? c.views : c.likes)}</span></a>`;
    const bio = arr(P.bio).join('<br>');
    const firstLink = (PL.find(p => p.type === 'instagram') || PL[0] || {}).link || '#';
    $('content').innerHTML = `<div class="in"><h2 style="margin-bottom:24px">${C.title || 'Content'}</h2><div id="cposts"><div class="cgw"><div class="cside">${C.text ? `<div class="cintro">${C.text}</div>` : ''}${[['views', L.views], ['likes', L.likes], ['shares', L.shares], ['saves', L.saves]].map(([x, l]) => `<div class="csum"><b>${k(items.reduce((a, c) => a + (+c[x] || 0), 0))}</b><span>${l} ${L.sumOn.replace('{n}', items.length)}</span></div>`).join('')}${C.note ? `<p class="cdis">${C.note}</p>` : ''}</div>
    <div class="phcol"><button type="button" class="phbtn" id="phbtn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V10m0-1.5a1.5 1.5 0 0 1 3 0V11m0-1a1.5 1.5 0 0 1 3 0v4.5a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-2.7L3.6 14a1.5 1.5 0 0 1 2.4-1.8L9 15"/></svg>${L.tapToExplore}</button><div class="phwrap"><div class="phone"><div class="scr"><div class="ph-bar"><a class="ph-name" href="${esc(firstLink)}" target="_blank" rel="noopener">${esc(P.handle || '')}</a></div><div class="ph-scroll">
    <div class="ph-prof"><img src="${esc(P.avatar || '')}" alt="" class="ava"><div class="ph-n"><div data-num="${+ph.posts || 0}" data-l="posts"><b>${k(ph.posts)}</b><span>${L.posts}</span></div><div data-num="${+ph.followers || 0}" data-l="followers"><b>${k(ph.followers)}</b><span>${L.followers}</span></div><div data-num="${+ph.views || 0}" data-l="views in the last 30 days"><b>${k(ph.views)}</b><span>${L.views30}</span></div></div></div>
    <div class="ph-bio"><b>${esc(P.name || '')}</b><br>${bio}</div>
    <div class="ph-tabs"><button type="button" class="on" data-t="reel">${L.reels}</button><button type="button" data-t="post">${L.postsTab}</button></div>
    <div class="ph-grid" data-show="reel">${R.map(tile).join('')}${PO.map(tile).join('')}</div>
    </div></div></div></div></div></div></div></div>`;
    $('content').hidden = false;
    const cp = $('cposts');
    const pb = $('phbtn'); { const t0 = performance.now(); (function g(t) { const a = .5 + .5 * Math.sin((t - t0) / 650); pb.style.boxShadow = `0 0 ${16 + 16 * a}px ${2 + 5 * a}px rgba(215,215,215,${.08 + .16 * a}),0 0 ${50 + 30 * a}px ${10 + 8 * a}px rgba(190,190,190,${.03 + .05 * a})`; requestAnimationFrame(g) })(t0) }
    const hl = () => { const els = [...cp.querySelectorAll('.ph-name,.ph-prof .ava,.ph-n>div,.ph-tabs button,.ph-grid a.tile')].filter(e => e.offsetParent).slice(0, 13); els.forEach(e => { e.classList.remove('pop'); void e.offsetWidth; e.classList.add('pop') }); setTimeout(() => els.forEach(e => e.classList.remove('pop')), 2500) };
    /* Tap the phone (or the button): it opens large in full screen */
    const pw = cp.querySelector('.phwrap'), phn = pw.querySelector('.phone'), col = pw.parentElement, sec = pw.closest('section');
    pw.insertAdjacentHTML('beforeend', `<p class="phfsh">${L.phoneHint}</p><button type="button" class="zx phx" aria-label="${esc(L.close)}">×</button>`);
    const fit = () => { const vw = innerWidth, vh = innerHeight, z = Math.max(1, Math.min(1.7, .94 * vw / 380, .8 * vh / 560)), hh = vw < 600 ? .72 : .8; pw.style.setProperty('--z', z); pw.style.setProperty('--w', Math.min(380, .94 * vw / z) + 'px'); pw.style.setProperty('--h', (hh * vh / z) + 'px') };
    const openPh = () => { if (pw.classList.contains('fs')) return; if (getComputedStyle(sec).position === 'static') sec.style.position = 'relative'; sec.style.zIndex = '160'; col.style.minHeight = col.offsetHeight + 'px'; fit(); pw.classList.add('fs'); document.documentElement.style.overflow = 'hidden'; requestAnimationFrame(() => pw.classList.add('in')); setTimeout(hl, 150) };
    const closePh = () => { pw.classList.remove('fs', 'in'); sec.style.zIndex = ''; col.style.minHeight = ''; document.documentElement.style.overflow = '' };
    pb.onclick = openPh;
    phn.addEventListener('click', e => { if (!pw.classList.contains('fs')) { e.preventDefault(); e.stopPropagation(); openPh() } }, true);
    pw.addEventListener('click', e => { if (e.target === pw || e.target.closest('.phx')) closePh() });
    addEventListener('keydown', e => { if (e.key === 'Escape' && pw.classList.contains('fs') && !$('rv').classList.contains('on')) closePh() });
    addEventListener('resize', () => { if (pw.classList.contains('fs')) fit() });
    cp.querySelector('.ph-prof .ava').onclick = () => zoomImg(P.avatar, true);
    cp.querySelectorAll('.ph-n [data-num]').forEach(d => d.onclick = () => zoomNum((+d.dataset.num).toLocaleString('en-US'), d.dataset.l));
    cp.querySelectorAll('.ph-tabs button').forEach(b => b.onclick = () => { cp.querySelectorAll('.ph-tabs button').forEach(x => x.classList.toggle('on', x === b)); cp.querySelector('.ph-grid').dataset.show = b.dataset.t; cp.querySelector('.ph-scroll').scrollTo({ top: cp.querySelector('.ph-tabs').offsetTop - 4, behavior: 'smooth' }) });
    const rv = $('rv'), vd = rv.querySelector('video'), im = rv.querySelector('img.rimg'), stl = rv.querySelector('.rst'), lk = rv.querySelector('.bt a');
    /* loading starts as soon as a reel is touched */
    cp.addEventListener('pointerdown', e => { const a = e.target.closest('a.tile'); if (a && a.dataset.video && vd.getAttribute('src') !== a.dataset.video) { vd.preload = 'auto'; vd.src = a.dataset.video; vd.load() } }, { passive: true });
    vd.addEventListener('click', e => { if (!vd.controls) { e.preventDefault(); vd.controls = true } });
    cp.addEventListener('click', e => {
      const a = e.target.closest('a.tile'); if (!a) return; e.preventDefault();
      const href = a.getAttribute('href'); lk.hidden = !href || href === '#'; lk.href = href; lk.textContent = L.open;
      rv.querySelector('.bt button').textContent = L.close;
      let st = {}; try { st = JSON.parse(a.dataset.st) } catch (_) {}
      stl.innerHTML = ['views', 'likes', 'comments', 'shares', 'saves'].filter(x => st[x] != null && st[x] !== '').map(x => `<span><svg viewBox="0 0 24 24">${I[x]}</svg>${k(st[x])}</span>`).join('');
      vd.hidden = true; im.hidden = true; rv.classList.add('on'); document.body.style.overflow = 'hidden';
      if (a.dataset.video) { const ti = a.querySelector('img'); vd.hidden = false; vd.style.aspectRatio = (ti && ti.naturalWidth) ? ti.naturalWidth + '/' + ti.naturalHeight : '9/16'; vd.removeAttribute('poster'); rv.style.opacity = '0'; const show = () => { rv.style.opacity = '' }; vd.addEventListener('playing', show, { once: true }); setTimeout(show, 1500); if (vd.getAttribute('src') !== a.dataset.video) vd.src = a.dataset.video; vd.muted = false; const pr = vd.play(); if (pr && pr.catch) pr.catch(() => {}) }
      else { im.src = a.querySelector('img')?.src || ''; im.hidden = false }
    });
    const x = () => { rv.classList.remove('on'); rv.style.opacity = ''; vd.pause(); vd.controls = false; vd.removeAttribute('src'); vd.load(); document.body.style.overflow = '' };
    rv.querySelector('button').onclick = x; rv.addEventListener('click', e => { if (e.target === rv) x() }); addEventListener('keydown', e => { if (e.key === 'Escape' && rv.classList.contains('on')) x() });
  } else $('content').remove();
}

/* ---------- partnerships + brands ---------- */
{
  const W = D.partnerships || {}, B = D.brands || {}, BL = arr(B.list), RF = W.requestForm || {};
  const pk = arr(W.packages), ar = arr(W.areas), stp = arr(W.steps);
  const ex = a => (Array.isArray(a.examples) ? a.examples : String(a.examples || '').split(',')).map(x => x.trim()).filter(Boolean).map(x => x[0].toUpperCase() + x.slice(1));
  $('work').innerHTML = `<div class="in"><h2>${W.title || 'Partnerships'}</h2>
   ${W.intro ? `<p class="atx" style="margin:-20px 0 28px">${W.intro}</p>` : ''}
   ${pk.length ? `<div class="fmts f4">${pk.map(p => `<div class="card fmt pk tilt"><h3>${p.title || ''}</h3>${p.subtitle ? `<span class="tagp">${p.subtitle}</span>` : ''}<p>${p.text || ''}</p></div>`).join('')}</div>` : ''}
   ${ar.length ? `<div class="deckwrap"><h3 class="bubt">${W.areasTitle || 'Content areas'}</h3>${W.areasHint ? `<p class="bubh">${W.areasHint}</p>` : ''}<div class="deck" id="deck"><div class="dtrack">${ar.map(a => { const bi = a.photo ? ` style="--bi:url('${esc(abs(a.photo))}')"` : ''; return `<div class="dc" tabindex="0"><div class="dci"><div class="dcf"${bi}><b>${a.title || ''}</b><span class="dtap">${L.tapToFlip}</span></div><div class="dcb"><div class="dbi"${bi}></div><div class="dbt"><b>${a.title || ''}</b><ul>${ex(a).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></div></div></div>` }).join('')}</div><button type="button" class="dnav dprev" aria-label="${esc(L.prev)}">‹</button><button type="button" class="dnav dnext" aria-label="${esc(L.next)}">›</button></div></div>` : ''}
   ${stp.length ? `<div class="extra"><div class="card tilt how" style="grid-column:1/-1"><h3>${W.howTitle || 'How it works'}</h3><ol>${stp.map(s => `<li>${s}</li>`).join('')}</ol></div></div>` : ''}
   ${W.note ? `<p class="note">${W.note}</p>` : ''}
   ${BL.length ? `<div class="brands" id="brands"><div style="grid-column:1/-1"><h2 style="margin:0">${B.title || 'Brand collaborations'}</h2>${B.subtitle ? `<p class="atx" style="margin:14px 0 8px">${B.subtitle}</p>` : ''}</div>${BL.map(b => { const ph = arr(b.photos); return `<a class="card brand tilt" href="${esc(b.link || '#')}" target="_blank" rel="noopener"><div class="ph">${ph.length ? (ph.length > 1 ? '<div class="sw">' + ph.map(s => `<img src="${esc(s)}" alt="${esc(b.name)}">`).join('') + '</div>' : `<img src="${esc(ph[0])}" alt="${esc(b.name)}">`) : `<i>${esc(b.name)}</i>`}</div><div class="bt"><div><b>${esc(b.name)}</b>${b.handle ? `<div class="lbl">@${esc(b.handle)}</div>` : ''}</div>${b.note ? `<span class="code">${esc(b.note)}</span>` : ''}</div></a>` }).join('')}</div>` : ''}
  </div>`;
  /* Content areas: 3D card deck. Swipe, tap the middle card to flip it */
  const dk = $('deck');
  if (dk) {
    const tr = dk.querySelector('.dtrack'), C = [...tr.querySelectorAll('.dc')];
    const lay = () => { const r = tr.getBoundingClientRect(), cx = r.left + r.width / 2; C.forEach(c => { const b = c.getBoundingClientRect(), d = (b.left + b.width / 2 - cx) / b.width, a = Math.max(-2.2, Math.min(2.2, d)); c.style.setProperty('--ry', (-a * 28).toFixed(2) + 'deg'); c.style.setProperty('--sc', (1 - Math.min(Math.abs(a), 2) * .11).toFixed(3)); c.style.setProperty('--op', (1 - Math.min(Math.abs(a), 2.2) * .3).toFixed(3)); c.style.zIndex = 100 - Math.round(Math.abs(a) * 10); c.classList.toggle('mid', Math.abs(d) < .5); if (Math.abs(d) > .5) c.classList.remove('flip') }) };
    let raf = 0; tr.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; lay() }) }, { passive: true }); addEventListener('resize', lay);
    const go = c => tr.scrollTo({ left: c.offsetLeft - (tr.clientWidth - c.offsetWidth) / 2, behavior: 'smooth' });
    C.forEach(c => { c.addEventListener('click', () => { if (c.classList.contains('mid')) c.classList.toggle('flip'); else go(c) }); c.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); c.click() } }) });
    const step = n => { const m = C.findIndex(c => c.classList.contains('mid')); go(C[Math.max(0, Math.min(C.length - 1, (m < 0 ? 0 : m) + n))]) };
    dk.querySelector('.dprev').onclick = () => step(-1); dk.querySelector('.dnext').onclick = () => step(1);
    requestAnimationFrame(() => { const c = C[1] || C[0]; tr.scrollLeft = c ? c.offsetLeft - (tr.clientWidth - c.offsetWidth) / 2 : 0; lay() }); setTimeout(lay, 600);
  }
}
document.querySelectorAll('.sport,.brand .ph').forEach(swipe);

/* ---------- contact ---------- */
{
  const C = D.contact || {}, RF = (D.partnerships || {}).requestForm || {};
  $('contact').innerHTML = `<div class="in cwrap"><div class="cta tilt">${C.background ? `<img class="cbg" src="${esc(C.background)}" alt="">` : ''}<div class="cin">
   <img class="ava js-avatar" src="${esc(P.avatar || '')}" alt="">
   <h2>${C.title || "Let's work together"}</h2>${C.subtitle ? `<p class="csub">${C.subtitle}</p>` : ''}
   ${RF.page ? `<div class="cbtns"><a class="btn" href="${esc(RF.page)}">${ICON.form}${RF.button || 'Open request form'}</a></div>${C.email ? `<a class="cform" href="mailto:${esc(C.email)}">${esc(C.email)}</a>` : ''}` : C.email ? `<div class="cbtns"><a class="btn" href="mailto:${esc(C.email)}">${ICON.mail}${esc(C.email)}</a></div>` : ''}
   <div class="csoc">${PL.map(p => `<a href="${esc(p.link || '#')}" target="_blank" rel="noopener" aria-label="${esc(p.label || p.type)} @${esc(p.handle)}"><i>${ICON[p.type] || ICON.other}</i><span>@${esc(p.handle)}</span></a>`).join('')}</div>
  </div></div></div>`;
}

animIn('#audience .grid'); animIn('#content .cside');

/* ---------- nav links (only sections that exist) ---------- */
$('nav-links').innerHTML = [['about', L.about], ['reach', L.reach], ['audience', L.audience], ['content', L.content], ['work', L.partnerships], ['brands', L.brands], ['contact', L.contact]]
  .filter(([id, l]) => l && $(id)).map(([id, l]) => `<a href="#${id}">${l}</a>`).join('') + ((D.partnerships || {}).requestForm?.page ? `<a href="${esc(D.partnerships.requestForm.page)}">${L.requestForm}</a>` : '');

/* ---------- fog in hero + sections ---------- */
if (S.fog !== false) {
  const F = [...document.querySelectorAll('section.band')].map((sec, i) => { const d = document.createElement('div'); d.className = 'sfog ' + (i % 2 ? 'b' : 'a'); d.setAttribute('aria-hidden', 'true'); sec.prepend(d); return [d, i % 2 ? 1 : -1, 60 + i * 7] });
  const fa = document.querySelector('.hfog.a'), fb = document.querySelector('.hfog.b'), t0 = performance.now();
  const f = now => { const t = (now - t0) / 1000; for (const [d, dir, sp] of F) { const w = d.offsetHeight * 2; if (w) d.style.backgroundPosition = `${(dir * t * w / sp / 2) % w}px 0` }
    if (fa) { const w = fa.offsetHeight * 2; fa.style.backgroundPosition = `${-(t * w / 60) % w}px 0` } if (fb) { const w = fb.offsetHeight * 2; fb.style.backgroundPosition = `${(t * w / 42) % w}px 0` } requestAnimationFrame(f) };
  requestAnimationFrame(f);
} else document.querySelectorAll('.hfog').forEach(x => x.remove());

/* ---------- 3D ring: turns continuously, can be spun with a finger ---------- */
{
  const r = $('ring'), st = r.parentElement; let off = 0, vel = 0, drag = null, last = performance.now(), base = 0;
  const f = now => { const dt = Math.min(64, now - last); last = now; base -= dt / 72000 * 360; if (!drag) { off += vel * dt; vel *= Math.pow(.94, dt / 16); if (Math.abs(vel) < .001) vel = 0 } r.style.transform = `rotateX(-6deg) rotateY(${(base + off) % 360}deg)`; requestAnimationFrame(f) }; requestAnimationFrame(f);
  st.style.touchAction = 'pan-y';
  st.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, lx: e.clientX, lt: performance.now(), moved: false, id: e.pointerId, tg: e.target }; vel = 0 });
  st.addEventListener('pointermove', e => { if (!drag || e.pointerId !== drag.id) return; const dx = e.clientX - drag.lx; if (!drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 6) { drag.moved = true; try { st.setPointerCapture(e.pointerId) } catch (_) {} } if (!drag.moved) return; const n = performance.now(), q = .28; off += dx * q; vel = .7 * vel + .3 * (dx * q / Math.max(8, n - drag.lt)); drag.lx = e.clientX; drag.lt = n });
  const up = () => { if (!drag) return; const d = drag; drag = null; if (!d.moved) { const im = d.tg.closest && d.tg.closest('figure')?.querySelector('img'); if (im) zoomImg(im.src) } else if (performance.now() - d.lt > 90) vel = 0 };
  st.addEventListener('pointerup', up); st.addEventListener('pointercancel', () => { drag = null });
  st.style.cursor = 'grab'; st.setAttribute('aria-hidden', 'false');
}

/* ---------- 3D tilt on cards ---------- */
if (!RM && matchMedia('(hover:hover)').matches) {
  for (const el of document.querySelectorAll('.tilt')) {
    el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; el.style.setProperty('--ry', (x - .5) * 10 + 'deg'); el.style.setProperty('--rx', (.5 - y) * 10 + 'deg'); el.style.setProperty('--mx', x * 100 + '%'); el.style.setProperty('--my', y * 100 + '%') });
    el.addEventListener('pointerleave', () => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg') });
  }
}

/* ---------- optional wink ---------- */
if (P.avatarWink && P.avatar) {
  const pre = new Image(); pre.src = P.avatarWink;
  const wink = () => { const a = [...document.querySelectorAll('img.js-avatar,.ph-prof .ava')]; a.forEach(i => i.src = P.avatarWink); setTimeout(() => a.forEach(i => i.src = P.avatar), 340) };
  setTimeout(() => { wink(); setInterval(wink, 5500) }, 1500);
}

/* ---------- fade & rise on scroll ---------- */
if ('IntersectionObserver' in window) {
  const els = [...document.querySelectorAll('section.band > .in, .strip')];
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target) } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
  els.forEach(el => { const r = el.getBoundingClientRect(); if (r.top < innerHeight * 0.92) return; el.classList.add('fr'); io.observe(el) });
}
})();
