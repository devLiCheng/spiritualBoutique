"use client";

import React, { use } from 'react';
import styles from '../../page.module.css';
import pdpStyles from './pdp.module.css';

const productData = {
  "jadepf": {
    name: "Natural Hetian Jade Blessing Bracelet",
    price: "$249.00",
    desc: "Carved from the finest nephrite jade found in the Kunlun Mountains, this Hetian Jade bracelet is more than an accessory; it is a vessel of tranquility, thought to bring longevity and protection to its wearer.",
    essence: "While Jade brings peace to all, its vibration resonates most powerfully with these signs by balancing their innate elemental energies.",
    zodiacs: [
      { sign: "Taurus", status: "Primary Match", icon: "♉" },
      { sign: "Libra", status: "Harmonious", icon: "♎" },
      { sign: "Virgo", status: "Harmonious", icon: "♍" },
      { sign: "Pisces", status: "Balanced", icon: "♓" }
    ],
    rituals: [
      { name: "Sandalwood Incense", price: "$32.00", icon: "💨" },
      { name: "Master Healer Cluster", price: "$58.00", icon: "💎" },
      { name: "Uruguayan Amethyst", price: "$85.00", icon: "✨" }
    ]
  }
};

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const product = productData[resolvedParams.id as keyof typeof productData] || productData["jadepf"];

  return (
    <div className={styles.container}>
      <header className={pdpStyles.gallery}>
        <div className={pdpStyles.mainImage}>
          <div className={pdpStyles.badge}>CERTIFICATE OF AUTHENTICITY</div>
          <span className={pdpStyles.pIcon}>📿</span>
        </div>
      </header>

      <section className={pdpStyles.info}>
        <h1 className={pdpStyles.name}>{product.name}</h1>
        <p className={pdpStyles.price}>{product.price}</p>
        <p className={pdpStyles.desc}>{product.desc}</p>
        
        <div className={pdpStyles.actions}>
          <div className={pdpStyles.sizeSelect}>
            <span>Select Wrist Size</span>
            <div className={pdpStyles.sizes}>
              <button className={pdpStyles.sizeBtn}>Small (15cm)</button>
              <button className={pdpStyles.activeSize}>Medium (17cm)</button>
              <button className={pdpStyles.sizeBtn}>Large (19cm)</button>
            </div>
          </div>
          <button className={styles.cta}>Add to Sanctuary Bag</button>
        </div>
      </section>

      <section className={pdpStyles.essence}>
        <div className={pdpStyles.essenceGrid}>
          <div className={pdpStyles.essenceItem}>
            <span className={pdpStyles.label}>SPIRITUAL HEALING</span>
            <p>Know for its calming vibrations, it stabilizes the personality and integrates the mind with the body.</p>
          </div>
          <div className={pdpStyles.essenceItem}>
            <span className={pdpStyles.label}>CLEANSING RITUAL</span>
            <p>Rinse under natural spring water and recharge under the soft glow of a full moon to maintain its energetic purity.</p>
          </div>
        </div>
      </section>

      <section className={pdpStyles.zodiac}>
        <div className={pdpStyles.zodiacHeader}>
          <span className={pdpStyles.label}>ZODIAC ALIGNMENT</span>
          <p>{product.essence}</p>
        </div>
        <div className={pdpStyles.zodiacGrid}>
          {product.zodiacs.map((z, i) => (
            <div key={i} className={pdpStyles.zodiacItem}>
              <span className={pdpStyles.zIcon}>{z.icon}</span>
              <span className={pdpStyles.zName}>{z.sign}</span>
              <span className={pdpStyles.zStatus}>{z.status}</span>
            </div>
          ))}
        </div>
      </section>

      <section className={pdpStyles.complementary}>
        <span className={pdpStyles.label}>COMPLEMENTARY RITUALS</span>
        <div className={pdpStyles.ritualGrid}>
          {product.rituals.map((r, i) => (
            <div key={i} className={pdpStyles.ritualCard}>
              <div className={pdpStyles.ritualIcon}>{r.icon}</div>
              <h4>{r.name}</h4>
              <span>{r.price}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
