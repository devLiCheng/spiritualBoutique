import styles from '../page.module.css'; // Reusing some base styles
import collectionStyles from './collections.module.css';

export default function CollectionsPage() {
  const products = [
    { id: 1, name: "Jade Serenity Bracelet", price: "$128", category: "Bracelets", icon: "📿" },
    { id: 2, name: "Midnight Obsidian Pack", price: "$85", category: "Crystals", icon: "💎" },
    { id: 3, name: "Ancient Forest Incense", price: "$42", category: "Incense", icon: "💨" },
    { id: 4, name: "Zen Altar Bowl", price: "$156", category: "Ritual", icon: "✨" },
    { id: 5, name: "Luminous Jade Pendant", price: "$210", category: "Jewelry", icon: "🌙" },
    { id: 6, name: "Mantra Meditation Beads", price: "$65", category: "Ritual", icon: "⛩️" },
  ];

  return (
    <div className={styles.container}>
      <header className={collectionStyles.pageHeader}>
        <h1 className={collectionStyles.title}>Our Collections</h1>
        <div className={collectionStyles.filters}>
          <button className={collectionStyles.filterBtn}>All</button>
          <button className={collectionStyles.filterBtn}>Bracelets</button>
          <button className={collectionStyles.filterBtn}>Crystals</button>
          <button className={collectionStyles.filterBtn}>Ritual</button>
        </div>
      </header>

      <section className={styles.section}>
        <div className={collectionStyles.productGrid}>
          {products.map((product) => (
            <div key={product.id} className={collectionStyles.productCard}>
              <div className={collectionStyles.productImage}>
                <span className={collectionStyles.productIcon}>{product.icon}</span>
              </div>
              <div className={collectionStyles.productInfo}>
                <span className={collectionStyles.productCategory}>{product.category}</span>
                <h3 className={collectionStyles.productName}>{product.name}</h3>
                <span className={collectionStyles.productPrice}>{product.price}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
