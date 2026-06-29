'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';

interface PriceEntry {
  storeName: string;
  price: number;
  inStock: boolean;
}

interface PriceChartProps {
  prices: PriceEntry[];
}

// Custom tooltip
const CustomTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}) => {
  if (active && payload && payload.length) {
    const price = payload[0].value;
    return (
      <div
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: 10,
          padding: '10px 14px',
          fontSize: 13,
        }}
      >
        <p style={{ color: 'var(--text-muted)', marginBottom: 4 }}>{label}</p>
        <p style={{ color: 'var(--accent-orange-light)', fontWeight: 700, fontSize: 16 }}>
          ₹{price.toLocaleString('en-IN')}
        </p>
      </div>
    );
  }
  return null;
};

export default function PriceChart({ prices }: PriceChartProps) {
  if (!prices || prices.length === 0) return null;

  const sorted = [...prices].sort((a, b) => a.price - b.price);
  const lowestPrice = sorted[0].price;

  const data = sorted.map((entry) => ({
    name: entry.storeName.replace('Table Tennis ', 'TT ').replace('World of TT', 'WoTT'),
    price: entry.price,
    inStock: entry.inStock,
  }));

  return (
    <div>
      <h3 style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 20 }}>
        Price Comparison Chart (₹)
      </h3>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} margin={{ top: 0, right: 10, left: 10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
          <XAxis
            dataKey="name"
            tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
            axisLine={{ stroke: 'var(--border)' }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(249,115,22,0.05)' }} />
          <Bar dataKey="price" radius={[6, 6, 0, 0]}>
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={
                  !entry.inStock
                    ? 'rgba(100,100,130,0.4)'
                    : entry.price === lowestPrice
                    ? '#10b981'
                    : '#f97316'
                }
                opacity={entry.inStock ? 1 : 0.5}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div style={{ display: 'flex', gap: 16, marginTop: 12, fontSize: 12, color: 'var(--text-muted)' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <span style={{ width: 10, height: 10, borderRadius: 2, background: '#10b981', display: 'inline-block' }} />
          Best Price
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <span style={{ width: 10, height: 10, borderRadius: 2, background: '#f97316', display: 'inline-block' }} />
          In Stock
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <span style={{ width: 10, height: 10, borderRadius: 2, background: 'rgba(100,100,130,0.4)', display: 'inline-block' }} />
          Out of Stock
        </span>
      </div>
    </div>
  );
}
