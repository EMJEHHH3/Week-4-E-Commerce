import styles from './Header.module.css';

const NAV_LINKS = ['Products', 'Inspiration', 'Service', 'Support'];
const CATEGORY_LINKS = ['Men', 'Women', 'Accessories', 'Sale'];

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.overlay} />

      {/* Top nav */}
      <nav className={styles.topNav}>
        {NAV_LINKS.map(link => (
          <a key={link} href="#" className={styles.navLink}>{link}</a>
        ))}
      </nav>

      {/* Hero content */}
      <div className={styles.hero}>
        <h1 className={styles.heroTitle}>
          Your One-Stop Shop for<br />Everyday Essentials<br />and Unique Finds.
        </h1>
        <p className={styles.heroSub}>
          Explore a seamless shopping experience with fast delivery, exceptional customer service, and exclusive deals that make every purchase worthwhile. Shop smart, shop easy, shop with ShopSphere!
        </p>
      </div>

      {/* Bottom bar */}
      <div className={styles.bottomBar}>
        <div className={styles.bottomLeft}>
          <button className={styles.categoriesBtn}>Categories</button>
          <div className={styles.categoryLinks}>
            {CATEGORY_LINKS.map((cat, i) => (
              <span key={cat}>
                <a href="#" className={styles.catLink}>{cat}</a>
                {i < CATEGORY_LINKS.length - 1 && <span className={styles.dot}>·</span>}
              </span>
            ))}
          </div>
        </div>
        <a href="#" className={styles.contactBtn}>Contact Us</a>
      </div>
    </header>
  );
}
