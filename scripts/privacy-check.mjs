// Täglich: prüft, ob alle externen Dienste der Link-Seite in der Privacy Policy stehen, und setzt das Datum auf heute.
import { readFileSync, writeFileSync, existsSync } from 'fs';
const P = 'privacy/index.html';
let pol = readFileSync(P, 'utf8');
const KNOWN = { 'cloud.umami.is': 'umami', 'fonts.googleapis.com': 'Google Fonts', 'fonts.gstatic.com': 'Google Fonts', 'api.emailjs.com': 'EmailJS', 'cdn.jsdelivr.net': 'EmailJS' };
const files = ['index.html', 'boots/index.html', 'gear/index.html', 'request/index.html', 'template/index.html'].filter(existsSync);
const hosts = new Set(); let html = '';
for (const f of files) {
  const h = readFileSync(f, 'utf8'); html += h;
  for (const m of h.matchAll(/<(?:script|iframe|link|img|video|source)[^>]*?(?:src|href)=["']https?:\/\/([a-z0-9.-]+)/gi)) hosts.add(m[1].toLowerCase());
  for (const m of h.matchAll(/(?:fetch|embed)\([^)]*https?:\/\/([a-z0-9.-]+)/gi)) hosts.add(m[1].toLowerCase());
}
const own = h => /(^|\.)instynct\.ch$|github\.io$/.test(h);
let warn = 0;
for (const h of hosts) {
  if (own(h)) continue;
  const term = KNOWN[h];
  if (!term) { console.log('WARNUNG Privacy: unbekannter externer Dienst', h, '-> in privacy/index.html ergänzen'); warn++; continue; }
  if (!pol.toLowerCase().includes(term.toLowerCase())) { console.log('WARNUNG Privacy:', h, `(${term}) fehlt in der Policy`); warn++; }
}
// verlinkte Plattformen / Affiliate-Links müssen erwähnt sein
const LINKED = [['collabs.shop', 'affiliate'], ['instagram.com', 'Instagram'], ['ig.me', 'Instagram'], ['tiktok.com', 'TikTok'], ['/request/', 'EmailJS'], ['buy.polar.sh', 'Polar']];
for (const [host, term] of LINKED) if (html.includes(host) && !pol.toLowerCase().includes(term.toLowerCase())) { console.log('WARNUNG Privacy: Links zu', host, `(${term}) nicht erwähnt`); warn++; }
console.log('Privacy geprüft:', [...hosts].join(', ') || '-', warn ? `(${warn} Warnung(en))` : '(alles abgedeckt)');
const M = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const d = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Zurich' }));
const today = `${d.getDate()} ${M[d.getMonth()]} ${d.getFullYear()}`;
const re = /(Last updated:\s*)(\d{1,2} [A-Z][a-z]+ \d{4})/;
if (!re.test(pol)) { console.log('WARNUNG Privacy: Datumszeile nicht gefunden'); process.exit(0); }
const neu = pol.replace(re, `$1${today}`);
if (neu !== pol) { writeFileSync(P, neu); console.log('Privacy-Datum gesetzt:', today); } else console.log('Privacy-Datum schon aktuell:', today);
