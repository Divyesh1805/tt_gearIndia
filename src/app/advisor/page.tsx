import GearAdvisor from '@/components/GearAdvisor';
import { Bot, Zap, ShieldCheck } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Gear Advisor — GearGuru India',
  description:
    'Get personalized table tennis equipment recommendations from GearGuru AI. Powered by Groq LLaMA and Google Gemini. Tailored for Indian players and budgets.',
};

const features = [
  { icon: Zap, label: 'Groq LLaMA 3.3', desc: 'Blazing fast — 500+ tokens/sec' },
  { icon: Bot, label: 'Gemini Fallback', desc: 'Google AI as backup model' },
  { icon: ShieldCheck, label: 'India-Aware', desc: 'INR pricing & local stores' },
];

export default function AdvisorPage() {
  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '48px 24px 80px' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: 48 }}>
        <div className="badge badge-orange" style={{ marginBottom: 16, display: 'inline-flex' }}>
          <Bot size={12} /> AI-Powered
        </div>
        <h1 style={{ fontSize: 'clamp(28px, 5vw, 48px)', fontWeight: 900, letterSpacing: '-1.5px', marginBottom: 16, color: 'var(--text-primary)' }}>
          Your Personal <span className="gradient-text">Gear Advisor</span>
        </h1>
        <p style={{ fontSize: 'clamp(14px, 2vw, 17px)', color: 'var(--text-muted)', maxWidth: 520, margin: '0 auto 28px', lineHeight: 1.7 }}>
          Describe your budget, playstyle, and level — get expert gear recommendations
          tailored to the Indian market, instantly.
        </p>

        {/* Feature Pills */}
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          {features.map(({ icon: Icon, label, desc }) => (
            <div
              key={label}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '8px 16px',
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 999,
                fontSize: 12,
              }}
            >
              <Icon size={13} style={{ color: 'var(--accent-orange)' }} />
              <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{label}</span>
              <span style={{ color: 'var(--text-muted)' }}>— {desc}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Interface */}
      <GearAdvisor />
    </div>
  );
}
