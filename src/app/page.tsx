import Link from "next/link";
import { categories } from "@/lib/practices";
import styles from "./page.module.css";

export default function HomePage() {
  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Write Code That <span className={styles.highlight}>Lasts</span>
          </h1>
          <p className={styles.heroSubtitle}>
            A practical reference for writing clean, maintainable, and
            professional software — covering everything from naming conventions
            to SOLID principles and beyond.
          </p>
          <div className={styles.heroCtas}>
            <Link href="/practices" className={styles.ctaPrimary}>
              Browse Guidelines →
            </Link>
            <Link href="/about" className={styles.ctaSecondary}>
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Category Grid */}
      <section className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Topics</h2>
          <p className={styles.sectionSubtitle}>
            Explore our curated collection of best practices across key areas of
            software engineering.
          </p>
          <div className={styles.grid}>
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/practices/${cat.slug}`}
                className={styles.card}
                style={{ "--card-accent": cat.color } as React.CSSProperties}
              >
                <span className={styles.cardIcon}>{cat.icon}</span>
                <h3 className={styles.cardTitle}>{cat.title}</h3>
                <p className={styles.cardDescription}>{cat.description}</p>
                <span className={styles.cardCount}>
                  {cat.principles.length} principles →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className={styles.statsSection}>
        <div className={styles.container}>
          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statNumber}>{categories.length}</span>
              <span className={styles.statLabel}>Topics</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>
                {categories.reduce((n, c) => n + c.principles.length, 0)}
              </span>
              <span className={styles.statLabel}>Principles</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>100%</span>
              <span className={styles.statLabel}>Free & Open</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
