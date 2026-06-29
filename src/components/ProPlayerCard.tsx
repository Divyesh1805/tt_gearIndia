import Link from 'next/link';
import { Trophy, ShoppingCart, Zap } from 'lucide-react';

interface Product {
  _id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  specs?: { speed?: number; spin?: number; control?: number };
}

interface ProPlayerCardProps {
  name: string;
  slug: string;
  country: string;
  imageUrl: string;
  ranking: number;
  setup: {
    blade: Product;
    forehandRubber: Product;
    backhandRubber: Product;
  };
  bio: string;
  playStyle: string;
  achievements: string[];
  totalSetupCost: number;
}

export default function ProPlayerCard({
  name,
  slug,
  imageUrl,
  ranking,
  setup,
  bio,
  playStyle,
  achievements,
  totalSetupCost,
}: ProPlayerCardProps) {
  const formatPrice = (p: number) =>
    p.toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();

  return (
    <div className="glass-card" style={{ padding: 24 }}>
      {/* Player Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, marginBottom: 20 }}>
        {/* Avatar */}
        {imageUrl ? (
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              overflow: 'hidden',
              flexShrink: 0,
              border: '2px solid rgba(249,115,22,0.3)',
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
        ) : (
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #f97316, #7c3aed)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 22,
              fontWeight: 800,
              color: 'white',
              flexShrink: 0,
              border: '2px solid rgba(249,115,22,0.3)',
            }}
          >
            {initials}
          </div>
        )}

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
            <h3 style={{ fontSize: 17, fontWeight: 700, color: 'var(--text-primary)' }}>{name}</h3>
            <span className="badge badge-orange">
              <Trophy size={10} /> #{ranking} India
            </span>
          </div>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.5 }}>
            {playStyle}
          </p>
        </div>
      </div>

      {/* Bio */}
      <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 20 }}>
        {bio}
      </p>

      {/* Setup */}
      <div
        style={{
          background: 'rgba(249,115,22,0.04)',
          border: '1px solid rgba(249,115,22,0.12)',
          borderRadius: 12,
          padding: 16,
          marginBottom: 16,
        }}
      >
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--accent-orange)', marginBottom: 12 }}>
          🏏 Equipment Setup
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {[
            { label: 'Blade', product: setup.blade, icon: '🏏' },
            { label: 'FH Rubber', product: setup.forehandRubber, icon: '🔴' },
            { label: 'BH Rubber', product: setup.backhandRubber, icon: '🔵' },
          ].map(({ label, product, icon }) => (
            <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 11, color: 'var(--text-muted)', minWidth: 70 }}>{icon} {label}</span>
              <Link
                href={`/compare/${product?.slug}`}
                className="setup-link"
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: 'var(--text-primary)',
                  textDecoration: 'none',
                  textAlign: 'right',
                  transition: 'color 0.2s',
                }}
              >
                {product?.name}
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
        {achievements.slice(0, 3).map((a) => (
          <span key={a} className="badge badge-purple" style={{ fontSize: 10 }}>
            {a}
          </span>
        ))}
      </div>

      {/* Total Cost & CTA */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 16, borderTop: '1px solid var(--border)' }}>
        <div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 2 }}>Total Setup Cost</div>
          <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--accent-green-light)' }}>
            {formatPrice(totalSetupCost)}
          </div>
        </div>
        <Link
          href={`/compare/${setup.blade?.slug}`}
          className="btn-primary"
          id={`buy-setup-${slug}`}
          style={{ padding: '10px 18px', fontSize: 13 }}
        >
          <ShoppingCart size={14} />
          Buy Setup
        </Link>
      </div>
    </div>
  );
}
