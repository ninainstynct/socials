// Täglich: holt die aktuellen Follower-Zahlen (gleiche Quelle wie das tägliche Instagram-Update) und setzt die Kacheln (abgerundet, z. B. 28k+).
import { readFileSync, writeFileSync } from 'fs';
let d;
try {
  if (process.env.DATA_FILE) d = JSON.parse(readFileSync(process.env.DATA_FILE, 'utf8'));
  else { const r = await fetch('https://nina.instynct.ch/data.json?t=' + Date.now()); if (!r.ok) throw new Error(String(r.status)); d = await r.json(); }
} catch (e) { console.log('Zahlen: Quelle nicht erreichbar', e.message); process.exit(0); }
const k = n => (n >= 1000 ? Math.floor(n / 1000) + 'k+' : String(n));
const want = { 'Socials: Instagram': d.instagram?.followers };
for (const t of d.tiktok || []) want[t.handle === 'nina.instynct' ? 'Socials: TikTok Bike & Gym' : t.handle === 'nina.muaythai' ? 'Socials: TikTok Muay Thai' : ''] = t.followers;
let h = readFileSync('index.html', 'utf8'), changed = 0;
for (const [ev, n] of Object.entries(want)) {
  if (!ev || !(n > 0)) continue;
  const re = new RegExp('(data-umami-event="' + ev.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '"[^>]*aria-label="[^"]*?)(\\d+k\\+)([^"]*"[\\s\\S]*?<span class="num">)(\\d+k\\+)(</span>)');
  h = h.replace(re, (m, a, l1, b, l2, c) => { const v = k(n); if (v !== l2) changed++; return a + v + b + v + c; });
}
if (changed) { writeFileSync('index.html', h); console.log('Zahlen aktualisiert:', changed); } else console.log('Zahlen schon aktuell');
