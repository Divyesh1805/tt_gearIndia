import { notFound } from 'next/navigation';
import Link from 'next/link';
import PriceComparisonTable from '@/components/PriceComparisonTable';
import PriceChart from '@/components/PriceChart';
import { ArrowLeft, Zap, ShieldCheck } from 'lucide-react';
import type { Metadata } from 'next';

interface PriceEntry {
  store: string;
  storeName: string;
  storeUrl: string;
  price: number;
  inStock: boolean;
  buyUrl: string;
  scrapedAt: string;
}

interface ProductData {
  _id: string;
  slug: string;
  name: string;
  brand: string;
  category: 'blade' | 'rubber';
  specs?: { speed?: number; spin?: number; control?: number; hardness?: string; type?: string };
  description?: string;
  prices: PriceEntry[];
  lowestPrice: number;
  lowestPriceStore: string;
}

async function getProduct(slug: string): Promise<ProductData | null> {
  const base = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  try {
    const res = await fetch(`${base}/api/products/${slug}`, { cache: 'no-store' });
    if (!res.ok) return null;
    const json = await res.json();
    return json.data ?? null;
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ product: string }>;
}): Promise<Metadata> {
  const { product: slug } = await params;
  const data = await getProduct(slug);
  if (!data) return { title: 'Product Not Found' };
  return {
    title: `${data.name} Price in India — GearGuru`,
    description: `Compare prices of ${data.name} by ${data.brand} across all Indian TT stores. Best price: ₹${data.lowestPrice?.toLocaleString('en-IN')} from ${data.lowestPriceStore}.`,
  };
}

export default async function ComparePage({
  params,
}: {
  params: Promise<{ product: string }>;
}) {
  const { product: slug } = await params;
  const data = await getProduct(slug);

  if (!data) {
    notFound();
  }

  const formatPrice = (p: number) =>
    p.toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

  const specItems = [
    { label: 'Speed', value: data.specs?.speed, max: 10 },
    { label: 'Spin', value: data.specs?.spin, max: 10 },
    { label: 'Control', value: data.specs?.control, max: 10 },
  ].filter((s) => s.value != null);

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 24px 80px' }}>
      {/* Back */}
      <Link href="/" className="btn-secondary" style={{ marginBottom: 32, display: 'inline-flex', padding: '8px 16px', fontSize: 13 }}>
        <ArrowLeft size={14} /> Back to products
      </Link>

      {/* Product Header */}
      <div style={{ marginBottom: 40 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12, flexWrap: 'wrap' }}>
          <span className={`badge ${data.category === 'blade' ? 'badge-orange' : 'badge-purple'}`}>
            {data.category === 'blade' ? '🏏 Blade' : '🔴 Rubber'}
          </span>
          {data.specs?.type && (
            <span className="badge badge-purple" style={{ fontSize: 10 }}>{data.specs.type}</span>
          )}
        </div>

        <h1 style={{ fontSize: 'clamp(26px, 4vw, 42px)', fontWeight: 900, marginBottom: 8, letterSpacing: '-1px', color: 'var(--text-primary)' }}>
          {data.name}
        </h1>
        <p style={{ fontSize: 16, color: 'var(--text-muted)', marginBottom: 20 }}>by {data.brand}</p>

        {data.description && (
          <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.7, maxWidth: 700, marginBottom: 24 }}>
            {data.description}
          </p>
        )}

        {/* Best Price Hero */}
        {data.lowestPrice > 0 && (
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 16,
              background: 'rgba(16,185,129,0.08)',
              border: '1px solid rgba(16,185,129,0.2)',
              borderRadius: 14,
              padding: '16px 24px',
            }}
          >
            <div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 2 }}>Best Price in India</div>
              <div style={{ fontSize: 32, fontWeight: 900, color: 'var(--accent-green-light)' }}>
                {formatPrice(data.lowestPrice)}
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>from {data.lowestPriceStore}</div>
            </div>
            <a
              href={data.prices.find((p) => p.price === data.lowestPrice && p.inStock)?.buyUrl ?? '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              id="buy-best-price"
            >
              <Zap size={14} /> Buy Cheapest
            </a>
          </div>
        )}
      </div>

      {/* Two Column Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 32, marginBottom: 40 }}>
        {/* Specs */}
        {specItems.length > 0 && (
          <div className="glass-card" style={{ padding: 24 }}>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 20 }}>
              ⚡ Performance Specs
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {specItems.map(({ label, value }) => (
                <div key={label}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{label}</span>
                    <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--accent-orange-light)' }}>
                      {value}/10
                    </span>
                  </div>
                  <div className="spec-bar">
                    <div className="spec-bar-fill" style={{ width: `${(value! / 10) * 100}%` }} />
                  </div>
                </div>
              ))}
              {data.specs?.hardness && (
                <div style={{ marginTop: 4, paddingTop: 16, borderTop: '1px solid var(--border)' }}>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Hardness</span>
                  <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', marginLeft: 12 }}>
                    {data.specs.hardness}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Chart */}
        <div className="glass-card" style={{ padding: 24 }}>
          <PriceChart prices={data.prices} />
        </div>
      </div>

      {/* Price Table */}
      <div className="glass-card" style={{ padding: 24, marginBottom: 32 }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 20 }}>
          🛒 Price Comparison — All Indian Stores
        </h2>
        <PriceComparisonTable prices={data.prices} />
      </div>

      {/* Disclaimer */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: 10,
          padding: 16,
          background: 'rgba(249,115,22,0.04)',
          border: '1px solid rgba(249,115,22,0.1)',
          borderRadius: 12,
          fontSize: 12,
          color: 'var(--text-muted)',
        }}
      >
        <ShieldCheck size={16} style={{ color: 'var(--accent-orange)', flexShrink: 0, marginTop: 1 }} />
        <span>
          Prices are scraped daily from official store websites. GearGuru India does not sell products directly.
          Always verify the final price on the store&apos;s website before purchasing. Prices are in INR and may
          exclude shipping charges.
        </span>
      </div>
    </div>
  );
}
