// Serves case and service pages with their own title, description and share image
// already in the HTML, so WhatsApp, LinkedIn and Slack previews show the right picture
// (those apps read the page without running JavaScript).
// If anything goes wrong, it sends the plain page, so the site never breaks.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const SITE = 'https://marianaschneiderportfolio.vercel.app';
const ROOT = process.cwd();
let DATA = null;

function load() {
  if (DATA) return DATA;
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets/work.js'), 'utf8') +
    ';this.__d={WORK:WORK,SERVICES:SERVICES,SHORT:typeof SHORT!=="undefined"?SHORT:{},findWork:typeof findWork!=="undefined"?findWork:null,OLD_IDS:typeof OLD_IDS!=="undefined"?OLD_IDS:{}};', ctx);
  DATA = ctx.__d;
  return DATA;
}

const esc = s => String(s).replace(/<[^>]+>/g, '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])).trim();

function tags(title, desc, img, url) {
  return `<title>${title}</title>
<meta name="description" content="${desc}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="${SITE}${img}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:url" content="${SITE}${url}">
<meta property="og:type" content="website">
<meta name="twitter:card" content="summary_large_image">`;
}

module.exports = (req, res) => {
  const u = new URL(req.url, 'http://x');
  const type = u.searchParams.get('type') === 'svc' ? 'svc' : 'case';
  const file = type === 'svc' ? 'service.html' : 'case.html';
  let html = '';
  try {
    html = fs.readFileSync(path.join(ROOT, file), 'utf8');
    const d = load();
    let head = '';
    if (type === 'case') {
      const id = u.searchParams.get('id') || '';
      const w = d.findWork ? d.findWork(id) : d.WORK.find(x => x.id === id || x.id === d.OLD_IDS[id]);
      if (w) {
        const desc = esc((w.context + ' ' + ((d.SHORT[w.id] || [])[1] || '')).replace(/<[^>]+>/g, '').trim().slice(0, 158));
        // a new case without its own share image falls back to its card cover
        const img = fs.existsSync(path.join(ROOT, 'img/share', w.id + '.jpg')) ? '/img/share/' + w.id + '.jpg' : w.cover;
        head = tags(esc(w.title) + ' · Mariana Schneider Lopes', desc, img, '/cases/' + w.id);
      }
    } else {
      const s = u.searchParams.get('svc') || '';
      const S = d.SERVICES[s];
      if (S) head = tags(esc(S.name) + ' · Mariana Schneider Lopes', esc(S.line || ''), '/img/share/svc-' + s + '.jpg', '/' + s);
    }
    if (head) html = html.replace(/<title>[\s\S]*?<\/title>\s*<meta name="description"[^>]*>/, head);
  } catch (e) {
    try { if (!html) html = fs.readFileSync(path.join(ROOT, file), 'utf8'); } catch (e2) { res.statusCode = 302; res.setHeader('Location', '/'); res.end(); return; }
  }
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400');
  res.end(html);
};
