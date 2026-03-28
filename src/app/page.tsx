import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.container}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.overline}>Sacred Collection</span>
          <h1 className={styles.heroTitle}>Jade Sanctuary</h1>
          <p className={styles.heroSubtitle}>
            Hand-crafted blessing bracelets and spiritual tools for modern mindfulness.
          </p>
          <button className={styles.cta}>Explore Collections</button>
        </div>
      </section>

      {/* Featured Categories */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Spiritual Essentials</h2>
        <div className={styles.grid}>
          {[
            { name: "Blessing Bracelets", icon: "📿" },
            { name: "Sacred Incense", icon: "💨" },
            { name: "Healing Crystals", icon: "💎" },
            { name: "Ritual Tools", icon: "✨" },
          ].map((cat) => (
            <div key={cat.name} className={styles.card}>
              <div className={styles.cardIcon}>{cat.icon}</div>
              <h3 className={styles.cardName}>{cat.name}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Finder Call to Action */}
      <section className={`${styles.section} ${styles.finderCta}`}>
        <div className={styles.finderContent}>
          <h2 className={styles.sectionTitle}>Find Your Path</h2>
          <p>Not sure where to start? Use our Spiritual Finder to discover the perfect tool for your journey.</p>
          <button className={styles.secondaryCta}>Start Guidance</button>
        </div>
      </section>
    </div>
  );
}
