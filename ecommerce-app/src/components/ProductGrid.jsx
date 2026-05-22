import { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import styles from './ProductGrid.module.css';

function LoadingSkeleton() {
  return (
    <div className={styles.grid}>
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className={styles.skeleton}>
          <div className={styles.skeletonImg} />
          <div className={styles.skeletonBody}>
            <div className={styles.skeletonLine} style={{ width: '40%', height: 10 }} />
            <div className={styles.skeletonLine} style={{ width: '90%', height: 14 }} />
            <div className={styles.skeletonLine} style={{ width: '60%', height: 14 }} />
            <div className={styles.skeletonLine} style={{ width: '30%', height: 20 }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function ErrorState({ onRetry }) {
  return (
    <div className={styles.errorState}>
      <div className={styles.errorIcon}>⚠</div>
      <h3 className={styles.errorTitle}>Failed to load products</h3>
      <p className={styles.errorSub}>Something went wrong while fetching data from the API.</p>
      <button className={styles.retryBtn} onClick={onRetry}>Try Again</button>
    </div>
  );
}

function EmptyState({ query }) {
  return (
    <div className={styles.emptyState}>
      <div className={styles.emptyIcon}>🔍</div>
      <h3 className={styles.emptyTitle}>No products found</h3>
      <p className={styles.emptySub}>No results for "<strong>{query}</strong>". Try a different keyword.</p>
    </div>
  );
}

export default function ProductGrid() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState('');
  const [searchInput, setSearchInput] = useState('');

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('https://fakestoreapi.com/products');
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSearch = () => {
    setQuery(searchInput.trim());
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch();
  };

  const filteredProducts = query
    ? products.filter(p => p.title.toLowerCase().includes(query.toLowerCase()))
    : products;

  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>Products</h2>
        <div className={styles.searchBar}>
          <div className={styles.searchInputWrap}>
            <svg className={styles.searchIcon} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input
              type="text"
              className={styles.searchInput}
              placeholder="Search Products"
              value={searchInput}
              onChange={e => setSearchInput(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>
          <button className={styles.searchBtn} onClick={handleSearch}>Search</button>
        </div>
      </div>

      {loading && <LoadingSkeleton />}
      {error && <ErrorState onRetry={fetchProducts} />}
      {!loading && !error && filteredProducts.length === 0 && query && (
        <EmptyState query={query} />
      )}
      {!loading && !error && filteredProducts.length > 0 && (
        <div className={styles.grid}>
          {filteredProducts.map((product, i) => (
            <div key={product.id} style={{ animationDelay: `${i * 0.05}s` }}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
