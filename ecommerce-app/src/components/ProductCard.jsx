import styles from './ProductCard.module.css';

function StarRating({ rate, count }) {
  const full = Math.round(rate);
  return (
    <div className={styles.rating}>
      <div className={styles.stars}>
        {[1, 2, 3, 4, 5].map(i => (
          <span key={i} className={i <= full ? styles.starFull : styles.starEmpty}>★</span>
        ))}
      </div>
      <span className={styles.ratingCount}>({count})</span>
    </div>
  );
}

export default function ProductCard({ product }) {
  const { title, category, price, image, rating } = product;

  return (
    <div className={styles.card}>
      <div className={styles.imageWrap}>
        <img src={image} alt={title} className={styles.image} loading="lazy" />
        <button className={styles.wishlist} aria-label="Add to wishlist">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
      </div>

      <div className={styles.info}>
        <span className={styles.category}>{category}</span>
        <h3 className={styles.title}>{title}</h3>
        <StarRating rate={rating?.rate ?? 0} count={rating?.count ?? 0} />
        <p className={styles.price}>${price.toFixed(2)}</p>
      </div>
    </div>
  );
}
