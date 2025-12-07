import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>
              Elevate Your <span className={styles.highlight}>Style</span>
            </h1>
            <p className={styles.heroSubtitle}>
              Curated collection of premium apparel for the modern individual.
              Discover trends before they happen.
            </p>
            <div className={styles.heroActions}>
              <Link href="/shop" className="btn btn-primary">
                Shop Collection
              </Link>
              <Link href="/about" className={styles.secondaryLink}>
                Our Story →
              </Link>
            </div>
          </div>
        </div>
        {/* Abstract Background Element */}
        <div className={styles.blob}></div>
      </section>

      <section className="container">
        <div className={styles.featured}>
          <h2>Featured Drops</h2>
          {/* We will load featured products here */}
          <div className={styles.grid}>
            <div className="card">
              <h3>Summer Collection</h3>
              <p>Coming Soon</p>
            </div>
            <div className="card">
              <h3>Winter Essentials</h3>
              <p>Shop Now</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
