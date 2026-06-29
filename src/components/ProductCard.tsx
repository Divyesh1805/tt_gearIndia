import Link from 'next/link';
import { Zap, Loader } from 'lucide-react';

interface ProductCardProps {
  slug: string;
  name: string;
  brand: string;
  category: 'blade' | 'rubber';
  imageUrl: string;
  specs?: {
    speed?: number;
    spin?: number;
    control?: number;
    hardness?: string;
    type?: string;
  };
  lowestPrice?: number;
  lowestPriceStore?: string;
}

export default function ProductCard({
  slug,
  name,
  brand,
  category,
  imageUrl,
  specs,
  lowestPrice,
  lowestPriceStore,
}: ProductCardProps) {
  const categoryColor = category === 'blade' ? 'badge-orange' : 'badge-purple';
  const categoryLabel = category === 'blade' ? '🏏 Blade' : '🔴 Rubber';

  const formatPrice = (p: number) =>
    p.toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

  const specBars = [
    { label: 'Speed', value: specs?.speed },
    { label: 'Spin', value: specs?.spin },
    { label: 'Control', value: specs?.control },
  ].filter((s) => s.value != null);

  return (
    <Link href={`/compare/${slug}`} style={{ textDecoration: 'none' }}>
      <div className="glass-card" style={{ padding: 20, height: '100%' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
          <span className={`badge ${categoryColor}`}>{categoryLabel}</span>
          {lowestPrice && (
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--accent-green-light)' }}>
                {formatPrice(lowestPrice)}
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>from {lowestPriceStore}</div>
            </div>
          )}
        </div>

        {/* Product Image */}
        {imageUrl && (
          <div
            style={{
              width: '100%',
              height: 120,
              position: 'relative',
              borderRadius: 8,
              overflow: 'hidden',
              marginBottom: 16,
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid var(--border)',
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageUrl}
              alt={name}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
          </div>
        )}

        {/* Name & Brand */}
        <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4, lineHeight: 1.3 }}>
          {name}
        </h3>
        <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 16 }}>{brand}</p>

        {/* Type badge */}
        {specs?.type && (
          <div style={{ marginBottom: 14 }}>
            <span className="badge badge-purple" style={{ fontSize: 10 }}>{specs.type}</span>
          </div>
        )}

        {/* Spec Bars */}
        {specBars.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {specBars.map(({ label, value }) => (
              <div key={label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{label}</span>
                  <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--accent-orange-light)' }}>{value}/10</span>
                </div>
                <div className="spec-bar">
                  <div className="spec-bar-fill" style={{ width: `${(value! / 10) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CTA */}
        <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 6, color: 'var(--accent-orange)', fontSize: 13, fontWeight: 600 }}>
          <Zap size={14} />
          Compare prices across 4 stores
        </div>
      </div>
    </Link>
  );
}

// Loading skeleton
export function ProductCardSkeleton() {
  return (
    <div className="glass-card" style={{ padding: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
        <div className="shimmer" style={{ width: 70, height: 22 }} />
        <div className="shimmer" style={{ width: 80, height: 22 }} />
      </div>
      <div className="shimmer" style={{ height: 20, marginBottom: 8 }} />
      <div className="shimmer" style={{ height: 14, width: '60%', marginBottom: 16 }} />
      {[1, 2, 3].map((i) => (
        <div key={i} style={{ marginBottom: 8 }}>
          <div className="shimmer" style={{ height: 6, marginBottom: 4 }} />
        </div>
      ))}
    </div>
  );
}
