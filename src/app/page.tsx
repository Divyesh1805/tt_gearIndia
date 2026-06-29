import { Suspense } from 'react';
import SearchBar from '@/components/SearchBar';
import ProductCard, { ProductCardSkeleton } from '@/components/ProductCard';
import { Database, Store, Zap, RefreshCw } from 'lucide-react';

interface Product {
  _id: string;
  slug: string;
  name: string;
  brand: string;
  category: 'blade' | 'rubber';
  imageUrl: string;
  specs?: { speed?: number; spin?: number; control?: number; hardness?: string; type?: string };
}

interface PriceEntry {
  productId: string;
  price: number;
  storeName: string;
}

async function getProducts(q?: string, category?: string): Promise<Product[]> {
  const base = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  const params = new URLSearchParams();
  if (q) params.set('q', q);
  if (category) params.set('category', category);

  try {
    const res = await fetch(`${base}/api/products?${params}`, { cache: 'no-store' });
    const json = await res.json();
    return json.data ?? [];
  } catch {
    return [];
  }
}

async function getAllPrices(): Promise<PriceEntry[]> {
  const base = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  try {
    const res = await fetch(`${base}/api/products`, { cache: 'no-store' });
    const json = await res.json();
    // We'll get per-product prices on compare page; here just get lowest per product
    return json.prices ?? [];
  } catch {
    return [];
  }
}

const stats = [
  { label: 'Products Tracked', value: '20+', icon: Database, color: 'var(--accent-orange)' },
  { label: 'Stores Compared', value: '4', icon: Store, color: 'var(--accent-green)' },
  { label: 'Updated Daily', value: 'Live', icon: RefreshCw, color: '#a78bfa' },
  { label: 'Pro Setups', value: '10', icon: Zap, color: '#f59e0b' },
];

async function ProductGrid({ q, category }: { q?: string; category?: string }) {
  const products = await getProducts(q, category);

  if (products.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '60px 20px' }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
        <h3 style={{ fontSize: 20, color: 'var(--text-primary)', marginBottom: 8 }}>No products found</h3>
        <p style={{ color: 'var(--text-muted)' }}>
          Try seeding the database first at{' '}
          <a href="/api/seed" style={{ color: 'var(--accent-orange)' }}>/api/seed</a>
        </p>
      </div>
    );
  }

  return (
    <div className="products-grid">
      {products.map((product) => (
        <ProductCard
          key={product._id}
          slug={product.slug}
          name={product.name}
          brand={product.brand}
          category={product.category}
          imageUrl={product.imageUrl}
          specs={product.specs}
        />
      ))}
    </div>
  );
}

async function BestsellerGrid() {
  const base = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  let bestsellers: Product[] = [];
  try {
    const res = await fetch(`${base}/api/products?category=rubber&bestseller=true`, { cache: 'no-store' });
    const json = await res.json();
    bestsellers = json.data ?? [];
  } catch {
    // Fallback
  }

  if (bestsellers.length === 0) return null;

  return (
    <section style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px 48px' }}>
      <div style={{ marginBottom: 20 }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 6 }}>
          🔥 Bestselling Rubbers in India
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>
          Most popular rubbers trusted by club and competitive players across India
        </p>
      </div>
      <div className="products-grid">
        {bestsellers.map((product) => (
          <ProductCard
            key={product._id}
            slug={product.slug}
            name={product.name}
            brand={product.brand}
            category={product.category}
            imageUrl={product.imageUrl}
            specs={product.specs}
          />
        ))}
      </div>
    </section>
  );
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const { q, category } = await searchParams;

  return (
    <div>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section
        style={{
          position: 'relative',
          padding: '80px 24px 60px',
          textAlign: 'center',
          overflow: 'hidden',
        }}
      >
        {/* Background orbs */}
        <div className="hero-bg">
          <div className="orb orb-1" />
          <div className="orb orb-2" />
          <div className="orb orb-3" />
        </div>

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div className="badge badge-orange" style={{ marginBottom: 20, display: 'inline-flex' }}>
            🏓 India&apos;s First TT Price Comparator
          </div>

          <h1
            style={{
              fontSize: 'clamp(36px, 6vw, 68px)',
              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: '-2px',
              marginBottom: 20,
              color: 'var(--text-primary)',
            }}
          >
            Find the right gear.
            <br />
            <span className="gradient-text">Buy it cheaper.</span>
          </h1>

          <p
            style={{
              fontSize: 'clamp(16px, 2vw, 20px)',
              color: 'var(--text-secondary)',
              maxWidth: 540,
              margin: '0 auto 40px',
              lineHeight: 1.7,
            }}
          >
            Compare prices across Topspin, TT Empire, Table Tennis Lover &amp; World of TT.
            Get AI-powered recommendations tailored to your game.
          </p>

          <SearchBar />

          {/* Category filters */}
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 20, flexWrap: 'wrap' }}>
            {[
              { label: 'All Products', value: '' },
              { label: '🏏 Blades', value: 'blade' },
              { label: '🔴 Rubbers', value: 'rubber' },
            ].map(({ label, value }) => (
              <a
                key={value}
                href={value ? `/?category=${value}` : '/'}
                className={`btn-secondary ${category === value || (!category && !value) ? 'active' : ''}`}
                style={{
                  padding: '8px 18px',
                  fontSize: 13,
                  ...(category === value || (!category && !value)
                    ? { borderColor: 'var(--accent-orange)', color: 'var(--accent-orange-light)', background: 'rgba(249,115,22,0.08)' }
                    : {}),
                }}
                id={`filter-${value || 'all'}`}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats Bar ─────────────────────────────────────── */}
      <section style={{ padding: '0 24px 48px' }}>
        <div
          style={{
            maxWidth: 1200,
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: 16,
          }}
        >
          {stats.map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="stat-card">
              <Icon size={20} style={{ color, marginBottom: 8 }} />
              <div style={{ fontSize: 28, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 4 }}>{value}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Bestselling Rubbers ────────────────────────────── */}
      {!q && !category && <BestsellerGrid />}

      {/* ── Product Grid ──────────────────────────────────── */}
      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px 80px' }}>
        <div style={{ marginBottom: 28 }}>
          <h2 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 6 }}>
            {q ? `Results for "${q}"` : category === 'blade' ? '🏏 All Blades' : category === 'rubber' ? '🔴 All Rubbers' : 'All Equipment'}
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>
            Click any product to see live price comparison across all stores
          </p>
        </div>

        <Suspense
          fallback={
            <div className="products-grid">
              {Array.from({ length: 6 }).map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          }
        >
          <ProductGrid q={q} category={category} />
        </Suspense>
      </section>
    </div>
  );
}
