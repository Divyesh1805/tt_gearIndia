'use client';

import { ExternalLink, CheckCircle, XCircle, Crown } from 'lucide-react';

interface PriceEntry {
  store: string;
  storeName: string;
  storeUrl: string;
  price: number;
  inStock: boolean;
  buyUrl: string;
  scrapedAt: string;
}

interface PriceComparisonTableProps {
  prices: PriceEntry[];
}

export default function PriceComparisonTable({ prices }: PriceComparisonTableProps) {
  if (!prices || prices.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-muted)' }}>
        No price data available yet.
      </div>
    );
  }

  const sorted = [...prices].sort((a, b) => a.price - b.price);
  const lowestPrice = sorted[0].price;

  const formatPrice = (p: number) =>
    p.toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });

  const savings = (price: number) => price - lowestPrice;

  return (
    <div style={{ overflowX: 'auto' }}>
      <table className="price-table">
        <thead>
          <tr>
            <th>Store</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Savings vs Best</th>
            <th>Updated</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((entry, idx) => {
            const isLowest = entry.price === lowestPrice && entry.inStock;
            return (
              <tr key={entry.store} className={isLowest ? 'lowest-price' : ''}>
                {/* Store */}
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    {isLowest && <Crown size={14} style={{ color: 'var(--accent-green-light)' }} />}
                    <div>
                      <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: 14 }}>
                        {entry.storeName}
                      </div>
                      {isLowest && (
                        <span className="badge badge-green" style={{ fontSize: 9, marginTop: 2 }}>
                          Best Price
                        </span>
                      )}
                    </div>
                  </div>
                </td>

                {/* Price */}
                <td>
                  <span style={{
                    fontSize: 18,
                    fontWeight: 700,
                    color: isLowest ? 'var(--accent-green-light)' : 'var(--text-primary)',
                  }}>
                    {formatPrice(entry.price)}
                  </span>
                </td>

                {/* Stock */}
                <td>
                  {entry.inStock ? (
                    <span style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'var(--accent-green-light)' }}>
                      <CheckCircle size={14} /> In Stock
                    </span>
                  ) : (
                    <span style={{ display: 'flex', alignItems: 'center', gap: 5, color: '#f87171' }}>
                      <XCircle size={14} /> Out of Stock
                    </span>
                  )}
                </td>

                {/* Savings */}
                <td>
                  {savings(entry.price) === 0 ? (
                    <span style={{ color: 'var(--accent-green-light)', fontWeight: 600 }}>Best Deal!</span>
                  ) : (
                    <span style={{ color: '#f87171' }}>+{formatPrice(savings(entry.price))}</span>
                  )}
                </td>

                {/* Updated */}
                <td style={{ color: 'var(--text-muted)', fontSize: 12 }}>
                  {formatDate(entry.scrapedAt)}
                </td>

                {/* Action */}
                <td>
                  <a
                    href={entry.buyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={entry.inStock ? 'btn-primary' : 'btn-secondary'}
                    style={{ padding: '8px 16px', fontSize: 13 }}
                    id={`buy-${entry.store}`}
                  >
                    {entry.inStock ? 'Buy Now' : 'View'}&nbsp;
                    <ExternalLink size={12} />
                  </a>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <p style={{ marginTop: 12, fontSize: 12, color: 'var(--text-muted)', textAlign: 'right' }}>
        Prices sourced from store websites. Last updated: {formatDate(prices[0]?.scrapedAt)}
      </p>
    </div>
  );
}
