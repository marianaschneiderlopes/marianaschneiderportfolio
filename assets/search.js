/* Smart search over WORK (needs work.js first).
   Forgiving on purpose: ignores accents and case, accepts typos (one or two letters
   missing, extra or swapped), partial words, plurals and other names for the same thing. */

/* Other names people use for the same thing. The first word of each group is how the
   results heading names it. Keys that match a service also light up that service's tag. */
var SEARCH_SYN = {
  email:     ['email', 'emails', 'e-mail', 'mail', 'newsletter', 'newsletters', 'crm', 'klaviyo', 'mailchimp', 'html email', 'inbox', 'edm', 'emailing', 'email marketing', 'email design', 'email template', 'templates'],
  ads:       ['ads', 'ad', 'advert', 'advertising', 'advertisement', 'meta', 'meta ads', 'facebook', 'facebook ads', 'paid', 'paid social', 'creative', 'creatives', 'static ads', 'banner', 'banners', 'performance', 'ugc', 'anuncio', 'anuncios', 'criativo', 'criativos', 'a/b', 'ab test', 'ab testing', 'split test', 'testing', 'variations'],
  social:    ['social media', 'social', 'instagram', 'insta', 'ig', 'carousel', 'carousels', 'carrossel', 'stories', 'story', 'reels', 'reel', 'post', 'posts', 'feed', 'tiktok', 'content', 'redes sociais', 'social content'],
  amazon:    ['amazon', 'listing', 'listings', 'a+', 'aplus', 'a plus', 'a+ content', 'ebc', 'marketplace', 'marketplaces', 'infographic', 'infographics', 'product images', 'main image', 'mercado livre'],
  ecommerce: ['e-commerce', 'ecommerce', 'ecom', 'shopify', 'store', 'online store', 'product page', 'pdp', 'website', 'site', 'web', 'ux', 'ui', 'ux/ui', 'landing page', 'checkout', 'design system', 'ui kit', 'components', 'style guide', 'wireframe', 'wireframes', 'prototype', 'loja virtual'],
  ai:        ['ai', 'artificial intelligence', 'ia', 'midjourney', 'magnific', 'firefly', 'nano banana', 'seedream', 'flux', 'chatgpt', 'gemini', 'generated', 'generative', 'generative fill', 'ai imagery', 'outpainting', 'ai photos', 'inteligencia artificial'],
  brand:     ['brand identity', 'brand', 'branding', 'logo', 'logos', 'logotipo', 'logotype', 'identity', 'visual identity', 'identidade visual', 'guidelines', 'brand guidelines', 'brand book', 'marca', 'lettering', 'rebrand', 'pattern'],
  print:     ['editorial', 'print', 'catalog', 'catalogue', 'catalogs', 'catalogues', 'catalogo', 'ebook', 'e-book', 'ebooks', 'presentation', 'presentations', 'apresentacao', 'deck', 'decks', 'pitch deck', 'slides', 'pitch', 'book', 'sales book', 'magazine', 'brochure', 'lookbook', 'lead magnet', 'whitepaper', 'guide'],
  /* how the work is used: buyers and goals */
  dtc:       ['dtc', 'd2c', 'direct to consumer', 'direct-to-consumer', 'consumer brand', 'consumer brands', 'b2c', 'cpg', 'ecommerce brand'],
  b2b:       ['b2b', 'business to business', 'corporate', 'sales enablement', 'trade'],
  launch:    ['launch', 'launches', 'product launch', 'go to market', 'gtm', 'lancamento'],
  promo:     ['promo', 'promotion', 'promotional', 'sale', 'sales campaign', 'discount', 'black friday', 'coupon', 'offer', 'holiday', 'christmas', 'liquidacao'],
  results:   ['results', 'performance results', 'revenue', 'conversion', 'conversions', 'cro', 'roas', 'roi', 'growth', 'metrics', 'kpi', 'sales results'],
  motion:    ['motion', 'animation', 'animated', 'gif', 'gifs', 'video', 'motion design'],
  photo:     ['photography', 'photo', 'photos', 'product photography', 'photoshoot', 'photo shoot', 'retouching', 'retouch', 'compositing', 'mockup', 'mockups', 'fotografia'],
  copy:      ['copywriting', 'copy', 'copywriter', 'headline', 'headlines', 'messaging'],
  /* software */
  figma:     ['figma'],
  photoshop: ['photoshop', 'ps', 'adobe photoshop'],
  illustrator:['illustrator', 'adobe illustrator', 'vector', 'vectors'],
  indesign:  ['indesign', 'in design', 'adobe indesign'],
  powerpoint:['powerpoint', 'power point', 'ppt', 'pptx', 'keynote', 'google slides'],
  html:      ['html', 'html email', 'coded email', 'css'],
  beauty:    ['beauty', 'skincare', 'skin care', 'cosmetics', 'cosmetic', 'serum', 'wellness', 'spa', 'makeup'],
  fashion:   ['fashion', 'apparel', 'clothing', 'clothes', 'retail', 'menswear', 'womenswear', 'knitwear', 'jogger', 'sweater', 'streetwear', 'garment'],
  home:      ['home', 'housewares', 'home goods', 'home decor', 'kitchen', 'furniture', 'bath'],
  fragrance: ['fragrance', 'home fragrance', 'perfume', 'scent', 'candle', 'candles', 'diffuser', 'reed diffuser', 'aroma', 'room spray'],
  food:      ['food', 'chocolate', 'confectionery', 'easter', 'candy', 'sweets'],
  education: ['education', 'school', 'course', 'courses', 'learning', 'edtech', 'training'],
  realestate:['real estate', 'property', 'building', 'developer'],
  fitness:   ['fitness', 'gym', 'cycling', 'sport', 'sports', 'workout'],
  health:    ['health', 'medical', 'doctor', 'gynecologist', 'psychologist', 'psychology', 'therapy', 'clinic', 'mental health']
};
/* extra words per case: who it's for, goals, formats and the software used. These are
   how recruiters search, even when the case text doesn't say them out loud. */
var SEARCH_KW = {
  'holiday-emails':        'dtc b2c retail fashion html email coded gif gifs animated promo sale coupon holiday christmas revenue results conversion retention newsletter figma photoshop',
  'email-ab-testing':      'dtc b2c retail fashion html email coded gif gifs animated ab testing a/b variations retention newsletter figma photoshop',
  'skincare-launch':       'dtc b2c launch product launch campaign 360 omnichannel concept art direction amazon a+ premium mobile-first instagram stories feed meta ads email beauty skincare figma photoshop ai',
  'amazon-listing':        'dtc b2c amazon listing main image infographic infographics a+ marketplace product photography photoshoot retouching ai mockups conversion cro mobile-first figma photoshop magnific',
  'ai-scenes':             'dtc b2c ai product photography lifestyle generative midjourney magnific firefly retouching photoshop',
  'sale':                  'dtc b2c promo sale discount offer static ads meta ads formats resize speed fashion apparel photoshop figma ai',
  'jogger':                'dtc b2c launch meta ads static ads ab testing a/b variations reviews social proof ugc email apparel fashion figma photoshop ai',
  'crewneck':              'dtc b2c launch meta ads static ads stories ab testing a/b variations product stills marketplace apparel fashion figma photoshop ai',
  'winter':                'dtc b2c meta ads static ads formats ab testing a/b variations notification apparel fashion figma photoshop ai',
  'carperfume':            'dtc b2c launch meta ads static ads stories email concept fragrance figma photoshop',
  'housewares-ads':        'dtc b2c meta ads static ads ab testing a/b colorways outpainting figma photoshop ai',
  'ecommerce-ux':          'dtc b2c ux ui ux/ui website online store design system ui kit components style guide wireframes prototype checkout transactional email product page pdp landing page results growth followers figma',
  'womens-health-brand':   'logo branding visual identity brand guidelines lettering instagram content photography photoshoot healthcare doctor illustrator photoshop',
  'furniture-brand':       'logo branding visual identity brand guidelines brand book pattern illustrator',
  'education-launch':      'b2b launch campaign stories carousels banners edtech courses illustrator photoshop figma',
  'psychology-instagram':  'instagram content carousel carousels reels covers copywriting photography photoshoot healthcare ai figma',
  'fitness-carousels':     'instagram carousels copywriting content fitness studio ai figma photoshop',
  'decks':                 'b2b presentation presentations pitch deck slides keynote powerpoint ppt google slides workshop sales deck',
  'ebooks':                'b2b ebook ebooks lead magnet whitepaper guide guides editorial layout indesign',
  'housewares-catalog':    'b2b catalog catalogue product catalog product photography photoshoot retouching print editorial indesign photoshop',
  'real-estate-sales-book':'b2b brochure sales book print editorial logo branding indesign illustrator',
  'chocolate-catalog':     'catalog catalogue print editorial compositing food easter indesign photoshop'
};
/* how the results heading names each group */
var SEARCH_LABEL = { dtc: 'DTC brands', b2b: 'B2B', launch: 'launches', promo: 'promos & sales', results: 'measurable results', motion: 'motion & GIFs', photo: 'photography', copy: 'copywriting',
  figma: 'Figma', photoshop: 'Photoshop', illustrator: 'Illustrator', indesign: 'InDesign', powerpoint: 'PowerPoint & slides', html: 'HTML email',
  beauty: 'beauty & wellness', fashion: 'fashion', home: 'housewares', fragrance: 'home fragrance', food: 'food', education: 'education', realestate: 'real estate', fitness: 'fitness', health: 'health' };
/* words too common in the case texts to stand in for a whole group ("post", "brand"...):
   they still match on their own, they just don't pull in every synonym */
var SEARCH_GENERIC = { photo: 1, photos: 1, mockup: 1, mockups: 1, offer: 1, sale: 1, holiday: 1, guide: 1, trade: 1, corporate: 1, growth: 1, copy: 1, messaging: 1, components: 1, templates: 1, variations: 1, vector: 1, vectors: 1, pattern: 1, video: 1, content: 1, post: 1, posts: 1, feed: 1, story: 1, stories: 1, creative: 1, creatives: 1, site: 1, web: 1, ui: 1, ux: 1, store: 1, paid: 1, performance: 1, testing: 1, 'a/b': 1, 'ab test': 1, book: 1, identity: 1, brand: 1, guidelines: 1, home: 1, retail: 1, developer: 1, building: 1, property: 1, training: 1, course: 1, courses: 1, school: 1, sport: 1, sports: 1, scent: 1, generated: 1, meta: 1, mail: 1, launch: 1, social: 1, editorial: 1, print: 1, ads: 1, ad: 1 };
/* broad industry words: these bring in every case of that industry */
var SEARCH_SECTOR_WORDS = { beauty: 1, wellness: 1, fashion: 1, apparel: 1, clothing: 1, clothes: 1, retail: 1, home: 1, housewares: 1, 'home goods': 1, 'home decor': 1, fragrance: 1 };
var SEARCH_SVC = { email: 'email', ads: 'ads', social: 'social', amazon: 'ecommerce', ecommerce: 'ecommerce', ai: 'ai', brand: 'brand', print: 'print' };
var SEARCH_STOP = { and: 1, or: 1, with: 1, the: 1, a: 1, an: 1, of: 1, for: 1, in: 1, on: 1, to: 1, de: 1, e: 1, com: 1, para: 1, do: 1, da: 1, cases: 1, case: 1, project: 1, projects: 1, work: 1, design: 1, designs: 1 };

function sNorm(s){ return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/<[^>]+>/g, ' ').replace(/e-mail/g, 'email').replace(/e-commerce/g, 'ecommerce').replace(/e-book/g, 'ebook').replace(/power point/g, 'powerpoint').replace(/in design/g, 'indesign').replace(/direct-to-consumer/g, 'direct to consumer')
  /* Portuguese searches land on the English words the cases use */
  .replace(/\bcatalogos?\b/g, 'catalog').replace(/\bapresentac(ao|oes)\b/g, 'presentation').replace(/\bidentidade visual\b/g, 'visual identity').replace(/\blogotipos?\b/g, 'logo')
  .replace(/\banuncios?\b/g, 'ads').replace(/\bcriativos?\b/g, 'creatives').replace(/\bredes sociais\b/g, 'social media').replace(/\blancamentos?\b/g, 'launch').replace(/\bliquidacao\b/g, 'sale')
  .replace(/\bfotografia\b/g, 'photography').replace(/\binteligencia artificial\b/g, 'ai').replace(/\bloja virtual\b/g, 'online store').replace(/\bmarca\b/g, 'brand').replace(/[^a-z0-9+/]+/g, ' ').trim(); }

/* typo distance: insertions, deletions, substitutions and swapped neighbours */
function sDist(a, b, max){
  if (Math.abs(a.length - b.length) > max) return max + 1;
  var d = [], i, j;
  for (i = 0; i <= a.length; i++) { d[i] = [i]; }
  for (j = 1; j <= b.length; j++) d[0][j] = j;
  for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++) {
    var c = a[i - 1] === b[j - 1] ? 0 : 1;
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c);
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
  }
  return d[a.length][b.length];
}
function sAllow(w){ return w.length <= 3 ? 0 : w.length <= 5 ? 1 : 2; }

/* one index entry per case: token -> best weight, plus the full text for phrases */
var SEARCH_INDEX = WORK.map(function(w){
  var tok = {}, text = [];
  function add(str, wt){ var n = sNorm(str); if (!n) return; text.push(n); n.split(' ').forEach(function(t){ if (t && (!tok[t] || tok[t] < wt)) tok[t] = wt; }); }
  var all = [w.title, w.client, w.context].concat((w.summary || []).map(function(x){ return x[1]; }), w.tags || [], w.ai || '', w.read || '');
  (w.sections || []).forEach(function(sec){ var list = sec.type === 'pair' ? [sec, sec.a, sec.b] : [sec];
    list.forEach(function(x){ all.push(x.t || '', x.why || ''); (x.items || []).forEach(function(it){ all.push(it[1] || ''); }); }); });
  add(w.title, 6); (w.tags || []).forEach(function(t){ add(t, 4); }); add(w.client, 4); add(SEARCH_KW[w.id] || '', 5);
  all.forEach(function(t){ add(t, 1); });
  var blob = text.join(' | ');
  /* services the case belongs to, and its industry, count strongly */
  var concepts = {};
  w.svc.forEach(function(s){ Object.keys(SEARCH_SVC).forEach(function(k){ if (SEARCH_SVC[k] === s && (k !== 'amazon' || /amazon|listing|a\+/.test(blob))) concepts[k] = 8; }); });
  var sector = SECTOR_OF[w.id]; if (SEARCH_SYN[sector]) concepts[sector] = 5;
  return { w: w, tok: tok, text: ' ' + blob + ' ', concepts: concepts };
});
var SEARCH_VOCAB = (function(){ var v = {}; SEARCH_INDEX.forEach(function(e){ for (var t in e.tok) v[t] = 1; });
  Object.keys(SEARCH_SYN).forEach(function(k){ SEARCH_SYN[k].forEach(function(t){ sNorm(t).split(' ').forEach(function(x){ v[x] = 1; }); }); }); return Object.keys(v); })();

/* which synonym group a word (or phrase) belongs to, typos allowed */
function sConcept(word){
  var best = null, bd = 99;
  Object.keys(SEARCH_SYN).forEach(function(k){ SEARCH_SYN[k].forEach(function(t){ var n = sNorm(t); if (n.indexOf(' ') > -1 && word.indexOf(' ') < 0) return;
    var d = n === word ? 0 : sDist(word, n, sAllow(word)); if (d <= sAllow(word) && d < bd) { bd = d; best = { key: k, term: n, dist: d }; } }); });
  return best;
}

function searchWork(query){
  var q = sNorm(query), out = { query: query, groups: [], corrected: false, results: [] };
  if (!q) return out;
  /* phrases first ("product page", "social media", "real estate"...) */
  Object.keys(SEARCH_SYN).forEach(function(k){ SEARCH_SYN[k].forEach(function(t){ var n = sNorm(t);
    if (n.indexOf(' ') > -1 && (' ' + q + ' ').indexOf(' ' + n + ' ') > -1) { out.groups.push({ word: n, shown: n, concept: k }); q = (' ' + q + ' ').replace(' ' + n + ' ', ' ').trim(); } }); });
  q.split(' ').forEach(function(word){
    if (!word || SEARCH_STOP[word]) return;
    var g = { word: word, shown: word, concept: null };
    var c = sConcept(word);
    if (c) { g.concept = c.key; if (c.dist > 0) { g.word = g.shown = c.term; out.corrected = true; } }
    else if (!SEARCH_VOCAB.some(function(v){ return v === word || (word.length >= 3 && v.indexOf(word) === 0); })) {
      var best = null, bd = 99; SEARCH_VOCAB.forEach(function(v){ var d = sDist(word, v, sAllow(word)); if (d <= sAllow(word) && d < bd) { bd = d; best = v; } });
      if (best) { g.word = best; g.shown = best; out.corrected = true; }
    }
    out.groups.push(g);
  });
  if (!out.groups.length) return out;
  SEARCH_INDEX.forEach(function(e){
    var total = 0, ok = out.groups.every(function(g){
      var c = 0, s = 0, w0 = g.shown;
      /* belongs to the service (always), or to the industry (only for broad industry words) */
      if (g.concept && e.concepts[g.concept] && (SEARCH_SVC[g.concept] || SEARCH_SECTOR_WORDS[w0] || SEARCH_SECTOR_WORDS[g.word])) c = e.concepts[g.concept];
      /* the word itself, plus the specific synonyms of its group, found in the case text */
      var terms = [g.word].concat(g.concept ? SEARCH_SYN[g.concept].filter(function(t){ return !SEARCH_GENERIC[t]; }).map(sNorm) : []);
      terms.forEach(function(t, i){
        var m = i === 0 ? 1 : .5; /* the exact word typed counts more than its synonyms */
        if (t.indexOf(' ') > -1) { if (e.text.indexOf(' ' + t + ' ') > -1) s = Math.max(s, 3 * m); return; }
        if (e.tok[t]) s = Math.max(s, e.tok[t] * m);
        else if (t.length >= 4) for (var k in e.tok) { if (k.indexOf(t) === 0) { s = Math.max(s, e.tok[k] * .8 * m); } }
      });
      total += c + s; return c + s > 0;
    });
    if (ok) out.results.push({ w: e.w, score: total });
  });
  out.results.sort(function(a, b){ return b.score - a.score || (a.w.date < b.w.date ? 1 : -1); });
  return out;
}

/* the service tag to highlight on each card, when the search is about a service */
function searchSvc(r){ for (var i = 0; i < r.groups.length; i++) { var k = r.groups[i].concept; if (k && SEARCH_SVC[k]) return SEARCH_SVC[k]; } return null; }

/* how to name a group on screen */
var SEARCH_TOOLS = { figma: 1, photoshop: 1, illustrator: 1, indesign: 1, powerpoint: 1, html: 1 };
function searchName(k){ if (SEARCH_LABEL[k]) return SEARCH_LABEL[k]; if (k === 'amazon') return 'Amazon'; if (SEARCH_SVC[k]) return SERVICES[SEARCH_SVC[k]].short; return SEARCH_SYN[k][0]; }

/* one line under each result saying where the search matched */
function searchWhy(w, r){
  var svc = searchSvc(r), terms = [];
  r.groups.forEach(function(g){ terms.push(g.word); if (g.concept) SEARCH_SYN[g.concept].forEach(function(t){ if (!SEARCH_GENERIC[t]) terms.push(sNorm(t)); }); });
  var secs = [];
  (w.sections || []).forEach(function(sec){
    var list = sec.type === 'pair' ? [sec, sec.a, sec.b] : [sec];
    var txt = ' ' + sNorm(list.map(function(x){ return (x.t || '') + ' ' + (x.items || []).map(function(i){ return i[1] || ''; }).join(' '); }).join(' ')) + ' ';
    if (sec.t && ((svc && sec.svc === svc) || terms.some(function(t){ return t.length >= 3 && txt.indexOf(' ' + t) > -1; })))
      secs.push(sec.t.replace(/^\d+\s*·\s*/, '').replace(/\s*·\s*scroll inside.*$/i, ''));
  });
  var tools = r.groups.filter(function(g){ return g.concept && SEARCH_TOOLS[g.concept]; }).map(function(g){ return searchName(g.concept); });
  if (tools.length) return 'Made in ' + tools.join(' + ') + (secs.length ? ' · ' + secs[0] : '');
  if (secs.length) return 'Includes: ' + secs.slice(0, 2).join(' · ');
  var named = r.groups.filter(function(g){ return g.concept && SEARCH_LABEL[g.concept]; }).map(function(g){ return searchName(g.concept); });
  return named.length ? 'Tagged: ' + named.join(', ') : '';
}

/* other searches that make sense next, from what the results have in common */
function searchRelated(r){
  var asked = {}, count = {};
  r.groups.forEach(function(g){ if (g.concept) asked[g.concept] = 1; });
  r.results.forEach(function(x){
    var e = SEARCH_INDEX.filter(function(i){ return i.w === x.w; })[0], kw = ' ' + sNorm(SEARCH_KW[x.w.id] || '') + ' ';
    Object.keys(e.concepts).forEach(function(k){ if (!asked[k]) count[k] = (count[k] || 0) + 1; });
    ['dtc', 'b2b', 'launch', 'promo', 'results', 'figma', 'photoshop', 'illustrator', 'indesign', 'powerpoint', 'html'].forEach(function(k){
      if (!asked[k] && SEARCH_SYN[k].some(function(t){ return kw.indexOf(' ' + sNorm(t) + ' ') > -1; })) count[k] = (count[k] || 0) + 1; });
  });
  return Object.keys(count).sort(function(a, b){ return count[b] - count[a]; }).slice(0, 6);
}

/* autocomplete: what to offer while the visitor types */
var SEARCH_SUGGEST = [
  ['Email', 'email'], ['HTML email', 'html email'], ['Klaviyo', 'klaviyo'], ['Newsletter', 'newsletter'],
  ['Meta ads', 'meta ads'], ['A/B testing', 'ab testing'], ['Static ads', 'static ads'], ['Sale & promo', 'promo'],
  ['Instagram', 'instagram'], ['Carousels', 'carousel'], ['Stories', 'stories'], ['Reels covers', 'reels'],
  ['Amazon listing', 'amazon listing'], ['A+ content', 'a+ content'], ['Product page', 'product page'], ['UX/UI', 'ux ui'], ['Design system', 'design system'],
  ['Logo', 'logo'], ['Brand identity', 'brand identity'], ['Brand guidelines', 'brand guidelines'],
  ['Catalog', 'catalog'], ['E-book', 'ebook'], ['Pitch deck', 'pitch deck'], ['Presentation', 'presentation'], ['Sales book', 'sales book'],
  ['AI imagery', 'ai'], ['Product photography', 'product photography'], ['Retouching', 'retouching'], ['GIF & animation', 'gif'],
  ['DTC brands', 'dtc'], ['B2B', 'b2b'], ['Launch campaign', 'launch'], ['Results & revenue', 'revenue'], ['Copywriting', 'copywriting'],
  ['Skincare', 'skincare'], ['Beauty', 'beauty'], ['Fashion', 'fashion'], ['Home fragrance', 'fragrance'], ['Housewares', 'housewares'], ['Food', 'chocolate'], ['Education', 'education'], ['Real estate', 'real estate'], ['Health', 'health'], ['Fitness', 'fitness'],
  ['Figma', 'figma'], ['Photoshop', 'photoshop'], ['Illustrator', 'illustrator'], ['InDesign', 'indesign'], ['PowerPoint', 'powerpoint'], ['Midjourney', 'midjourney']
];
function searchSuggest(typed){
  var t = sNorm(typed); if (t.length < 1) return [];
  var scored = [];
  SEARCH_SUGGEST.forEach(function(s){
    var n = sNorm(s[0]), q = sNorm(s[1]), sc = 0;
    if (n.indexOf(t) === 0 || q.indexOf(t) === 0) sc = 3;
    else if ((' ' + n).indexOf(' ' + t) > -1 || (' ' + q).indexOf(' ' + t) > -1) sc = 2;
    else if (t.length >= 4 && n.split(' ').concat(q.split(' ')).some(function(w){ return sDist(t, w.slice(0, t.length + 1), 1) <= 1 || sDist(t, w, sAllow(t)) <= sAllow(t); })) sc = 1;
    if (sc && searchWork(s[1]).results.length) scored.push({ s: s, sc: sc });
  });
  return scored.sort(function(a, b){ return b.sc - a.sc; }).slice(0, 6).map(function(x){ return x.s; });
}
