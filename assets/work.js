/* Portfolio data: services + every case.
   svc: services the case belongs to (first = main service).
   Each gallery section can carry svc so links like /cases/x#email jump to it. */
var PF = '/img/pf/', MO = '/img/more/', FILES = '/files/';
function pf(name){ return PF + name + '.jpg'; }
function mo(name){ return MO + name; }
function seq(prefix, names, ext){ return names.map(function(n){ return [MO + prefix + n + (ext || ''), '']; }); }

var SERVICES = {
  ads:       { name: 'Ads & Creative',   short: 'Ads',        line: `Static and motion ads for Meta, built as variations ready for A/B testing.`, main: 'Ad campaigns', also: 'Ads inside other projects' },
  social:    { name: 'Social Media',     short: 'Social',     line: `Instagram feeds, carousels, stories and Reels covers, planned as a grid and written to be saved and shared.`, main: 'Social media projects', also: 'Social inside other projects' },
  email:     { name: 'Email & CRM',      short: 'Email',      line: `Ongoing email programs, launch series and campaign emails, designed and built in HTML or Klaviyo-ready.`, main: 'Email programs', also: 'Email inside campaigns' },
  ecommerce: { name: 'E-commerce & Amazon', short: 'E-commerce', line: `Product pages, Amazon listings, online stores and the journey from first click to checkout.`, main: 'E-commerce projects', also: 'E-commerce inside other projects' },
  ai:        { name: 'AI Imagery',       short: 'AI',         line: `Lifestyle scenes, product stills and outpainting generated from real product photos, art-directed to stay true to the product.`, main: 'AI imagery projects', also: 'AI inside other projects' },
  brand:     { name: 'Brand Identity',   short: 'Brand',      line: `Logos, identity systems, brand guidelines and applications.`, main: 'Identity projects', also: 'Brand work inside other projects' },
  print:     { name: 'Catalogs, E-books & Presentations', short: 'Editorial', line: `Catalogs, sales books, e-books and presentation decks, designed for print and screen.`, main: 'Editorial projects', also: 'Editorial inside other projects' }
};
var SERVICE_ORDER = ['ads', 'social', 'email', 'ecommerce', 'ai', 'brand', 'print'];
/* One cover image per service door on the home page */
var DOOR_COVER = { ads: '/img/pf/sale-landscape.jpg', social: '/img/eq/post-05.jpg', email: '/img/doors/email-neutral.jpg', ecommerce: '/img/more/ux-cover.jpg', ai: '/img/ai/cerejeira-ai-01.jpg', brand: '/img/reel/cris.jpg', print: '/img/reel/yoi.jpg' };

/* The 4 highlights on the home page, in order */
var FEATURED = ['holiday-emails', 'skincare-launch', 'amazon-listing', 'housewares-catalog'];

/* Home reel, best first: [thumb file in /img/reel/, case id, width, height] */
var REEL = [
  ['crewneck', 'crewneck', 448, 560], ['ai-cerejeira', 'ai-scenes', 448, 560],
  ['pompeia', 'holiday-emails', 716, 560], ['cris', 'womens-health-brand', 560, 560], ['equilibrio', 'skincare-launch', 916, 560],
  ['jogger', 'jogger', 448, 560], ['carperfume', 'carperfume', 448, 560], ['ai-tranquille', 'ai-scenes', 448, 560],
  ['winter', 'winter', 448, 560], ['yoi', 'housewares-catalog', 865, 560], ['sale', 'sale', 448, 560],
  ['cavagnolli', 'furniture-brand', 560, 560], ['gang', 'email-ab-testing', 408, 560], ['xoks', 'chocolate-catalog', 860, 480]
];

/* Sector filter on service pages */
var SECTORS = { fashion: 'Fashion', beauty: 'Beauty & wellness', home: 'Home & fragrance', other: 'Other' };
var SECTOR_OF = {
  'holiday-emails': 'fashion', 'email-ab-testing': 'fashion', jogger: 'fashion', crewneck: 'fashion', winter: 'fashion', sale: 'fashion',
  'skincare-launch': 'beauty', 'womens-health-brand': 'beauty', 'psychology-instagram': 'beauty', 'fitness-carousels': 'beauty',
  carperfume: 'home', 'amazon-listing': 'home', 'ai-scenes': 'home', 'housewares-ads': 'home', 'ecommerce-ux': 'home', 'housewares-catalog': 'home', 'furniture-brand': 'home',
  'education-launch': 'other', 'real-estate-sales-book': 'other', 'chocolate-catalog': 'other', decks: 'other', ebooks: 'other'
};

var WORK = [

/* ---------------- EMAIL ---------------- */
{ id: 'holiday-emails', title: 'Holiday Email Campaigns · Fashion Retail', client: 'Family fashion retail chain', kind: 'client', svc: ['email'],
  cover: mo('pom-mockup.jpg'),
  context: `Family-fashion retailer with 100+ stores across southern Brazil, plus e-commerce and app.`,
  summary: [
    ['The challenge', `Holiday season is when email has to perform: dozens of campaigns in a few weeks, each one competing in crowded inboxes and needing to turn opens into purchases.`],
    ['What I did', `Partnered with the CRM analyst to plan each campaign, then owned 100% of the design and built every email in HTML, ready to send. Product spotlights, shoppable looks, trend edits and coupon campaigns all run on one modular template, so new sends are fast to produce and still feel like the same brand.`]
  ],
  metrics: [['41', 'emails designed and coded in one month'], ['~$185K', 'direct revenue in December 2024'], ['26%', 'average open rate'], ['~$24K', 'from a single email']],
  metricsNote: `Plus ~$115K in influenced revenue. Converted from BRL at the December 2024 rate.`,
  tags: ['Concept', 'Design', 'Animated GIF', 'HTML build', 'Email system'],
  sections: [
    { t: 'Sale and coupon campaigns · scroll inside each phone', type: 'phones', svc: 'email', items: [[mo('pom-liquida.jpg'), '4 sale looks · shoppable'], [mo('pom-capsula.gif'), 'Capsule wardrobe · coupon'], [mo('pom-travesseiro.gif'), 'Best-selling pillow · coupon']] },
    { t: 'Product spotlights', type: 'phones', items: [[mo('pom-jaqueta.gif'), 'Jacket spotlight · animated'], [mo('pom-tenis.gif'), 'Top 5 sneakers · animated'], [mo('pom-algodao.gif'), 'Peruvian cotton · product story']] },
    { t: 'Trend and color edits', type: 'phones', items: [[mo('pom-terrosos.gif'), 'Earth tones · 3 looks'], [mo('pom-mocha.jpg'), 'Mocha Mousse · color of the year']] }
  ] },

{ id: 'email-ab-testing', title: 'Email A/B Testing · Fashion Retail', client: 'Youth fashion retail chain', kind: 'client', svc: ['email'],
  cover: mo('gang-mockup.jpg'),
  context: `Youth-fashion chain founded in 1976, part of the same retail group as the holiday email case.`,
  summary: [
    ['The challenge', `The brand's email channel was limited to static, automated e-commerce messages, with no designed campaigns.`],
    ['What I did', `Analyzed audience behavior, helped run A/B tests across design styles and carried the winning patterns forward: clean, direct, photo-led emails with GIF motion. I designed and coded every email, following the brand's refreshed visual identity.`],
    ['Impact', `35+ emails designed during a 3-month A/B testing period, 3 a week. Clean, direct emails with motion drew more clicks, and that format went on to guide the brand's emails.`]
  ],
  tags: ['A/B testing', 'Design', 'Animated GIF', 'HTML build', 'Brand refresh'],
  sections: [
    { t: 'Campaign emails · scroll inside each phone', type: 'phones', svc: 'email', items: [[mo('gang-basicos.jpg'), 'Basics · 4 looks'], [mo('gang-shorts.gif'), 'Shorts for every moment'], [mo('gang-saldos.gif'), 'Sale · countdown timer'], [mo('gang-natal.gif'), 'Merry Christmas · animated'], [mo('gang-converse.gif'), 'Converse launch · animated'], [mo('gang-verao.jpg'), 'Summer pieces · categories']] }
  ] },

{ id: 'skincare-launch', title: 'Ads, Social, Email & Amazon · Skincare Launch', client: 'Cosmetics brand · Skincare', kind: 'mixed', svc: ['email', 'social', 'ads', 'ecommerce', 'ai'],
  cover: '/img/eq/ad-3-two-drops.jpg',
  hero: '/img/eq/cover-strip.jpg', compact: 1,
  chips: [['Social', 'social'], ['Email', 'email'], ['Ads', 'ads'], ['Amazon', 'ecommerce'], ['AI', 'ai'], ['E-commerce', 'ecommerce']],
  context: `Skincare line of a Brazilian cosmetics and home-fragrance brand with 45+ franchise stores. Created in Portuguese, translated to English for this portfolio.`,
  summary: [
    ['The challenge', `Launch three skincare products on social, email and Amazon, new but still part of the brand family.`],
    ['What I did', `The concept, the art-direction rules and every piece: ads, stories, feed, emails, Amazon listing and A+.`],
    ['Client work and extension', `The ads and social posts were made for the brand. I extended the same concept on my own into email, the Amazon listing and A+.`],
    ['Art-direction rules', `Product as the hero. Caps + one italic word. Aligned pills. One CTA. Orange only as an accent.`]
  ],
  ai: `<b>AI-assisted.</b> Ingredient close-ups and skin macros are AI-generated mood images. Product photos are real.`,
  tags: ['Campaign concept', 'Paid social', 'Instagram', 'Email system', 'Amazon listing', 'A+ Premium', 'Mobile-first', 'Skincare'],
  sections: [
    { t: '01 · Concept and site banners', type: 'pair',
      a: { type: 'g1', grow: 1.45, items: [['/img/eq/board.jpg', '<b>Concept board.</b> Idea, three pillars, palette and type']] },
      b: { type: 'g1', items: [['/img/eq/banner-1.jpg', 'Site banner · the full line'], ['/img/eq/banner-2.jpg', 'Site banner · model']] },
      why: `One idea for every piece: healthy skin is balance, not excess. Fonts from the brand family, so it feels new without breaking from it.` },
    { t: '02 · Stories', type: 'row reels', svc: 'social', items: [['/img/eq/st1-ritual.jpg'], ['/img/eq/st2-formula.jpg'], ['/img/eq/st3-line.jpg'], ['/img/eq/st4-texture.jpg'], ['/img/eq/st5-review.jpg']],
      why: `A story gets about a second: one idea per frame, headline in the top third, CTA clear of the reply bar.` },
    { t: '03 · Instagram grid and the 12 posts', type: 'pair', svc: 'ai',
      a: { type: 'phones', items: [['/img/eq/feed-profile.jpg', 'Profile grid · scroll inside the phone']] },
      b: { type: 'g6', items: [1,2,3,4,5,6,7,8,9,10,11,12].map(function(n){ return ['/img/eq/post-' + (n < 10 ? '0' : '') + n + '.jpg', '']; }) },
      why: `Designed as a grid: art and pure photos alternate, so it breathes. Each layout follows its photo, not a template.` },
    { t: '04 · Launch emails · scroll inside each phone', type: 'phones', svc: 'email', items: [['/img/eq/email-1-serum.jpg', 'Serum launch'], ['/img/eq/email-2-foam.jpg', 'Cleansing foam'], ['/img/eq/email-3-lotion.jpg', 'Body lotion'], ['/img/eq/email-4-line.jpg', 'Full routine']],
      why: `One system for four sends: same header, hero and footer. The middle modules change with each product.` },
    { t: '05 · Paid social · three hooks', type: 'g3', svc: 'ads', items: [['/img/eq/ad-1-tight.jpg', '<b>The pain</b> · skin feeling tight'], ['/img/eq/ad-2-foundation.jpg', '<b>The moment</b> · foundation cracking'], ['/img/eq/ad-3-two-drops.jpg', '<b>The ritual</b> · two drops']],
      why: `Three hooks for three buyers, same layout. That way an A/B test measures only the message.` },
    { t: '06 · Amazon listing · 9 images in buying order', type: 'g5', svc: 'ecommerce', items: [['/img/eq/amz-1-main.jpg', '1 · What is it?'], ['/img/eq/amz-2-problem.jpg', '2 · What does it solve?'], ['/img/eq/amz-3-benefits.jpg', '3 · What does it do?'], ['/img/eq/amz-4-texture.jpg', '4 · How does it feel and smell?'], ['/img/eq/amz-5-actives.jpg', '5 · What\'s inside?'], ['/img/eq/amz-6-skin-types.jpg', '6 · Is it for me?'], ['/img/eq/amz-7-how-to-use.jpg', '7 · How do I use it?'], ['/img/eq/amz-8-formula.jpg', '8 · Is it clean?'], ['/img/eq/amz-9-ritual.jpg', '9 · What goes with it?']],
      why: `Each image answers one buying question, in the order shoppers ask. Type is sized for a phone, where 2000px shows at about 375px.` },
    { t: 'Mobile-first revision · the five actives', type: 'ba', items: [['/img/eq/amz-before-actives.jpg', 'First version · 28px labels'], ['/img/eq/amz-5-actives.jpg', 'Revised · rows, 64–84px']],
      why: `The labels were about 5px on a phone. Rows fit type three times larger.` },
    { t: '07 · Amazon A+ Premium · desktop and mobile', type: 'pair', svc: 'ecommerce',
      a: { type: 'desks', items: [['/img/eq/aplus-desktop.jpg', 'A+ Premium · desktop 1464px']] },
      b: { type: 'phones', items: [['/img/eq/aplus-mobile.jpg', 'A+ Premium · mobile 600px']] },
      why: `Mobile is rebuilt, not shrunk: one column, the photo first, larger type.` }
  ] },

/* ---------------- ADS ---------------- */
{ id: 'carperfume', title: 'Launch Ads, Stories & Email · Car Fragrance', client: 'Car fragrance', kind: 'client', pt: 1, svc: ['ads', 'social', 'email'],
  cover: pf('car-viagem-t'),
  context: `Travel mode, a "what's that smell?" chat, and an email that gets sprayed.`,
  summary: [
    ['The brief', `Launch campaign for the car perfume line (Malbec, Chardonnay, Cabernet): feed, stories and a standout email. The bottle should "spray" the email, with part of the photo inside a frame and part breaking out of it.`],
    ['What I did', `Five feed concepts with different hooks (iOS-style toggles, a WhatsApp chat, a focus zoom on the bottle, an aroma menu, a notes anatomy), stories with a direct CTA, and an email that opens with "Careful: this email was just perfumed."`],
    ['What it delivers', `A launch kit with distinct creative angles designed for A/B testing, and an email built on best practices: a clear hero CTA, scannable sections and the offer at the end.`]
  ],
  read: `Most people never think about how their car smells. The ads need hooks from car life (road trips, passengers asking about the smell) before they talk about the product.`,
  tags: ['Feed + Stories', 'Email marketing', 'UI-inspired concepts', 'PT copy'],
  sections: [
    { t: 'Feed 4:5 · five hooks, designed for A/B testing', type: 'g3', svc: 'ads', items: [[pf('car-viagem'), '<b>Travel mode</b>: iOS toggles'], [pf('car-cheiro'), '<b>"What\'s that smell?"</b> chat'], [pf('car-zoom'), '<b>Focus zoom</b> on the bottle'], [pf('car-carta'), '<b>Aroma menu</b>: pick your vintage'], [pf('car-anatomia'), '<b>Anatomy</b>: notes call-outs']] },
    { t: 'Stories', type: 'g2', svc: 'social', items: [[pf('car-story-borrife'), 'Spray. Breathe. Go.'], [pf('car-story-viagem'), 'Turn on travel mode']] },
    { t: 'Email · scroll inside the phone', type: 'phones', svc: 'email', items: [[pf('car-email'), '"This email was just perfumed" · 600px']] }
  ] },

{ id: 'sale', title: 'Sale Ads in 6 Formats · Apparel', client: 'Fashion · Sale campaign', kind: 'client', svc: ['ads', 'ai'],
  cover: pf('sale-45-t'),
  context: `A whole multi-format sale campaign from a single unedited photo.`,
  summary: [
    ['The brief', `Urgent: "Two for 40% off" promo across every Meta format plus a web banner. Only one raw photo is available.`],
    ['What I did', `I set the art direction (giant SALE type behind the subjects, offer lockup, CTA) and directed Claude in Figma to cut out the photo, build the master and roll it out to every size. Then I did a human pass on spacing and type.`],
    ['What it delivers', `About 6 minutes for the whole rollout: a banner, a 1.91:1 landscape, a 1:1 feed, a 4:5 feed and a 9:16 story, all consistent and ready to ship.`]
  ],
  read: `Speed is the priority, but it can't look rushed. Consistency across formats matters more than one perfect piece.`,
  ai: `<b>AI-assisted, human-directed.</b> The speed comes from AI; the layout system, hierarchy and final polish are mine. This is how I handle high-volume, last-minute requests.`,
  tags: ['Promotional creative', '5 formats', 'AI-directed production', 'Speed'],
  sections: [
    { t: 'From this…', type: 'g4', svc: 'ai', items: [[pf('sale-raw'), '<b>Raw input</b>: the original, unedited photo', 1]] },
    { t: '…to this', type: 'g3', svc: 'ads', items: [[pf('sale-45'), 'Feed 4:5'], [pf('sale-11'), 'Feed 1:1'], [pf('sale-story'), 'Stories 9:16']] },
    { t: 'Wide formats', type: 'g2', items: [[pf('sale-landscape'), 'Landscape 1.91:1'], [pf('sale-banner'), 'Web banner 735×272']] }
  ] },

{ id: 'jogger', title: 'Ad A/B Variations & Launch Email · Apparel', client: 'Fashion & apparel', kind: 'client', svc: ['ads', 'email', 'ai'],
  cover: pf('jog-a-t'),
  context: `19 pieces across 6 formats: headline, color and layout variations, plus a launch email.`,
  summary: [
    ['The brief', `Ads and an email for the jogger in Sand and Moss. Use the reviews ("from 1,000+ reviews", "Their word, not ours"), keep the seamless studio look, and include an A/B test and a "pick your color" idea.`],
    ['What I did', `A review-led system rolled out to every placement: feed 4:5, square 1:1, stories, landscape 1.91:1, web banners and email. Each format has a variation designed for A/B testing (control versus new headline, Sand versus Moss, single versus split layout). AI lifestyle scenes add two more concepts, each in two layouts.`],
    ['What it delivers', `19 ready-to-ship pieces from one system, with a clear test variable in every pair and a matching launch email.`]
  ],
  read: `A basic jogger is a crowded category, so the customer's words sell it better than ours. The test plan should isolate one variable at a time: headline, color, then layout.`,
  ai: `<b>AI-assisted.</b> The lifestyle scenes were generated from the real product photos, with color-accurate joggers. The backgrounds were color-matched so every photo blends into the ad canvas.`,
  tags: ['Designed for A/B testing', '19 pieces', 'Review-led', 'AI lifestyle', 'Email'],
  sections: [
    { t: 'Feed 4:5 · headline and color variations', type: 'g3', svc: 'ads', items: [[pf('jog-a'), '<b>Control</b> · <i>Softest pair you\'ll own.</i>'], [pf('jog-b-headline'), '<b>Headline</b> · <i>Made for doing nothing.</i>'], [pf('jog-moss'), '<b>Color</b> · Moss']] },
    { t: 'Feed 4:5 · layout variations', type: 'g2', items: [[pf('jog-angles'), 'Every angle, easy'], [pf('jog-pick'), 'Pick your color']] },
    { t: 'Square 1:1 · review-led, Sand vs Moss', type: 'g2', items: [[pf('jog-sq-sand'), 'Sand'], [pf('jog-sq-moss'), 'Moss']] },
    { t: 'Stories 9:16 · A vs B', type: 'g2', items: [[pf('jog-story-a'), 'A · Single look'], [pf('jog-story'), 'B · Pick your color']] },
    { t: 'Landscape 1.91:1 · A vs B', type: 'g2', items: [[pf('jog-land-a'), 'A · Three angles'], [pf('jog-land-b'), 'B · Two colors']] },
    { t: 'Web banners 735×272 · A vs B', type: 'g2', items: [[pf('jog-banner-a'), 'A · Moss, front'], [pf('jog-banner-b'), 'B · Sand, back + CTA']] },
    { t: 'AI lifestyle · 2 scenes × 2 layouts', type: 'g4', svc: 'ai', items: [[pf('jog-home'), 'Home · A'], [pf('jog-home-b'), 'Home · B · <i>Do nothing, beautifully.</i>'], [pf('jog-market'), 'Market · A'], [pf('jog-market-b'), 'Market · B · review-led']] },
    { t: 'Launch email · scroll inside the phone', type: 'phones', svc: 'email', items: [[pf('jog-email'), 'Launch email · 600px']] }
  ] },

{ id: 'crewneck', title: 'Ad Variations & AI Product Stills · Apparel', client: 'Fashion & apparel', kind: 'client', svc: ['ads', 'ai'],
  cover: pf('hood-back-t'),
  context: `"Phone in hand" ads where the screen is the product page.`,
  summary: [
    ['The brief', `Launch the lilac "Looking For Love?" crewneck with static ads for feed and stories. Use our studio photos, follow the brand style, and give us variations to test.`],
    ['What I did', `I art-directed hyperrealistic AI shots of the same model wearing the real sweatshirt and holding a phone close to the camera, then designed a working product page inside the screen. The headlines play on the print: "Looking for love?"`],
    ['What it delivers', `A set designed for A/B testing: front versus back on screen, a coffee moment versus a product focus, and an ad that is the product page itself. The same visual system covers feed and stories.`]
  ],
  read: `The back print is the hero and the copy is already written on it. People shop from their phones, so the ad should feel like someone showing you the product page they just found.`,
  ai: `<b>AI-assisted.</b> 5 studio photos became 4 new lifestyle scenes and 6 product stills, with the same model, garment and print. Screens were generated green and replaced with a real UI designed in Figma, so fingers sit naturally over the phone.`,
  tags: ['Meta ads', 'Designed for A/B testing', 'AI lifestyle photography', 'Feed + Stories'],
  sections: [
    { t: 'Feed 4:5 · variations designed for A/B testing', type: 'g3', svc: 'ads', items: [[pf('hood-sip'), '<b>A · Sip. Scroll. Fall in love.</b> Front of the garment on screen'], [pf('hood-back'), '<b>B · The back does the flirting.</b> Back print on screen'], [pf('hood-pdp'), '<b>C · The ad is the product page.</b> Three angles, "It\'s a match." sticker']] },
    { t: 'Stories 9:16', type: 'g3', items: [[pf('hood-story-sip'), 'Iced-coffee close-up, extended with AI'], [pf('hood-story-back'), '<b>Turn heads. Literally.</b> Back print, no phone'], [pf('hood-pdp-story'), 'PDP-style story with a ticker taken from the print']] },
    { t: 'Product stills · generated with AI', type: 'g1', svc: 'ai', items: [[pf('hood-stills'), '<b>Six views of the real garment.</b> Front, back, 3/4 and flat, ready for the product page and marketplaces']] },
    { t: 'Before and after', type: 'g1', items: [[pf('hood-before-after'), '<b>From the client\'s studio photos to a full campaign kit.</b> Same garment, print and color']] }
  ] },

{ id: 'winter', title: 'Multi-format Ads · Apparel', client: 'Menswear', kind: 'client', svc: ['ads', 'ai'],
  cover: pf('win-gray-t'),
  context: `14 pieces: 3 color versions × 4 formats, plus a native notification series.`,
  summary: [
    ['The brief', `Winter campaign for the ribbed knit in gray and black. We need one version per color, one with both, in every Meta format, plus a "reminder" idea that feels like a phone notification.`],
    ['What I did', `One modular grid system, rolled out fast: 3 color versions (gray, black, both) × 4 formats (feed A, feed B with vertical type, stories, square), each with its own headline. Then a notification series over AI lifestyle scenes, with two scenes in two formats each.`],
    ['What it delivers', `14 ready-to-ship pieces from one system, designed for A/B testing on two axes: color and layout. The notification series adds a third test: native-looking versus classic ad.`]
  ],
  read: `With one product, color is the cleanest variable to test, so every format should exist in gray, black and both. The notification needs to look like iOS, not like an ad, or people will scroll past it.`,
  ai: `<b>AI-assisted.</b> The lifestyle scenes were generated with the same model and the same knit, then refined. For example, a coat he was holding was removed so the sweater stays the hero.`,
  tags: ['Designed for A/B testing', '14 pieces', '3 colorways × 4 formats', 'AI lifestyle'],
  sections: [
    { t: 'Gray · 4 formats', type: 'g4', svc: 'ads', items: [[pf('win-gray'), 'Feed A · <i>Wear the warmth.</i>'], [pf('win-gray-b'), 'Feed B · <i>Gray days, soft knits.</i>'], [pf('win-gray-sq'), 'Square 1:1'], [pf('win-gray-story'), 'Stories 9:16']] },
    { t: 'Black · 4 formats', type: 'g4', items: [[pf('win-black'), 'Feed A'], [pf('win-black-b'), 'Feed B · <i>Black goes with winter.</i>'], [pf('win-black-sq'), 'Square 1:1'], [pf('win-black-story'), 'Stories 9:16']] },
    { t: 'Both colors · 4 formats', type: 'g4', items: [[pf('win-duo'), 'Feed A · <i>Two shades of warm.</i>'], [pf('win-duo-b'), 'Feed B · <i>Pick your shade.</i>'], [pf('win-duo-sq'), 'Square 1:1'], [pf('win-duo-story'), 'Stories 9:16']] },
    { t: 'Notification concept · AI lifestyle · 2 scenes × 2 formats', type: 'g4', svc: 'ai', items: [[pf('win-keys'), 'Feed · <i>Don\'t forget your keys. Or your knit.</i>'], [pf('win-keys-story'), 'Stories'], [pf('win-car-feed'), 'Feed · <i>Cold start? Not in this knit.</i>'], [pf('win-car-story'), 'Stories']] }
  ] },

{ id: 'housewares-ads', title: 'Ad A/B Variations · Housewares', client: 'Housewares', kind: 'client', pt: 1, svc: ['ads', 'ai'],
  cover: pf('ou-cesto-a-t'),
  context: `Three product lines, three different things to test: color and layout, a premium look, and the reason to buy.`,
  summary: [
    ['The brief', `Static ads for three housewares lines, using the brand's existing product photos: organizer baskets made from 100% post-consumer plastic in four colors, a ceramic bath kit whose photos were too tightly cropped, and the Fresh Lock glass containers.`],
    ['What I did', `For the baskets, two layouts per color with the recycled claim in a circular seal. For the bath kit, AI-expanded photos that fill the 4:5 frame with no gradient patches. For the containers, three ad mechanics: product repetition with depth blur, an exploded view with benefits, and a -20°C / 220°C contrast.`],
    ['What it delivers', `Each set tests a different variable: 8 basket variations (4 colors × 2 layouts), a consistent bath-kit colorway series that looks shot for the format, and container ads that each test a different reason to buy.`]
  ],
  ai: `<b>AI-assisted.</b> The bath-kit photos were outpainted with AI to fit 4:5 seamlessly, with no gradient fills.`,
  tags: ['Designed for A/B testing', 'Colorways', 'AI outpainting', 'PT copy'],
  sections: [
    { t: 'Recycled baskets · 4 colors × 2 layouts', type: 'g4', svc: 'ads', items: [[pf('ou-cesto-branco-a'), 'White · <b>A</b> lifestyle + card'], [pf('ou-cesto-branco-b'), 'White · <b>B</b> framed + headline'], [pf('ou-cesto-grafite-a'), 'Graphite · <b>A</b>'], [pf('ou-cesto-grafite-b'), 'Graphite · <b>B</b>'], [pf('ou-cesto-creme-a'), 'Cream · <b>A</b>'], [pf('ou-cesto-creme-b'), 'Cream · <b>B</b>'], [pf('ou-cesto-azul-a'), 'Blue · <b>A</b>'], [pf('ou-cesto-azul-b'), 'Blue · <b>B</b>']] },
    { t: 'Bath kit · colorways, AI-expanded to 4:5', type: 'g3', svc: 'ai', items: [[pf('ou-kit-areia'), 'Sand'], [pf('ou-kit-pedra'), 'Stone'], [pf('ou-kit-rose'), 'Rosé']] },
    { t: 'Fresh Lock containers · three ad mechanics', type: 'g3', items: [[pf('ou-fl-repeat'), 'Product repetition, depth blur'], [pf('ou-fl-png'), 'Exploded view + benefits'], [pf('ou-fl-temp'), 'Freezer to oven']] }
  ] },

/* ---------------- E-COMMERCE ---------------- */
{ id: 'amazon-listing', date: '2026-11', title: 'Amazon Listing Images · Home Fragrance', client: 'Home fragrance', kind: 'client', svc: ['ecommerce', 'ai'],
  cover: '/img/amz-cer/card-grid.jpg', hero: '/img/amz-cer/cover-strip.jpg',
  context: `A nine-image Amazon listing for a cherry-blossom reed diffuser by a Brazilian home-fragrance brand.`,
  summary: [
    ['The challenge', `Sell a scent through a screen: shoppers can't smell it, so every image has to make them imagine it.`],
    ['What I did', `Shot and retouched the product stills, generated the lifestyle scenes with AI from them, and designed the main image plus eight secondary images, with copy in English.`]
  ],
  ai: `<b>AI-assisted.</b> Lifestyle scenes were generated with AI from my own studio stills, keeping the real bottle, label and colors.`,
  tags: ['Amazon listing', 'Product photography', 'AI imagery', 'Copywriting', 'Mobile-first'],
  sections: [
    { t: 'Amazon listing · 9 images', type: 'g5', svc: 'ecommerce', items: [['/img/amz-cer/01-main.jpg', '1 · Main image'], ['/img/amz-cer/02-hero.jpg', '2 · Spring, all year long'], ['/img/amz-cer/03-scent-notes.jpg', '3 · Scent notes'], ['/img/amz-cer/04-benefits.jpg', '4 · Flowers that stay in bloom'], ['/img/amz-cer/05-breathe-in.jpg', '5 · Breathe in'], ['/img/amz-cer/06-crafted.jpg', '6 · Crafted with care'], ['/img/amz-cer/07-size-box.jpg', '7 · Ready to gift'], ['/img/amz-cer/08-how-to-use.jpg', '8 · How to use'], ['/img/amz-cer/09-collection.jpg', '9 · Complete the ritual']],
      why: `Scent can't travel through a screen, so the notes become ingredients you can see, and the lifestyle shots show the moment it's for.` },
    { t: 'From studio stills to AI scenes', type: 'g1', svc: 'ai', items: [['/img/amz-cer/stills-to-ai.jpg', '<b>4 studio stills</b> I shot and retouched, turned into 19 AI lifestyle scenes']],
      why: `AI only works when the product stays true: the real bottle, label and color in every scene.` }
  ] },

{ id: 'ecommerce-ux', title: 'E-commerce UX/UI · Housewares', client: 'Housewares manufacturer', kind: 'client', svc: ['ecommerce', 'email'],
  cover: mo('ux-cover.jpg'),
  context: `A housewares manufacturer with two brands: one for practical plastic products from its own factory, one for bamboo and design-led imported pieces.`,
  summary: [
    ['The challenge', `Both brands had only institutional websites. The goal was to start selling online fast, during the pandemic, without the two stores looking alike.`],
    ['What I did', `With a small team, I worked from research to hand-off: audience and competitor analysis, sales data and input from the sales team. Customers didn't know the product-line names, so categories are named by what the product is and by room. I built the UI style guide and components for the first brand, then reapplied them to the second with its own visual language.`],
    ['Impact', `Before going public, the store opened to the company's 400+ employees with a 50% coupon, so real buyers could test the whole journey. In the six months after launch, the brand grew from about 9k to 200k followers on social media.`]
  ],
  tags: ['UX research', 'Information architecture', 'UI style guide', 'Components', 'Checkout flow', 'Transactional emails', 'Dev hand-off'],
  sections: [
    { t: 'Desktop pages · scroll inside each screen', type: 'desks', svc: 'ecommerce', items: [[mo('ux-home.jpg'), 'Home · shop by room and product type'], [mo('ux-product.jpg'), 'Product page · gallery, variants and cross-sell']] },
    { t: 'Mobile product page', type: 'phones', items: [[mo('ux-mobile.jpg'), 'Product page · mobile']] },
    { t: 'Transactional emails', type: 'phones', svc: 'email', items: [[mo('ux-email-recebido.jpg'), 'Order received'], [mo('ux-email-entregue.jpg'), 'Order delivered']] },
    { t: 'UI style guide', type: 'g2', items: [[mo('ux-cores.jpg'), 'Colors'], [mo('ux-tipografia.jpg'), 'Type scale'], [mo('ux-componentes.jpg'), 'Components · buttons, forms, coupon, order tracking'], [mo('ux-elementos.jpg'), 'UI elements · headers, tabs, product cards, cart']] }
  ] },

/* ---------------- AI IMAGERY ---------------- */
{ id: 'ai-scenes', title: 'AI Lifestyle Photography · Home Fragrance', client: 'Home fragrance', kind: 'client', svc: ['ai'],
  cover: '/img/ai/cerejeira-ai-01.jpg',
  context: `Plain product photos turned into lifestyle scenes for two home-fragrance brands, keeping the real product.`,
  summary: [
    ['The challenge', `Lifestyle imagery sells home fragrance, but a full photo shoot for every product in a line is slow and expensive.`],
    ['What I did', `Art-directed AI scenes for two brands, built from their own product photos: a cherry-blossom line (diffuser, room spray and candle) and a minimalist reed diffuser. Bottles, labels and colors stay the real product.`],
    ['What it delivers', `Lifestyle images for a whole line without a photo shoot, ready for ads, product pages and social.`]
  ],
  ai: `<b>Generated with AI, directed by me.</b> The scenes, light and composition are art-directed prompt by prompt; the product comes from the original photos.`,
  tags: ['AI product photography', 'Art direction', 'Lifestyle scenes', 'Home fragrance'],
  sections: [
    { t: 'Before and after · Cherry-blossom line', type: 'g1', svc: 'ai', items: [['/img/ai/cerejeira-board.jpg', '<b>From the studio photos (left) to six AI lifestyle scenes (right).</b> Same bottles, labels and colors']] },
    { t: 'Before and after · Minimalist reed diffuser', type: 'g1', items: [['/img/ai/tranquille-board.jpg', '<b>From the brand\'s website photo (left) to three AI scenes (right).</b> A hand on the reeds, golden-hour and soft morning light']] }
  ] },

/* ---------------- BRAND ---------------- */
{ id: 'womens-health-brand', title: 'Brand Identity & Instagram · Women\'s Health', client: 'OB-GYN practice', kind: 'client', svc: ['brand', 'social'],
  cover: mo('cf-brand-01.jpg'),
  context: `A gynecologist with 30+ years of practice and a strong local reputation, but no brand or digital presence to match it.`,
  summary: [
    ['The project', `A full identity for an OB-GYN, followed by her Instagram.`],
    ['What I did', `The symbol joins a uterus and a flower, drawn with light, elegant lines; her name is custom-lettered from Safira March, supported by Kiona and Futura, in a wine-to-blush palette she personally loves. On Instagram I handle strategy, copy, design and the photo shoot. Sensitive topics are handled with visual metaphors (silk, orchids) and humor instead of clinical images.`]
  ],
  tags: ['Logo', 'Lettering', 'Brand guidelines', 'Photography', 'Content strategy', 'Copywriting'],
  pdf: ['Brand_Identity_OB-GYN.pdf', 'Brand presentation · PDF · 3.4 MB'],
  sections: [
    { t: 'Identity', type: 'g2', svc: 'brand', items: seq('cf-brand-', ['01', '05', '02', '06', '07', '09', '10', '11'], '.jpg') },
    { t: 'Instagram · feed', type: 'row', svc: 'social', items: seq('cf-', ['alem-do-jaleco', 'fase-da-vida', 'flor-primavera', 'e-claro-que', 'fio-dental', 'dorme-bastante', 'sera'], '.jpg') },
    { t: 'Instagram · Reels covers', type: 'row reels', items: seq('cf-', ['reel-bem-vinda', 'reel-bebe-mounjaro', 'reel-pode-nao-pode'], '.jpg') }
  ] },

{ id: 'furniture-brand', title: 'Logo & Brand Identity · Custom Furniture', client: 'Custom furniture workshop', kind: 'client', svc: ['brand'],
  cover: mo('cs-01.jpg'),
  context: `A custom-furniture workshop owned by two partners.`,
  summary: [
    ['The brief', `Join the initials of the partners' surnames in a mark that looks like furniture.`],
    ['What I did', `The top drawer draws the C, the outline of both drawers draws the S, and together they become a chest of drawers, in one continuous stroke. The system covers four logo versions, typography, a navy-and-caramel palette taken from the wood itself, a pattern, usage rules and applications.`]
  ],
  tags: ['Logo', 'Brand guidelines', 'Pattern', 'Applications'],
  pdf: ['Brand_Identity_Custom_Furniture.pdf', 'Brand presentation · PDF · 3 MB'],
  sections: [
    { t: 'Concept and system', type: 'g2', svc: 'brand', items: seq('cs-', ['01', '03', '05', '08', '09', '10', '11', '13'], '.jpg') },
    { t: 'Applications', type: 'g2', items: seq('cs-', ['18', '19', '21', '22'], '.jpg') }
  ] },

{ id: 'education-launch', title: 'Launch Ads, Stories & Carousels · Education', client: 'Business school', kind: 'client', svc: ['brand', 'ads', 'social'],
  cover: mo('ar-story-04-toledo-card.jpg'),
  context: `A business school launching an online learning platform with video lessons, courses and materials.`,
  summary: [
    ['The project', `Design the identity for the digital product and build the launch kit.`],
    ['What I did', `Feed ads and stories, an urgency carousel, offer pieces, platform and website banners. The system runs on black, sage green and off-white, with the pencil accent of the "á" turned into a pattern, a frame and a crop.`]
  ],
  tags: ['Brand design', 'Launch campaign', 'Paid social', 'Platform banners'],
  sections: [
    { t: 'Launch stories', type: 'row reels', svc: 'ads', items: seq('ar-', ['story-01-novidade', 'story-02-plataforma', 'story-03-curadoria', 'story-04-toledo', 'story-05-lives', 'story-06-futuro', 'story-preco'], '.jpg') },
    { t: 'Last-hours carousel', type: 'row', svc: 'social', items: seq('ar-', ['car-01-ultimas-horas', 'car-02-quem-deixa', 'car-03-curso-100', 'car-05-expira-hoje'], '.jpg') },
    { t: 'Course banner', type: 'g1', svc: 'brand', items: [[mo('ar-banner-reforma.jpg'), 'Platform banner · 16:9']] }
  ] },

{ id: 'psychology-instagram', title: 'Instagram Posts & Reels Covers · Psychology', client: 'Psychologist', kind: 'client', svc: ['social'],
  cover: mo('bb-prazer-beatriz.jpg'),
  context: `The brand in use: a psychologist's whole Instagram presence.`,
  summary: [
    ['What I do', `Content strategy, copy, design and the photo shoot. A calm steel-blue system (editorial serif, grotesk, highlighter bars and grain) ties together feed posts, carousel covers and Reels covers.`],
    ['Note', `Illustrations were generated with AI and art-directed to match the identity.`]
  ],
  tags: ['Content strategy', 'Copywriting', 'Photography', 'AI illustration'],
  sections: [
    { t: 'Feed · posts and carousel covers', type: 'row', svc: 'social', items: seq('bb-', ['prazer-beatriz', 'autoestima', 'consultorio', 'pacientes', 'limites', 'frases', 'controle', 'pergunta', 'lembrete', 'sinais', 'cabo-de-guerra', 'cumpra', 'perfeicao', 'voce-mudou'], '.jpg') },
    { t: 'Reels covers', type: 'row reels', items: seq('bb-', ['reel-sozinha', 'reel-reage', 'reel-bipolar', 'reel-opiniao', 'reel-relacionamento', 'reel-tudo-bem', 'reel-emocoes', 'reel-dia-da-mulher', 'reel-perfeccionismo'], '.jpg') }
  ] },

{ id: 'fitness-carousels', title: 'Instagram Carousels · Fitness Studio', client: 'Indoor cycling studio', kind: 'client', svc: ['social'],
  cover: mo('sw-musica-01.jpg'),
  context: `Educational carousels for a bike studio.`,
  summary: [
    ['What I do', `I write the slide copy and design each carousel, turning neuroscience (discipline, flow state, music and dopamine) into reasons to book a class instead of selling discounts.`],
    ['Note', `Studio photos were supplied by the client; supporting images came from stock or were generated with AI.`]
  ],
  tags: ['Carousels', 'Copywriting', 'AI imagery'],
  sections: [
    { t: 'What music does to your body', type: 'row', svc: 'social', items: seq('sw-musica-', ['01', '02', '03', '04', '05', '06', '07', '08', '09'], '.jpg') },
    { t: 'Discipline · the brain behind every ride', type: 'row', items: seq('sw-cerebro-', ['01', '02', '03', '04', '05', '06', '07', '08'], '.jpg') },
    { t: 'The flow state', type: 'row', items: seq('sw-flow-', ['01', '02', '03', '04', '05', '06', '07', '08', '09'], '.jpg') },
    { t: 'Self-efficacy', type: 'row', items: seq('sw-autoestima-', ['01', '02', '03', '04', '05', '06', '07', '08', '09'], '.jpg') },
    { t: 'Physical Education Professional Day', type: 'row', items: seq('sw-educador-', ['01', '02', '03', '04', '05', '06', '07', '08'], '.jpg') }
  ] },

/* ---------------- PRINT ---------------- */
{ id: 'decks', title: 'Presentation Decks · Leadership & Education', client: 'Leadership coach and business school', kind: 'client', pt: 1, svc: ['print'],
  cover: '/img/decks/card.jpg',
  context: `Workshop and sales decks for a leadership coach and a business school, built from each brand's identity.`,
  summary: [
    ['The challenge', `Turn dense workshop and sales content into decks people can follow, present and keep editing.`],
    ['What I did', `Master layouts, a slide grid and a type system for each brand, then every slide designed inside it, including a 55-slide leadership workshop.`]
  ],
  tags: ['Presentation design', 'Master slides', 'Storytelling', 'Brand systems'],
  sections: [
    { t: 'Leadership workshop · 55 slides', type: 'g3', svc: 'print', items: [2, 3, 4, 5, 6].map(function(n){ return ['/img/decks/deck-0' + n + '.jpg', '']; }),
      why: `The brand already existed, so the slides grow from it: its colors, its curves and one layout family for every slide.` },
    { t: 'Business school · one identity, many decks', type: 'g3', items: [7, 8, 9, 10, 11, 12].map(function(n){ return ['/img/decks/deck-' + (n < 10 ? '0' : '') + n + '.jpg', '']; }),
      why: `The symbol becomes the layout: its shapes crop photos, frame titles and mark each product.` },
    { t: 'What\'s behind one slide', type: 'g1', items: [['/img/decks/deck-14.jpg', '']],
      why: `One idea per slide, a clear hierarchy and an image that means something.` }
  ] },

{ id: 'ebooks', title: 'E-books & Lead Magnets · Business Education', client: 'Business school', kind: 'client', pt: 1, svc: ['print'],
  cover: '/img/ebooks/mockup.jpg',
  context: `Three downloadable guides for a business school, used as lead magnets for its courses.`,
  summary: [
    ['The challenge', `Make 20 pages of dense business content easy to scan, and keep three guides looking like one series.`],
    ['What I did', `Covers, layout grid, tables, chapter openers and case boxes for each guide, laid out in InDesign and exported for screen.`]
  ],
  tags: ['E-book design', 'Editorial layout', 'InDesign', 'Lead magnets'],
  sections: [
    { t: 'Three guides, one series', type: 'g3', svc: 'print', items: [['/img/ebooks/guide-sales-01.jpg', 'Sales guide'], ['/img/ebooks/guide-pay-01.jpg', 'Compensation guide'], ['/img/ebooks/guide-culture-01.jpg', 'Culture guide']],
      why: `The same cover system on every guide, so the series is recognizable at a glance.` },
    { t: 'Inside the guides', type: 'g5', items: ['sales-04', 'sales-06', 'sales-10', 'sales-13', 'pay-04', 'pay-12', 'pay-13', 'culture-05', 'culture-07', 'culture-16'].map(function(n){ return ['/img/ebooks/guide-' + n + '.jpg', '']; }),
      why: `Tables, callouts and chapter openers break long text into pieces you can scan.` }
  ] },

{ id: 'housewares-catalog', title: 'Brand Launch · Housewares', client: 'Housewares brand', kind: 'client', svc: ['print', 'social', 'ecommerce'],
  cover: mo('yoi-mockup.jpg'),
  context: `A new housewares brand, launched with 600+ imported products in about three months.`,
  summary: [
    ['The challenge', `600+ products arriving from China, about three months and a short budget to give them photos, a catalog, social content and an online store.`],
    ['What I did', `Almost all of it on my own. I agreed the product labels with the factory, photographed every product (plain stills and lifestyle scenes), retouched and cut out the photos, laid out the 124-page catalog for print and digital, made the social posts and adapted the sister brand's online store to this one.`],
    ['Impact', `One photo library fed the catalog, the store and social. Before the public launch, the store opened first to the company's 400+ employees. Product descriptions were written with a marketing analyst.`]
  ],
  tags: ['Product photography', 'Retouching', 'Editorial design', 'Social media', 'E-commerce', '600+ SKUs'],
  pdf: ['Catalog_Housewares.pdf', 'Full catalog · 124 pages · PDF · 7.9 MB'],
  sections: [
    { t: '01 · Product photography', type: 'g4', items: [[mo('yoi-photo-01.jpg'), ''], [mo('yoi-photo-02.jpg'), ''], [mo('yoi-photo-03.jpg'), ''], [mo('yoi-photo-04.jpg'), ''], [mo('yoi-photo-05.jpg'), ''], [mo('yoi-photo-08.jpg'), '']],
      why: `With 600+ products and a short budget, I shot and retouched the photos myself. The lifestyle scenes were styled in two rented apartments.` },
    { t: '02 · Catalog · 124 pages', type: 'g3', svc: 'print', items: [[mo('yoi-cover.jpg'), 'Cover'], [mo('yoi-paperwood.jpg'), 'Paperwood line'], [mo('yoi-wind.jpg'), 'Wind line'], [mo('yoi-temperos.jpg'), 'Spice racks'], [mo('yoi-relieve.jpg'), 'Relieve line'], [mo('yoi-nature-grid.jpg'), 'Technical product grid'], [mo('yoi-spread-trend.jpg'), 'Trend page · moodboard and palette']],
      why: `It's a B2B catalog, so each product line opens with a lifestyle photo and is followed by technical grids with codes, sizes and master-box data.` },
    { t: '03 · Social posts', type: 'row', svc: 'social', items: [[mo('yoi-post-01.jpg'), ''], [mo('yoi-post-02.jpg'), ''], [mo('yoi-post-03.jpg'), ''], [mo('yoi-post-04.jpg'), ''], [mo('yoi-post-05.jpg'), ''], [mo('yoi-post-06.jpg'), ''], [mo('yoi-post-07.jpg'), '']],
      why: `A new brand with new line names. Each line got its own post, with the name lettered over the photo.` },
    { t: '04 · Online store · scroll inside the screen', type: 'desks', svc: 'ecommerce', items: [[mo('ux-home.jpg'), 'Home · shop by room and product type']],
      why: `The store reuses the UI system I built for the sister brand, with this brand's own look. <a href="/cases/ecommerce-ux">See the e-commerce UX/UI project</a>.` }
  ] },

{ id: 'real-estate-sales-book', title: 'Sales Book · Real Estate', client: 'Real estate developer', kind: 'client', svc: ['print', 'brand'],
  cover: mo('pulse-cover.jpg'),
  context: `The brand for a new residential building and its full sales book: 26 A3 pages, used digitally and printed for the sales stand.`,
  summary: [
    ['What I did', `The development's logo (a pulse line inside the name) and the whole visual system, from the developer's manifesto to the floor-plan pages.`],
    ['Note', `3D renders and floor plans supplied by the developer.`]
  ],
  tags: ['Logo', 'Editorial design', 'Print', 'Real estate'],
  pdf: ['Sales_Book_Real_Estate.pdf', 'Full sales book · PDF · 5.5 MB'],
  sections: [
    { t: 'Selected pages', type: 'g2', svc: 'print', items: seq('pulse-', ['cover', 'logo-reveal', 'manifesto', 'track-record', 'location', 'hall-living', 'bike', 'rooftop', 'rooftop2', 'floors'], '.jpg') }
  ] },

{ id: 'chocolate-catalog', title: 'Product Catalog · Confectionery', client: 'Artisanal chocolate', kind: 'client', svc: ['print'],
  cover: mo('xoks-mockup.jpg'),
  context: `An Easter catalog for an artisanal chocolate brand.`,
  summary: [
    ['The brief', `Give every product a page in the identity of its own packaging, while keeping the catalog coherent as one brand.`],
    ['What I did', `Layout, art direction and compositing, including the egg mockups and the chocolate splashes. Product photos and packaging were supplied by the client.`]
  ],
  tags: ['Editorial design', 'Compositing', 'Print + digital'],
  pdf: ['Catalog_Chocolate_Easter.pdf', 'Full catalog · 23 pages · PDF · 1.5 MB'],
  sections: [
    { t: 'One identity per product', type: 'g5', svc: 'print', items: seq('xoks-', ['p01', 'p03', 'p05', 'p09', 'p10', 'p11', 'p13', 'p14', 'p15', 'p20'], '.jpg') }
  ] }
];

/* Short version shown at the top of each case page: [brief, what I did, result].
   The long texts above appear at the end of the page, under "The full story". */
var SHORT = {
  'holiday-emails':          [`Dozens of holiday emails in a few weeks, each one needing to sell.`, `Planned with the CRM analyst, then designed and coded all 41 in HTML.`, `~$185K in direct revenue in one month.`],
  'email-ab-testing':             [`Only automated e-commerce emails, no designed campaigns.`, `A/B-tested design styles; designed and coded every email.`, `Clean emails with motion won and became the brand's format.`],
  'skincare-launch':       [`Launch a three-product skincare line on every channel.`, `One concept and one system: ads, social, emails, Amazon and A+.`, `38 pieces, each designed for the size it's seen at.`],
  carperfume:       [`Launch a car perfume line: feed, stories and an email.`, `Five hooks from car life, plus an email that "gets sprayed".`, `A launch kit with distinct angles to A/B test.`],
  sale:             [`Urgent 40%-off promo for every format, from one raw photo.`, `My art direction, AI-directed rollout, human polish.`, `5 formats, consistent and ready, in about 6 minutes.`],
  jogger:           [`Ads and an email for a jogger, led by customer reviews.`, `One review-led system across 6 formats, plus AI lifestyle scenes.`, `19 pieces, one clear test variable per pair.`],
  crewneck:         [`Launch a crewneck with feed and stories variations.`, `AI lifestyle shots with a working product page on the phone.`, `3 test angles from 5 studio photos.`],
  winter:           [`A ribbed knit in gray and black, for every Meta format.`, `One modular grid, 3 colors × 4 formats, plus iOS-style notifications.`, `14 pieces, testable on color and layout.`],
  'housewares-ads': [`Ads for three housewares lines, from existing photos.`, `Colorway layouts, AI outpainting and three ad mechanics.`, `Three sets, each testing a different variable.`],
  'amazon-listing': [`Sell a scent through a screen.`, `Product stills, AI lifestyle scenes and nine listing images.`, `A listing ready to upload, built mobile-first.`],
  'ecommerce-ux':   [`Two brands, no online store, launching in a pandemic.`, `Research to hand-off: navigation, UI kit and key pages.`, `9k → 200k followers in the 6 months after launch.`],
  'ai-scenes':      [`Lifestyle imagery without a photo shoot for every product.`, `AI scenes for two brands, art-directed from their own product photos.`, `Lifestyle images for a whole line, with the real product.`],
  'womens-health-brand':             [`A gynecologist with 30+ years and no brand to match.`, `Symbol, custom lettering and palette, then her Instagram.`, `An identity and feed that match her reputation.`],
  'furniture-brand':       [`A mark that joins two initials and looks like furniture.`, `C and S drawn as a chest of drawers, in one stroke.`, `A full system: 4 logo versions, palette and pattern.`],
  'education-launch':            [`Launch an online learning platform for a business school.`, `Identity design plus the full launch kit.`, `Stories, a carousel, offer pieces and banners.`],
  'psychology-instagram':          [`A psychologist's whole Instagram presence.`, `Strategy, copy, design and the photo shoot.`, `A calm, recognizable feed system.`],
  'fitness-carousels':           [`Educational content for an indoor-cycling studio.`, `Copy and design that turn neuroscience into reasons to ride.`, `Carousels that sell classes, not discounts.`],
  decks:            [`Workshop and sales decks that people can follow.`, `Master layouts, slide grid and type system for each brand.`, `Decks the client's team can keep editing.`],
  ebooks:           [`Three lead-magnet guides for a business school.`, `Covers, grid, tables and chapter openers in InDesign.`, `One recognizable series, easy to scan on screen.`],
  'housewares-catalog':              [`A new housewares brand: 600+ imported products to launch in about three months.`, `Product photos, the 124-page catalog, social posts and the online store.`, `One photo library used across catalog, store and social.`],
  'real-estate-sales-book':            [`Brand and sales book for a new residential building.`, `A logo with a pulse line and 26 A3 pages.`, `Used digitally and printed for the sales stand.`],
  'chocolate-catalog':             [`An Easter catalog where each product keeps its own look.`, `Layout, art direction and compositing.`, `23 pages that still read as one brand.`]
};

/* Old links: home hash ids and more-work ids that changed */
var OLD_IDS = { 'cerejeira-amazon': 'amazon-listing', 'pompeia': 'holiday-emails', 'gang': 'email-ab-testing', 'equilibrio': 'skincare-launch', 'cerejeira': 'amazon-listing', 'product-page-ads': 'amazon-listing', 'cris': 'womens-health-brand', 'cavagnolli': 'furniture-brand', 'arete': 'education-launch', 'beatriz': 'psychology-instagram', 'sweloo': 'fitness-carousels', 'yoi': 'housewares-catalog', 'pulse': 'real-estate-sales-book', 'xoks': 'chocolate-catalog', 'ou-baskets': 'housewares-ads', 'ou-bath': 'housewares-ads', 'ou-freshlock': 'housewares-ads', 'ecommerce': 'ecommerce-ux' };

function findWork(id){ id = OLD_IDS[id] || id; for (var i = 0; i < WORK.length; i++) if (WORK[i].id === id) return WORK[i]; return null; }
/* When each project was made (YYYY-MM): lists always show the most recent first */
var DATES = {
  'skincare-launch': '2026-11', 'amazon-listing': '2026-11', 'ai-scenes': '2026-11',
  'decks': '2026-09', 'ebooks': '2026-08', 'psychology-instagram': '2026-07', 'fitness-carousels': '2026-06',
  'sale': '2026-05', 'jogger': '2026-05', 'crewneck': '2026-04', 'winter': '2026-04', 'carperfume': '2026-03', 'housewares-ads': '2026-03',
  'womens-health-brand': '2026-02', 'education-launch': '2026-01',
  'email-ab-testing': '2025-03', 'holiday-emails': '2024-12',
  'furniture-brand': '2023-06', 'real-estate-sales-book': '2022-09', 'chocolate-catalog': '2022-03',
  'ecommerce-ux': '2021-01', 'housewares-catalog': '2020-06'
};
WORK.forEach(function(w, i){ w.date = w.date || DATES[w.id] || '2000-01'; w._i = i; });
WORK.sort(function(a, b){ return a.date < b.date ? 1 : a.date > b.date ? -1 : a._i - b._i; });
function workIn(svc){ return WORK.filter(function(w){ return w.svc.indexOf(svc) > -1; }); }
function caseUrl(w, svc){ return '/cases/' + w.id + (svc ? '?from=' + svc : ''); } /* always opens at the top of the case */
