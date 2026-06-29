import ProPlayerCard from '@/components/ProPlayerCard';
import { Trophy } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Indian Pro Player Setups — GearGuru India',
  description:
    'Explore complete equipment setups of Indian table tennis champions: Sharath Kamal, Manika Batra, Sathiyan, Sreeja Akula. Find and buy their exact gear.',
};

interface ProPlayer {
  _id: string;
  name: string;
  slug: string;
  country: string;
  imageUrl: string;
  ranking: number;
  setup: {
    blade: { _id: string; slug: string; name: string; brand: string; category: string; specs?: object };
    forehandRubber: { _id: string; slug: string; name: string; brand: string; category: string };
    backhandRubber: { _id: string; slug: string; name: string; brand: string; category: string };
  };
  bio: string;
  playStyle: string;
  achievements: string[];
  totalSetupCost: number;
}

async function getProPlayers(): Promise<ProPlayer[]> {
  const base = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  try {
    const res = await fetch(`${base}/api/pros`, { cache: 'no-store' });
    const json = await res.json();
    return json.data ?? [];
  } catch {
    return [];
  }
}

export default async function ProsPage() {
  const players = await getProPlayers();

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '48px 24px 80px' }}>
      {/* Page Header */}
      <div style={{ textAlign: 'center', marginBottom: 56 }}>
        <div className="badge badge-orange" style={{ marginBottom: 16, display: 'inline-flex' }}>
          <Trophy size={12} /> Indian Champions
        </div>
        <h1 style={{ fontSize: 'clamp(30px, 5vw, 52px)', fontWeight: 900, letterSpacing: '-1.5px', marginBottom: 16, color: 'var(--text-primary)' }}>
          Pro Player <span className="gradient-text">Equipment Setups</span>
        </h1>
        <p style={{ fontSize: 'clamp(15px, 2vw, 18px)', color: 'var(--text-muted)', maxWidth: 560, margin: '0 auto', lineHeight: 1.7 }}>
          Explore the exact blades and rubbers used by India&apos;s top table tennis champions.
          Find their gear and buy it at the best price.
        </p>
      </div>

      {/* Players Grid */}
      {players.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🏓</div>
          <p style={{ color: 'var(--text-muted)' }}>
            No players found. Run the seed endpoint first:{' '}
            <a href="/api/seed" style={{ color: 'var(--accent-orange)' }}>POST /api/seed</a>
          </p>
        </div>
      ) : (
        <div className="players-grid">
          {players.map((player) => (
            <ProPlayerCard
              key={player._id}
              name={player.name}
              slug={player.slug}
              country={player.country}
              imageUrl={player.imageUrl}
              ranking={player.ranking}
              setup={player.setup}
              bio={player.bio}
              playStyle={player.playStyle}
              achievements={player.achievements}
              totalSetupCost={player.totalSetupCost}
            />
          ))}
        </div>
      )}

      {/* Info Banner */}
      <div
        style={{
          marginTop: 48,
          padding: 24,
          background: 'rgba(124,58,237,0.06)',
          border: '1px solid rgba(124,58,237,0.15)',
          borderRadius: 16,
          textAlign: 'center',
        }}
      >
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.8 }}>
          💡 <strong style={{ color: 'var(--text-primary)' }}>Pro tip:</strong> Most Indian champions assemble
          their rackets separately (blade + rubbers glued). Stores like{' '}
          <strong style={{ color: 'var(--accent-orange-light)' }}>Topspin.in</strong> and{' '}
          <strong style={{ color: 'var(--accent-orange-light)' }}>TT Empire</strong> offer free assembly
          services when you buy components together.
        </p>
      </div>
    </div>
  );
}
