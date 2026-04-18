require('dotenv').config();
const mongoose = require('mongoose');
const Product    = require('./models/Product');
const Review     = require('./models/Review');
const HeroBanner = require('./models/HeroBanner');
const Family     = require('./models/Family');
const Journal    = require('./models/Journal');
const Newsletter = require('./models/Newsletter');

const UNSPLASH = {
  perfume1:  'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&q=80',
  perfume2:  'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=600&q=80',
  perfume3:  'https://images.unsplash.com/photo-1619994403073-2cec844b8e63?w=600&q=80',
  perfume4:  'https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=600&q=80',
  perfume5:  'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=600&q=80',
  perfume6:  'https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=600&q=80',
  perfume7:  'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=600&q=80',
  perfume8:  'https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=600&q=80',
  hero:      'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=1440&q=80',
  floral:    'https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=600&q=80',
  woody:     'https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&q=80',
  amber:     'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80',
  citrus:    'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600&q=80',
  gourmand:  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
  leather:   'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80',
  journal1:  'https://images.unsplash.com/photo-1529778873920-4da4926a72c2?w=800&q=80',
  journal2:  'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800&q=80',
  journal3:  'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?w=800&q=80',
};

const products = [
  {
    slug: 'ombre-17',
    name: 'Ombré 17',
    family: 'woody',
    mood: 'Amber',
    eyebrow: 'WOODY · AMBER',
    shortDesc: 'Cedarwood, saffron, vanilla',
    description: 'A deep, resinous composition that moves from bright saffron into warm cedarwood, settling on a bed of Madagascan vanilla and vetiver. Worn best after dark.',
    longDescription: 'Ombré 17 began as an experiment in gradient — seventeen attempts to find the exact moment where saffron yields to cedar. The result is a fragrance that shifts on the skin across hours: bright and almost savoury at first breath, then warm, then quietly sweet at the dry-down. It is named for the number, not the colour. Eau de Parfum, 15% concentration. Eight-week rest.',
    howToWear: 'Apply to pulse points — wrists, neck, behind the ears. On warm skin the saffron opens immediately; in cooler weather the cedar takes the lead. A single application lasts 8–10 hours.',
    ingredients: ['Alcohol Denat.', 'Aqua', 'Parfum', 'Crocus Sativus Extract', 'Cedrus Atlantica Bark Oil', 'Vanilla Planifolia Extract', 'Vetiveria Zizanoides Root Oil', 'Benzyl Benzoate', 'Linalool', 'Limonene'],
    sustainability: 'Refillable flacon. All ingredients ethically sourced. FSC-certified outer packaging. Carbon offset shipping on all orders.',
    shipping: 'Complimentary standard shipping on orders over $150. Express 2-day available at checkout. Free returns within 30 days.',
    priceBySize: { '10ml': 48, '50ml': 185, '100ml': 285 },
    sizes: ['10ml', '50ml', '100ml'],
    gallery: [UNSPLASH.perfume1, UNSPLASH.perfume2, UNSPLASH.perfume3, UNSPLASH.perfume4, UNSPLASH.perfume5],
    composer: 'A. Rochas',
    year: 2024,
    notes: {
      top:   ['Saffron', 'Cardamom', 'Black Pepper'],
      heart: ['Cedarwood', 'Iris', 'Vetiver'],
      base:  ['Vanilla', 'Amber', 'Musk'],
    },
    rating: 4.7,
    reviewCount: 248,
  },
  {
    slug: 'neroli-blanc',
    name: 'Neroli Blanc',
    family: 'floral',
    mood: 'Citrus',
    eyebrow: 'FLORAL · CITRUS',
    shortDesc: 'Neroli, white tea, musks',
    description: 'A bright, clean floral that opens with Tunisian neroli and settles into white tea and skin musks — effortless from morning to dusk.',
    longDescription: 'Neroli Blanc was composed to capture that specific mid-morning quality of light in the south of France — pale, warm, generous. We source our neroli from a single cooperative in Nabeul, Tunisia, distilled in copper alembics every spring. It is paired with white tea, which adds a gentle astringency, and a bed of musks that lets the neroli read as skin rather than perfume. Minimal in the best possible way.',
    howToWear: 'Ideal for layering — wear alone or beneath richer woody scents. Generous on the décolletage. Re-apply midday for a freshness boost.',
    ingredients: ['Alcohol Denat.', 'Aqua', 'Parfum', 'Citrus Aurantium Amara Flower Oil', 'Camellia Sinensis Leaf Extract', 'Iso E Super', 'Galaxolide', 'Linalool', 'Citronellol', 'Geraniol'],
    sustainability: 'Refillable flacon. Neroli sourced from fair-trade cooperative. Recycled glass cap.',
    shipping: 'Complimentary standard shipping on orders over $150. Express 2-day available at checkout. Free returns within 30 days.',
    priceBySize: { '10ml': 45, '50ml': 175, '100ml': 270 },
    sizes: ['10ml', '50ml', '100ml'],
    gallery: [UNSPLASH.perfume2, UNSPLASH.perfume3, UNSPLASH.perfume4, UNSPLASH.perfume5, UNSPLASH.perfume1],
    composer: 'I. Gelas',
    year: 2023,
    notes: {
      top:   ['Neroli', 'Bergamot', 'Petitgrain'],
      heart: ['White Tea', 'Jasmine Sambac', 'Rose Water'],
      base:  ['Musks', 'Cedarwood', 'Ambrette'],
    },
    rating: 4.5,
    reviewCount: 192,
  },
  {
    slug: 'bergamot-noir',
    name: 'Bergamot Noir',
    family: 'citrus',
    mood: 'Woody',
    eyebrow: 'CITRUS · WOODY',
    shortDesc: 'Bergamot, vetiver, smoke',
    description: 'Bergamot taken dark — a smoked citrus built around Calabrian bergamot, vetiver, and a whisper of birch tar. Unexpected; unforgettable.',
    longDescription: 'Bergamot is everyone\'s easy opening note — Bergamot Noir asks what happens when you push it somewhere difficult. We cold-pressed our Calabrian bergamot and then introduced a trace of birch tar, which gives the first spray a moment of shock before resolving into deep vetiver and a faint smokiness. A citrus fragrance for people who think they don\'t like citrus fragrances.',
    howToWear: 'Best on chest or upper arm. The smoke disappears quickly on skin; the citrus and vetiver remain for hours. Pair with leather for a full tobacco-like effect.',
    ingredients: ['Alcohol Denat.', 'Aqua', 'Parfum', 'Citrus Bergamia Peel Oil', 'Vetiveria Zizanoides Root Oil', 'Betula Alba Tar Oil', 'Guaiacwood Oil', 'Coumarin', 'Limonene', 'Linalool'],
    sustainability: 'Refillable flacon. Bergamot certified by Consortium del Bergamotto di Reggio Calabria.',
    shipping: 'Complimentary standard shipping on orders over $150. Express 2-day available at checkout. Free returns within 30 days.',
    priceBySize: { '10ml': 46, '50ml': 165, '100ml': 255 },
    sizes: ['10ml', '50ml', '100ml'],
    gallery: [UNSPLASH.perfume3, UNSPLASH.perfume4, UNSPLASH.perfume5, UNSPLASH.perfume1, UNSPLASH.perfume2],
    composer: 'L. Moreau',
    year: 2024,
    notes: {
      top:   ['Bergamot', 'Lemon', 'Birch Tar'],
      heart: ['Vetiver', 'Guaiacwood', 'Cypress'],
      base:  ['Smoke', 'Coumarin', 'Oakmoss'],
    },
    rating: 4.6,
    reviewCount: 134,
  },
  {
    slug: 'miel-de-cedre',
    name: 'Miel de Cèdre',
    family: 'amber',
    mood: 'Gourmand',
    eyebrow: 'AMBER · GOURMAND',
    shortDesc: 'Honey, cedar, beeswax',
    description: 'Warm and unapologetically rich — raw honey, cedarwood, and beeswax layered over a dark amber base. Comfort in a bottle.',
    longDescription: 'Miel de Cèdre translates literally as "cedar honey" — and that is precisely what it smells like. We use a natural beeswax absolute that contributes a slight waxy depth to the honey heart, while Lebanese cedarwood keeps the composition from reading as sweet. The amber base adds warmth without heaviness. This is a fragrance for the coldest months, for fireside evenings, for long coats and quiet rooms.',
    howToWear: 'A little goes a long way — one or two sprays is sufficient. Apply to the wrist and let the honey open naturally with body heat.',
    ingredients: ['Alcohol Denat.', 'Aqua', 'Parfum', 'Mel Extract (Beeswax Absolute)', 'Cedrus Libani Wood Oil', 'Benzoin Resinoid', 'Labdanum Absolute', 'Coumarin', 'Benzyl Benzoate', 'Eugenol'],
    sustainability: 'Refillable flacon. Beeswax sourced from traceable apiaries. No synthetic musks.',
    shipping: 'Complimentary standard shipping on orders over $150. Express 2-day available at checkout. Free returns within 30 days.',
    priceBySize: { '10ml': 52, '50ml': 195, '100ml': 295 },
    sizes: ['10ml', '50ml', '100ml'],
    gallery: [UNSPLASH.perfume4, UNSPLASH.perfume5, UNSPLASH.perfume1, UNSPLASH.perfume2, UNSPLASH.perfume3],
    composer: 'A. Rochas',
    year: 2023,
    notes: {
      top:   ['Honey', 'Saffron', 'Cardamom'],
      heart: ['Beeswax', 'Cedarwood', 'Rose'],
      base:  ['Amber', 'Benzoin', 'Labdanum'],
    },
    rating: 4.8,
    reviewCount: 317,
  },
  {
    slug: 'vetiver-noir',
    name: 'Vetiver Noir',
    family: 'leather',
    mood: 'Woody',
    eyebrow: 'LEATHER · WOODY',
    shortDesc: 'Vetiver, birch, dark woods',
    description: 'Raw and grounding — Haitian vetiver cut with birch and dark woods. Clean enough for the office; interesting enough for everywhere else.',
    longDescription: 'Vetiver Noir starts with a premise: what if vetiver were allowed to be itself? No citrus to brighten it, no musk to smooth it — just root, earth, and a birch leather accord that mirrors the smokiness already present in the plant. The dark woods base deepens as the day progresses. It reads differently on every person who wears it, which is exactly the point.',
    howToWear: 'Apply to chest or behind the neck. The vetiver root opens slowly — give it five minutes before judging. Long sillage.',
    ingredients: ['Alcohol Denat.', 'Aqua', 'Parfum', 'Vetiveria Zizanoides Root Oil', 'Betula Alba Tar Oil', 'Patchouli Oil', 'Santalum Album Wood Oil', 'Birch Tar', 'Coumarin', 'Linalool'],
    sustainability: 'Refillable flacon. Vetiver sourced from Mananara cooperative, Madagascar. Fair-trade certified.',
    shipping: 'Complimentary standard shipping on orders over $150. Express 2-day available at checkout. Free returns within 30 days.',
    priceBySize: { '10ml': 50, '50ml': 210, '100ml': 320 },
    sizes: ['10ml', '50ml', '100ml'],
    gallery: [UNSPLASH.perfume5, UNSPLASH.perfume1, UNSPLASH.perfume2, UNSPLASH.perfume3, UNSPLASH.perfume4],
    composer: 'L. Moreau',
    year: 2024,
    notes: {
      top:   ['Vetiver', 'Birch', 'Black Pepper'],
      heart: ['Patchouli', 'Leather', 'Smoky Woods'],
      base:  ['Sandalwood', 'Oud', 'Dark Amber'],
    },
    rating: 4.4,
    reviewCount: 98,
  },
];

const reviewTemplates = [
  { rating: 5, title: 'My winter signature', body: 'I have been searching for a fragrance like this for years. Warm, complex, and completely unlike anything else in my collection. The dry-down is extraordinary.', size: '50ml' },
  { rating: 5, title: 'Gorgeous, just wish it lasted longer', body: 'The opening is stunning — exactly what the description promises. I do find myself reaching for a second spray around midday, but the quality is undeniable.', size: '100ml' },
  { rating: 4, title: 'Almost bought me the full bottle', body: 'Started with the 10ml and ordered the 50ml within a week. That should tell you everything. One star off only because of the price point, but you get what you pay for.', size: '10ml' },
  { rating: 5, title: 'Received so many compliments', body: 'Three people asked me what I was wearing in a single afternoon. The sillage is excellent — present but never overwhelming. Will repurchase until they discontinue it.', size: '50ml' },
  { rating: 4, title: 'Unexpected and sophisticated', body: 'I expected this to be more approachable. It is actually quite polarising — I love that about it. Not for everyone, absolutely for me.', size: '50ml' },
  { rating: 5, title: 'A fragrance that tells a story', body: 'What separates Osmé from the rest is the narrative. You can smell the craft here. The eight-week rest philosophy is real — the depth is unlike quick-turn formulations.', size: '100ml' },
  { rating: 3, title: 'Beautiful but fleeting', body: 'The first hour is spectacular. After that it retreats quite close to skin. Worth trying for the opening alone, but I expected more longevity for the price.', size: '50ml' },
  { rating: 5, title: 'A quiet obsession', body: 'I have worn this every day for three weeks. It feels like a second skin — effortless and deeply personal. Nothing flashy, just beautifully crafted.', size: '50ml' },
  { rating: 4, title: 'Distinctive and wearable', body: 'Harder to categorise than most, which I appreciate. Works in every season and on every occasion. The bottle is also beautiful — worth displaying.', size: '100ml' },
  { rating: 5, title: 'Changed my relationship with fragrance', body: 'I used to buy designer. After smelling this I cannot go back. The ingredient quality is apparent immediately. Osmé has a customer for life.', size: '50ml' },
];

const authors = [
  { name: 'Margot Lefèvre', email: 'margot@example.com' },
  { name: 'James Whitfield', email: 'james@example.com' },
  { name: 'Priya Nair', email: 'priya@example.com' },
  { name: 'Thomas König', email: 'thomas@example.com' },
  { name: 'Sofia Andersson', email: 'sofia@example.com' },
  { name: 'Hiroshi Tanaka', email: 'hiroshi@example.com' },
  { name: 'Camille Dubois', email: 'camille@example.com' },
  { name: 'Lena Fischer', email: 'lena@example.com' },
  { name: 'Oliver Bennett', email: 'oliver@example.com' },
  { name: 'Aisha Al-Rashid', email: 'aisha@example.com' },
];

const families = [
  { slug: 'floral',   name: 'Floral',   imageUrl: UNSPLASH.floral,   order: 1 },
  { slug: 'woody',    name: 'Woody',    imageUrl: UNSPLASH.woody,    order: 2 },
  { slug: 'amber',    name: 'Amber',    imageUrl: UNSPLASH.amber,    order: 3 },
  { slug: 'citrus',   name: 'Citrus',   imageUrl: UNSPLASH.citrus,   order: 4 },
  { slug: 'gourmand', name: 'Gourmand', imageUrl: UNSPLASH.gourmand, order: 5 },
  { slug: 'leather',  name: 'Leather',  imageUrl: UNSPLASH.leather,  order: 6 },
];

const journalPosts = [
  {
    slug: 'first-drops-draw-still',
    title: 'First drops draw still',
    eyebrow: 'CRAFT · 4 MIN READ',
    readTime: '4 min',
    imageUrl: UNSPLASH.journal1,
    excerpt: 'How a copper alembic in Grasse became the foundation of our first collection — and why we still use the same distiller, twenty batches later.',
    createdAt: new Date('2026-03-12'),
  },
  {
    slug: 'meet-the-nose',
    title: 'Meet the nose',
    eyebrow: 'PEOPLE · 6 MIN READ',
    readTime: '6 min',
    imageUrl: UNSPLASH.journal2,
    excerpt: 'A conversation with Amélie Rochas, the perfumer behind Ombré 17 and Miel de Cèdre — on patience, failure, and the smell of a room after rain.',
    createdAt: new Date('2026-02-28'),
  },
  {
    slug: 'how-to-layer-scent',
    title: 'How to layer scent',
    eyebrow: 'GUIDE · 3 MIN READ',
    readTime: '3 min',
    imageUrl: UNSPLASH.journal3,
    excerpt: 'Layering is not complicated — it is just chemistry and confidence. We share the combinations our team reaches for, and the ones to avoid.',
    createdAt: new Date('2026-02-10'),
  },
];

const heroBanner = {
  active:   true,
  eyebrow:  'THE AUTUMN EDIT · 2026',
  title:    'Scent, composed\nwith intention.',
  body:     'Small-batch, hand-blended, rested eight weeks before release. Five fragrances from the new collection.',
  imageUrl: UNSPLASH.hero,
  primaryCta:   { label: 'EXPLORE THE EDIT →', href: '/shop' },
  secondaryCta: { label: 'DISCOVERY SET',      href: '/collections/discovery-set' },
};

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');

  await Promise.all([
    Product.deleteMany({}),
    Review.deleteMany({}),
    HeroBanner.deleteMany({}),
    Family.deleteMany({}),
    Journal.deleteMany({}),
    Newsletter.deleteMany({}),
  ]);
  console.log('Cleared existing data');

  const createdProducts = await Product.insertMany(products);
  console.log(`Seeded ${createdProducts.length} products`);

  const reviews = [];
  for (const product of createdProducts) {
    reviewTemplates.forEach((tmpl, i) => {
      reviews.push({
        productId:   product._id,
        productSlug: product.slug,
        rating:      tmpl.rating,
        title:       tmpl.title,
        body:        tmpl.body,
        authorName:  authors[i].name,
        authorEmail: authors[i].email,
        size:        tmpl.size,
        verified:    i % 2 === 0,
        approved:    true,
        createdAt:   new Date(Date.now() - i * 86400000 * 3),
      });
    });
  }
  await Review.insertMany(reviews);
  console.log(`Seeded ${reviews.length} reviews`);

  await HeroBanner.create(heroBanner);
  console.log('Seeded hero banner');

  await Family.insertMany(families);
  console.log('Seeded 6 scent families');

  await Journal.insertMany(journalPosts);
  console.log('Seeded 3 journal posts');

  console.log('\n✓ Database seeded successfully');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
