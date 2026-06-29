import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Product from '@/models/Product';
import PriceEntry from '@/models/PriceEntry';
import ProPlayer from '@/models/ProPlayer';

const products = [
  // ─── BLADES ───────────────────────────────────────────────────────────────
  {
    slug: 'butterfly-viscaria-alc',
    name: 'Butterfly Viscaria ALC',
    category: 'blade',
    brand: 'Butterfly',
    imageUrl: 'https://www.tabletennis11.com/media/catalog/product/b/u/butterfly-viscaria-alc_1.jpg',
    aliases: ['Viscaria', 'Viscaria ALC', 'Butterfly Viscaria'],
    specs: { speed: 9, spin: 8, control: 7, hardness: 'Medium', type: 'Arylate-Carbon' },
    isBestseller: true,
    description: 'Legendary carbon blade trusted by world champions. Arylate-Carbon layers deliver a crisp, precise feel with explosive speed.',
  },
  {
    slug: 'andro-achanta-ci',
    name: 'Andro Achanta CI',
    category: 'blade',
    brand: 'Andro',
    imageUrl: 'https://www.tabletennis11.com/media/catalog/product/a/n/andro-kanter-fo_1.jpg',
    aliases: ['Achanta CI', 'Andro Achanta', 'Achanta Carbon Inner'],
    specs: { speed: 8, spin: 9, control: 8, hardness: 'Medium-Soft', type: 'Inner-Carbon' },
    isBestseller: false,
    description: 'Designed in collaboration with Sharath Kamal. Inner-carbon construction for maximum dwell time and heavy topspin loops.',
  },
  {
    slug: 'dhs-hurricane-long-5',
    name: 'DHS Hurricane Long 5',
    category: 'blade',
    brand: 'DHS',
    imageUrl: 'https://www.tabletennis11.com/media/catalog/product/d/h/dhs-hurricane-long-5_1.jpg',
    aliases: ['Hurricane Long 5', 'DHS HL5', 'Hurricane Long V'],
    specs: { speed: 8, spin: 9, control: 8, hardness: 'Medium', type: '5-ply Wood' },
    isBestseller: true,
    description: 'The choice of Chinese national players. Pure 5-ply all-wood construction for exceptional spin generation and control.',
  },
  {
    slug: 'stiga-cybershape-carbon',
    name: 'Stiga Cybershape Carbon',
    category: 'blade',
    brand: 'Stiga',
    imageUrl: 'https://www.tabletennis11.com/media/catalog/product/s/t/stiga-cybershape-carbon_1.jpg',
    aliases: ['Cybershape', 'Cybershape Carbon', 'Stiga Cybershape'],
    specs: { speed: 9, spin: 9, control: 7, hardness: 'Hard', type: 'Carbon' },
    isBestseller: true,
    description: 'Truls Moregard\'s choice. Hexagonal shape provides 5% larger hitting surface and sweet spot closer to the table.',
  },
  {
    slug: 'butterfly-fan-zhendong-alc',
    name: 'Butterfly Fan Zhendong ALC',
    category: 'blade',
    brand: 'Butterfly',
    imageUrl: 'https://www.tabletennis11.com/media/catalog/product/b/u/butterfly-fan-zhendong-alc-1_1.jpg',
    aliases: ['FZD ALC', 'Fan Zhendong ALC', 'Butterfly FZD'],
    specs: { speed: 9, spin: 8, control: 7, hardness: 'Medium', type: 'Arylate-Carbon' },
    isBestseller: true,
    description: 'Co-designed by the world champion himself. Provides high stability, speed, and crisp touch for aggressive loops.',
  },
  {
    slug: 'dhs-power-g7',
    name: 'DHS Power-G7',
    category: 'blade',
    brand: 'DHS',
    imageUrl: 'https://www.tabletennis11.com/media/catalog/product/d/h/dhs-power-g7_1.jpg',
    aliases: ['Power G7', 'DHS PG7', 'PowerG7'],
    specs: { speed: 7, spin: 8, control: 9, hardness: 'Medium-Soft', type: '7-ply Wood' },
    isBestseller: false,
    description: 'Balanced 7-ply all-wood blade ideal for intermediate players moving to competition. Excellent for spin-heavy loops.',
  },
  {
    slug: 'stiga-infinity-vps-v',
    name: 'Stiga Infinity VPS V',
    category: 'blade',
    brand: 'Stiga',
    imageUrl: 'https://www.tabletennis11.com/media/catalog/product/s/t/stiga-infinity-vps-v-with-diamond-touch_1.jpg',
    aliases: ['Infinity VPS V', 'Stiga Infinity', 'Infinity 5'],
    specs: { speed: 8, spin: 8, control: 8, hardness: 'Medium', type: '5-ply Wood' },
    isBestseller: false,
    description: 'Swedish craftsmanship with Visual Performance System. Balanced all-round offensive blade for consistent play.',
  },
  // ─── RUBBERS ─────────────────────────────────────────────────────────────
  {
    slug: 'butterfly-dignics-05',
    name: 'Butterfly Dignics 05',
    category: 'rubber',
    brand: 'Butterfly',
    imageUrl: 'https://www.tabletennis11.com/media/catalog/product/b/u/butterfly-dignics-05_1.jpg',
    aliases: ['Dignics 05', 'D05', 'Dignics05'],
    specs: { speed: 10, spin: 10, control: 6, hardness: 'Hard (40-45°)', type: 'Spring Sponge Inverted' },
    isBestseller: true,
    description: 'Top-of-the-line rubber for elite attackers. Butterfly\'s flagship rubber with Spring Sponge X technology.',
  },
  {
    slug: 'nittaku-fastarc-g1',
    name: 'Nittaku Fastarc G-1',
    category: 'rubber',
    brand: 'Nittaku',
    imageUrl: 'https://www.tabletennis11.com/media/catalog/product/n/i/nittaku-fastarc-g-1_1.jpg',
    aliases: ['Fastarc G1', 'Fastarc G-1', 'Nittaku G1'],
    specs: { speed: 9, spin: 9, control: 8, hardness: 'Medium-Hard (45°)', type: 'Tensor Inverted' },
    isBestseller: true,
    description: 'Top-selling Japanese tensor rubber. Perfect balance of speed, spin, and control for advanced players.',
  },
  {
    slug: 'dhs-hurricane-3-neo',
    name: 'DHS Hurricane 3 Neo',
    category: 'rubber',
    brand: 'DHS',
    imageUrl: 'https://www.tabletennis11.com/media/catalog/product/d/h/dhs-neo-hurricane-3_1.jpg',
    aliases: ['Hurricane 3 Neo', 'H3 Neo', 'DHS Neo H3', 'Hurricane III Neo'],
    specs: { speed: 8, spin: 10, control: 8, hardness: 'Hard (39-41°)', type: 'Chinese Tacky Inverted' },
    isBestseller: true,
    description: 'Bestselling Chinese tacky rubber. Pre-glued with specialized sponge booster for ultimate spin and counter-loop accuracy.',
  },
  {
    slug: 'andro-rasanter-r47',
    name: 'Andro Rasanter R47',
    category: 'rubber',
    brand: 'Andro',
    imageUrl: 'https://www.tabletennis11.com/media/catalog/product/a/n/andro-rasanter-r47_1.jpg',
    aliases: ['Rasanter R47', 'R47', 'Andro R47'],
    specs: { speed: 9, spin: 9, control: 7, hardness: 'Medium-Hard (47°)', type: 'Tensor Inverted' },
    isBestseller: true,
    description: 'Extremely popular German tensor. Gives maximum acceleration and rotation on attacking strokes.',
  },
  {
    slug: 'butterfly-tenergy-05',
    name: 'Butterfly Tenergy 05',
    category: 'rubber',
    brand: 'Butterfly',
    imageUrl: 'https://www.tabletennis11.com/media/catalog/product/b/u/butterfly-tenergy-05_1.jpg',
    aliases: ['Tenergy 05', 'T05', 'Tenergy05'],
    specs: { speed: 9, spin: 10, control: 7, hardness: 'Medium (36°)', type: 'Spring Sponge Inverted' },
    isBestseller: true,
    description: 'The benchmark of professional table tennis rubbers since 2008. Unparalleled loop performance and touch control.',
  },
  {
    slug: 'andro-rasanter-r53',
    name: 'Andro Rasanter R53',
    category: 'rubber',
    brand: 'Andro',
    imageUrl: 'https://www.tabletennis11.com/media/catalog/product/a/n/andro-rasanter-r53_1.jpg',
    aliases: ['Rasanter R53', 'Rasanter 53', 'R53'],
    specs: { speed: 9, spin: 10, control: 7, hardness: 'Hard (53°)', type: 'Tensor Inverted' },
    isBestseller: false,
    description: 'Maximum spin tensor rubber for explosive mid-distance looping. Sharath Kamal\'s weapon of choice on both wings.',
  },
  {
    slug: 'dhs-hurricane-3',
    name: 'DHS Hurricane 3',
    category: 'rubber',
    brand: 'DHS',
    imageUrl: 'https://www.tabletennis11.com/media/catalog/product/d/h/dhs-hurricane-3_1.jpg',
    aliases: ['Hurricane 3', 'H3', 'DHS H3', 'Hurricane III'],
    specs: { speed: 8, spin: 10, control: 8, hardness: 'Hard (40°)', type: 'Chinese Inverted' },
    isBestseller: false,
    description: 'The legendary Chinese rubber. Exceptional spin generation, preferred by Chinese national team players.',
  },
  {
    slug: 'tibhar-grass-dtecs-ox',
    name: 'Tibhar Grass D.Tecs OX',
    category: 'rubber',
    brand: 'Tibhar',
    imageUrl: 'https://www.tabletennis11.com/media/catalog/product/t/i/tibhar-grass-d-tecs_1.jpg',
    aliases: ['Grass DTecs', 'Grass D Tecs', 'Tibhar Grass OX'],
    specs: { speed: 5, spin: 6, control: 9, hardness: 'OX (No Sponge)', type: 'Long Pimples' },
    isBestseller: false,
    description: 'Manika Batra\'s signature backhand weapon. Long pimples with no sponge for deceptive spin reversal and disruption.',
  },
  {
    slug: 'butterfly-rozena',
    name: 'Butterfly Rozena',
    category: 'rubber',
    brand: 'Butterfly',
    imageUrl: 'https://www.tabletennis11.com/media/catalog/product/b/u/butterfly-rozena_1.jpg',
    aliases: ['Rozena', 'Butterfly Rozena'],
    specs: { speed: 8, spin: 9, control: 9, hardness: 'Medium (35-40°)', type: 'Spring Sponge Inverted' },
    isBestseller: true,
    description: 'Best entry point to Butterfly\'s Spring Sponge technology. Ideal for intermediate players wanting premium feel.',
  },
  {
    slug: 'xiom-omega-vii-europe',
    name: 'Xiom Omega VII Europe',
    category: 'rubber',
    brand: 'Xiom',
    imageUrl: 'https://www.tabletennis11.com/media/catalog/product/x/i/xiom-omega-vii-europe_1.jpg',
    aliases: ['Omega 7 Europe', 'Omega VII Euro', 'Xiom Omega 7'],
    specs: { speed: 9, spin: 9, control: 8, hardness: 'Medium (47.5°)', type: 'Tensor Inverted' },
    isBestseller: false,
    description: 'European-style tensor rubber with excellent arc and loop consistency. Great for all-round offensive players.',
  },
  {
    slug: 'yasaka-rakza-7',
    name: 'Yasaka Rakza 7',
    category: 'rubber',
    brand: 'Yasaka',
    imageUrl: 'https://www.tabletennis11.com/media/catalog/product/y/a/yasaka-rakza-7_1.jpg',
    aliases: ['Rakza 7', 'MX-P', 'Yasaka Rakza7'],
    specs: { speed: 9, spin: 9, control: 8, hardness: 'Medium-Hard (47°)', type: 'Tensor Inverted' },
    isBestseller: true,
    description: 'Sathiyan\'s choice. High-energy tensor rubber with excellent speed-spin combination for modern attackers.',
  },
  {
    slug: 'xiom-vega-intro',
    name: 'Xiom Vega Intro',
    category: 'rubber',
    brand: 'Xiom',
    imageUrl: 'https://www.tabletennis11.com/media/catalog/product/x/i/xiom-vega-intro_1.jpg',
    aliases: ['Vega Intro', 'Vega Intro Xiom'],
    specs: { speed: 7, spin: 8, control: 9, hardness: 'Medium (42.5°)', type: 'Tensor Inverted' },
    isBestseller: false,
    description: 'Best budget tensor rubber for beginners to intermediate players. Excellent control with good speed and spin.',
  },
  {
    slug: 'dr-neubauer-killer-pro',
    name: 'Dr. Neubauer Killer Pro',
    category: 'rubber',
    brand: 'Dr. Neubauer',
    imageUrl: 'https://www.tabletennis11.com/media/catalog/product/d/r/dr-neubauer-killer-pro_1.jpg',
    aliases: ['Killer Pro', 'Dr Neubauer Killer', 'Neubauer Killer Pro'],
    specs: { speed: 6, spin: 7, control: 9, hardness: 'Medium OX', type: 'Short Pimples' },
    isBestseller: false,
    description: 'Tactical short pimple rubber for deceptive backhand play. Used by Indian women\'s players for disruption.',
  },
];

// Seed price map per product
const priceMap: Record<string, Array<{ store: 'topspin' | 'tt-empire' | 'tt-lover' | 'wott'; price: number; inStock: boolean }>> = {
  'butterfly-viscaria-alc':     [{ store: 'topspin', price: 18500, inStock: true }, { store: 'tt-empire', price: 19200, inStock: true }, { store: 'tt-lover', price: 18800, inStock: false }, { store: 'wott', price: 19500, inStock: true }],
  'andro-achanta-ci':         [{ store: 'topspin', price: 12500, inStock: true }, { store: 'tt-empire', price: 13000, inStock: true }, { store: 'tt-lover', price: 12700, inStock: true }, { store: 'wott', price: 13200, inStock: false }],
  'dhs-hurricane-long-5':     [{ store: 'topspin', price: 7800, inStock: true }, { store: 'tt-empire', price: 8100, inStock: true }, { store: 'tt-lover', price: 7950, inStock: true }, { store: 'wott', price: 8200, inStock: true }],
  'stiga-cybershape-carbon':  [{ store: 'topspin', price: 14800, inStock: true }, { store: 'tt-empire', price: 15200, inStock: true }, { store: 'tt-lover', price: 14900, inStock: true }, { store: 'wott', price: 15500, inStock: true }],
  'butterfly-fan-zhendong-alc':[{ store: 'topspin', price: 19800, inStock: true }, { store: 'tt-empire', price: 20200, inStock: true }, { store: 'tt-lover', price: 19900, inStock: true }, { store: 'wott', price: 20500, inStock: true }],
  'dhs-power-g7':             [{ store: 'topspin', price: 5200, inStock: true }, { store: 'tt-empire', price: 5500, inStock: true }, { store: 'tt-lover', price: 5300, inStock: true }, { store: 'wott', price: 5400, inStock: false }],
  'stiga-infinity-vps-v':     [{ store: 'topspin', price: 9800, inStock: true }, { store: 'tt-empire', price: 10200, inStock: false }, { store: 'tt-lover', price: 9950, inStock: true }, { store: 'wott', price: 10500, inStock: true }],
  'butterfly-dignics-05':     [{ store: 'topspin', price: 5800, inStock: true }, { store: 'tt-empire', price: 6000, inStock: false }, { store: 'tt-lover', price: 5900, inStock: true }, { store: 'wott', price: 6100, inStock: true }],
  'nittaku-fastarc-g1':       [{ store: 'topspin', price: 3200, inStock: true }, { store: 'tt-empire', price: 3350, inStock: true }, { store: 'tt-lover', price: 3250, inStock: false }, { store: 'wott', price: 3400, inStock: true }],
  'dhs-hurricane-3-neo':      [{ store: 'topspin', price: 2400, inStock: true }, { store: 'tt-empire', price: 2600, inStock: true }, { store: 'tt-lover', price: 2500, inStock: true }, { store: 'wott', price: 2700, inStock: true }],
  'andro-rasanter-r47':       [{ store: 'topspin', price: 3300, inStock: true }, { store: 'tt-empire', price: 3450, inStock: true }, { store: 'tt-lover', price: 3400, inStock: true }, { store: 'wott', price: 3500, inStock: true }],
  'butterfly-tenergy-05':     [{ store: 'topspin', price: 5400, inStock: true }, { store: 'tt-empire', price: 5650, inStock: true }, { store: 'tt-lover', price: 5500, inStock: true }, { store: 'wott', price: 5700, inStock: true }],
  'andro-rasanter-r53':       [{ store: 'topspin', price: 3400, inStock: true }, { store: 'tt-empire', price: 3550, inStock: true }, { store: 'tt-lover', price: 3450, inStock: true }, { store: 'wott', price: 3600, inStock: true }],
  'dhs-hurricane-3':          [{ store: 'topspin', price: 1800, inStock: true }, { store: 'tt-empire', price: 1950, inStock: true }, { store: 'tt-lover', price: 1850, inStock: true }, { store: 'wott', price: 2000, inStock: true }],
  'tibhar-grass-dtecs-ox':    [{ store: 'topspin', price: 2200, inStock: true }, { store: 'tt-empire', price: 2350, inStock: false }, { store: 'tt-lover', price: 2250, inStock: true }, { store: 'wott', price: 2400, inStock: true }],
  'butterfly-rozena':         [{ store: 'topspin', price: 2800, inStock: true }, { store: 'tt-empire', price: 2950, inStock: true }, { store: 'tt-lover', price: 2850, inStock: true }, { store: 'wott', price: 3000, inStock: false }],
  'xiom-omega-vii-europe':    [{ store: 'topspin', price: 3100, inStock: true }, { store: 'tt-empire', price: 3250, inStock: true }, { store: 'tt-lover', price: 3150, inStock: true }, { store: 'wott', price: 3300, inStock: true }],
  'yasaka-rakza-7':           [{ store: 'topspin', price: 2900, inStock: true }, { store: 'tt-empire', price: 3050, inStock: true }, { store: 'tt-lover', price: 2950, inStock: false }, { store: 'wott', price: 3100, inStock: true }],
  'xiom-vega-intro':          [{ store: 'topspin', price: 1500, inStock: true }, { store: 'tt-empire', price: 1600, inStock: true }, { store: 'tt-lover', price: 1550, inStock: true }, { store: 'wott', price: 1650, inStock: true }],
  'dr-neubauer-killer-pro':   [{ store: 'topspin', price: 2100, inStock: false }, { store: 'tt-empire', price: 2200, inStock: true }, { store: 'tt-lover', price: 2150, inStock: true }, { store: 'wott', price: 2300, inStock: true }],
};

const storeDetails: Record<string, { storeName: string; storeUrl: string; buyUrlTemplate: string }> = {
  topspin:    { storeName: 'Topspin.in', storeUrl: 'https://topspin.in', buyUrlTemplate: 'https://topspin.in/search?q=' },
  'tt-empire':{ storeName: 'TT Empire', storeUrl: 'https://tabletennisempire.com', buyUrlTemplate: 'https://tabletennisempire.com/search?q=' },
  'tt-lover': { storeName: 'Table Tennis Lover', storeUrl: 'https://tabletennislover.com', buyUrlTemplate: 'https://tabletennislover.com/search?q=' },
  wott:       { storeName: 'World of TT', storeUrl: 'https://worldoftabletennis.com', buyUrlTemplate: 'https://worldoftabletennis.com/search?q=' },
};

export async function GET() {
  return handleSeed();
}

export async function POST() {
  return handleSeed();
}

async function handleSeed() {
  try {
    await dbConnect();

    // 1. Seed products
    const productDocs: Record<string, string> = {};
    for (const product of products) {
      const doc = await Product.findOneAndUpdate(
        { slug: product.slug },
        { $set: product },
        { upsert: true, new: true }
      );
      productDocs[product.slug] = doc._id.toString();
    }

    // 2. Seed price entries
    let priceCount = 0;
    for (const [slug, prices] of Object.entries(priceMap)) {
      const productId = productDocs[slug];
      if (!productId) continue;
      for (const entry of prices) {
        const storeInfo = storeDetails[entry.store];
        const productName = products.find((p) => p.slug === slug)?.name ?? slug;
        await PriceEntry.findOneAndUpdate(
          { productId, store: entry.store },
          {
            $set: {
              productId,
              store: entry.store,
              storeName: storeInfo.storeName,
              storeUrl: storeInfo.storeUrl,
              price: entry.price,
              currency: 'INR',
              inStock: entry.inStock,
              buyUrl: storeInfo.buyUrlTemplate + encodeURIComponent(productName),
              scrapedAt: new Date(),
            },
          },
          { upsert: true, new: true }
        );
        priceCount++;
      }
    }

    // 3. Seed pro players (WTT Top 25 Popular Champions + Indian Champions)
    const players = [
      {
        name: 'Wang Chuqin',
        slug: 'wang-chuqin',
        country: 'China',
        imageUrl: 'https://results.ittf.link/images/headshots/player_121404.png',
        ranking: 1,
        bladeSlug: 'butterfly-viscaria-alc',
        forehandSlug: 'butterfly-dignics-05',
        backhandSlug: 'butterfly-dignics-05',
        bio: 'WTT World No.1 and the dominant force in modern table tennis. Known for his lightning-fast double-wing loops.',
        playStyle: 'Offensive Attacker — close to table, fast wrist actions and heavy counters',
        achievements: ['World No. 1', 'World Championships Gold 2023', 'WTT Cup Finals Winner'],
      },
      {
        name: 'Sun Yingsha',
        slug: 'sun-yingsha',
        country: 'China',
        imageUrl: 'https://results.ittf.link/images/headshots/player_124119.png',
        ranking: 1,
        bladeSlug: 'dhs-hurricane-long-5',
        forehandSlug: 'dhs-hurricane-3-neo',
        backhandSlug: 'butterfly-tenergy-05',
        bio: 'WTT Women\'s World No.1. Renowned for her incredible baseline footwork and unmatched consistency.',
        playStyle: 'All-round Attacker — powerful forehand loops and highly secure backhand blocks',
        achievements: ['Olympic Gold Medalist', 'World Champion 2023', 'WTT WTT Champions Winner'],
      },
      {
        name: 'Truls Moregard',
        slug: 'truls-moregard',
        country: 'Sweden',
        imageUrl: 'https://results.ittf.link/images/headshots/player_118021.png',
        ranking: 3,
        bladeSlug: 'stiga-cybershape-carbon',
        forehandSlug: 'nittaku-fastarc-g1',
        backhandSlug: 'nittaku-fastarc-g1',
        bio: 'Olympic Silver Medalist 2024 and Swedish sensation. Known for his unique hexagonal Cybershape racket and trick shots.',
        playStyle: 'Creative Attacker — uses punch blocks, chop blocks, and extreme angles',
        achievements: ['Olympic Silver 2024', 'World Championships Finalist 2021', 'Europe Top 16 Winner'],
      },
      {
        name: 'Felix Lebrun',
        slug: 'felix-lebrun',
        country: 'France',
        imageUrl: 'https://results.ittf.link/images/headshots/player_135012.png',
        ranking: 4,
        bladeSlug: 'butterfly-viscaria-alc',
        forehandSlug: 'butterfly-dignics-05',
        backhandSlug: 'butterfly-tenergy-05',
        bio: 'The teenage sensation from France. Olympic Bronze Medalist 2024. The most famous penholder player in the modern era.',
        playStyle: 'Penhold Traditional — rapid block and drive close to the table',
        achievements: ['Olympic Bronze 2024', 'European Games Champion 2023', 'WTT Star Contender Winner'],
      },
      {
        name: 'Tomokazu Harimoto',
        slug: 'tomokazu-harimoto',
        country: 'Japan',
        imageUrl: 'https://results.ittf.link/images/headshots/player_123605.png',
        ranking: 2,
        bladeSlug: 'butterfly-viscaria-alc',
        forehandSlug: 'butterfly-tenergy-05',
        backhandSlug: 'butterfly-dignics-05',
        bio: 'Japan\'s top attacker and WTT top-tier contender. Known for his fiery passion and vocal shouts of victory.',
        playStyle: 'Aggressive Backhand Looper — plays close to table, ultra-fast counters',
        achievements: ['World Cup Silver Medalist', 'Asian Cup Champion', 'WTT Champions Winner'],
      },
      {
        name: 'Shin Yu-bin',
        slug: 'shin-yubin',
        country: 'South Korea',
        imageUrl: 'https://results.ittf.link/images/headshots/player_123512.png',
        ranking: 10,
        bladeSlug: 'butterfly-viscaria-alc',
        forehandSlug: 'butterfly-tenergy-05',
        backhandSlug: 'butterfly-tenergy-05',
        bio: 'South Korea\'s golden girl and doubles champion. Extremely popular worldwide for her clean offensive style.',
        playStyle: 'Controlled Attacker — focuses on ball placement and consistent loop rallies',
        achievements: ['Olympic Bronze (Doubles) 2024', 'Asian Games Gold 2023', 'WTT Contender Winner'],
      },
      {
        name: 'Achanta Sharath Kamal',
        slug: 'sharath-kamal',
        country: 'India',
        imageUrl: 'https://results.ittf.link/images/headshots/player_104323.png',
        ranking: 45,
        bladeSlug: 'andro-achanta-ci',
        forehandSlug: 'andro-rasanter-r53',
        backhandSlug: 'andro-rasanter-r53',
        bio: "India's greatest table tennis player and living legend. Multiple Commonwealth Games gold medalist and Khel Ratna awardee.",
        playStyle: 'Aggressive Looper — close to mid-distance, heavy topspin on both wings',
        achievements: ['6x Commonwealth Games Gold', 'Khel Ratna Awardee', 'Arjuna Award', 'Asian Games Medalist'],
      },
      {
        name: 'Manika Batra',
        slug: 'manika-batra',
        country: 'India',
        imageUrl: 'https://results.ittf.link/images/headshots/player_118742.png',
        ranking: 28,
        bladeSlug: 'butterfly-viscaria-alc',
        forehandSlug: 'butterfly-dignics-05',
        backhandSlug: 'tibhar-grass-dtecs-ox',
        bio: "India's top women's player and long pimple specialist. Won India's first Commonwealth Games singles gold in table tennis.",
        playStyle: 'Disruptive Defender/Attacker — uses long pimples to confuse opponents, twiddles mid-rally',
        achievements: ['CWG Singles Gold 2018', 'Padma Shri', 'Arjuna Award', 'WTT Contender Winner'],
      },
      {
        name: 'Sathiyan Gnanasekaran',
        slug: 'sathiyan-gnanasekaran',
        country: 'India',
        imageUrl: 'https://results.ittf.link/images/headshots/player_110052.png',
        ranking: 62,
        bladeSlug: 'stiga-infinity-vps-v',
        forehandSlug: 'yasaka-rakza-7',
        backhandSlug: 'yasaka-rakza-7',
        bio: "India's world-class men's player known for his all-round attacking game and exceptional serve. Top-50 world ranking.",
        playStyle: 'All-round Attacker — powerful backhand topspin, consistent forehand loop',
        achievements: ['CWG Team Gold', 'Asian Championships Medalist', 'Arjuna Award', 'World Ranking Top 30 Peak'],
      },
      {
        name: 'Sreeja Akula',
        slug: 'sreeja-akula',
        country: 'India',
        imageUrl: 'https://results.ittf.link/images/headshots/player_121054.png',
        ranking: 38,
        bladeSlug: 'dhs-hurricane-long-5',
        forehandSlug: 'dhs-hurricane-3-neo',
        backhandSlug: 'dr-neubauer-killer-pro',
        bio: "Rising star of Indian women's table tennis. WTT ranking Top 40. Known for her powerful forehand and deceptive backhand.",
        playStyle: 'Power Attacker — explosive forehand loop with deceptive short-pimple backhand',
        achievements: ['Asian Games Medalist 2023', 'CWG Gold 2022 (Team)', 'WTT Contender Winner', 'World Ranking Top 40'],
      },
    ];

    for (const player of players) {
      const bladeId = productDocs[player.bladeSlug];
      const fhId = productDocs[player.forehandSlug];
      const bhId = productDocs[player.backhandSlug];
      if (!bladeId || !fhId || !bhId) continue;

      await ProPlayer.findOneAndUpdate(
        { slug: player.slug },
        {
          $set: {
            name: player.name,
            slug: player.slug,
            country: player.country,
            imageUrl: player.imageUrl,
            ranking: player.ranking,
            setup: { blade: bladeId, forehandRubber: fhId, backhandRubber: bhId },
            bio: player.bio,
            playStyle: player.playStyle,
            achievements: player.achievements,
          },
        },
        { upsert: true, new: true }
      );
    }

    return NextResponse.json({
      success: true,
      message: `Seeded ${products.length} products, ${priceCount} price entries, and ${players.length} pro players successfully!`,
    });
  } catch (error) {
    console.error('Seed error:', error);
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}
