'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <form onSubmit={handleSearch} style={{ position: 'relative', maxWidth: 560, margin: '0 auto' }}>
      <Search
        size={20}
        style={{
          position: 'absolute',
          left: 16,
          top: '50%',
          transform: 'translateY(-50%)',
          color: 'var(--text-muted)',
          pointerEvents: 'none',
        }}
      />
      <input
        id="product-search"
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search blades, rubbers, brands… (e.g. Butterfly, Rasanter)"
        className="search-input"
        aria-label="Search table tennis products"
      />
      {query && (
        <button
          type="submit"
          className="btn-primary"
          style={{
            position: 'absolute',
            right: 8,
            top: '50%',
            transform: 'translateY(-50%)',
            padding: '8px 16px',
            fontSize: 13,
          }}
        >
          Search
        </button>
      )}
    </form>
  );
}
