import { NextResponse } from 'next/server';
import * as cheerio from 'cheerio';
import dbConnect from '@/lib/mongodb';
import Product from '@/models/Product';
import PriceEntry from '@/models/PriceEntry';

// NOTE: This scraper demonstrates the Cheerio web-scraping pattern.
// In production, replace the mock fetch with real store URLs.
// Real stores may require Puppeteer for JS-rendered pages.

interface ScrapeTarget {
  store: 'topspin' | 'tt-empire' | 'tt-lover' | 'wott';
  storeName: string;
  storeUrl: string;
  searchUrl: (productName: string) => string;
  // Parser extracts { price, inStock, buyUrl } from HTML
  parser: (html: string, productName: string, storeUrl: string) => { price: number; inStock: boolean; buyUrl: string } | null;
}

const scrapeTargets: ScrapeTarget[] = [
  {
    store: 'topspin',
    storeName: 'Topspin.in',
    storeUrl: 'https://topspin.in',
    searchUrl: (name) => `https://topspin.in/search?type=product&q=${encodeURIComponent(name)}`,
    parser: (html, productName, storeUrl) => {
      const $ = cheerio.load(html);
      // Topspin.in uses standard Shopify structure
      const priceText = $('.price__regular .price-item--regular').first().text().trim();
      const price = parseFloat(priceText.replace(/[^0-9.]/g, ''));
      const soldOut = $('.product-form__submit').text().toLowerCase().includes('sold out');
      const href = $('a.card__heading').first().attr('href') || '';
      if (!price || isNaN(price)) return null;
      return { price, inStock: !soldOut, buyUrl: href ? `${storeUrl}${href}` : `${storeUrl}/search?q=${encodeURIComponent(productName)}` };
    },
  },
  {
    store: 'tt-empire',
    storeName: 'TT Empire',
    storeUrl: 'https://tabletennisempire.com',
    searchUrl: (name) => `https://tabletennisempire.com/search?q=${encodeURIComponent(name)}`,
    parser: (html, productName, storeUrl) => {
      const $ = cheerio.load(html);
      const priceText = $('.price').first().text().trim();
      const price = parseFloat(priceText.replace(/[^0-9.]/g, ''));
      const inStock = !$('.out-of-stock').length;
      if (!price || isNaN(price)) return null;
      return { price, inStock, buyUrl: `${storeUrl}/search?q=${encodeURIComponent(productName)}` };
    },
  },
];

export async function POST() {
  const stats = { added: 0, updated: 0, unchanged: 0, errors: [] as string[] };

  try {
    await dbConnect();
    const products = await Product.find({}).lean();

    for (const product of products) {
      for (const target of scrapeTargets) {
        try {
          const url = target.searchUrl(product.name);
          const response = await fetch(url, {
            headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
            signal: AbortSignal.timeout(8000),
          });

          if (!response.ok) {
            stats.errors.push(`${target.store}: HTTP ${response.status} for ${product.name}`);
            continue;
          }

          const html = await response.text();
          const parsed = target.parser(html, product.name, target.storeUrl);

          if (!parsed) {
            stats.errors.push(`${target.store}: Could not parse price for ${product.name}`);
            continue;
          }

          const existing = await PriceEntry.findOne({ productId: product._id, store: target.store });

          if (existing) {
            if (existing.price !== parsed.price || existing.inStock !== parsed.inStock) {
              await PriceEntry.updateOne(
                { productId: product._id, store: target.store },
                { $set: { ...parsed, scrapedAt: new Date() } }
              );
              stats.updated++;
            } else {
              stats.unchanged++;
            }
          } else {
            await PriceEntry.create({
              productId: product._id,
              store: target.store,
              storeName: target.storeName,
              storeUrl: target.storeUrl,
              ...parsed,
              currency: 'INR',
              scrapedAt: new Date(),
            });
            stats.added++;
          }
        } catch (err) {
          stats.errors.push(`${target.store} / ${product.name}: ${String(err)}`);
        }
      }
    }

    return NextResponse.json({ success: true, stats });
  } catch (error) {
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}
