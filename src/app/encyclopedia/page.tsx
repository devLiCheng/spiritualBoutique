import React from 'react';
import styles from '../page.module.css';
import scrollStyles from './encyclopedia.module.css';

const materials = [
  {
    name: "Amethyst",
    property: "Crown & Third Eye",
    healing: "Quiets the mind and spirit, protecting against negative energies while shifting spiritual awareness and intuition.",
    care: "Cleanse under moonlight or with sage. Avoid prolonged sunlight as it may fade the vibrant purple hue.",
    icon: "💎",
    color: "#4a306d"
  },
  {
    name: "Hetian Jade",
    property: "Heart Chakra",
    healing: "Symbolizes purity and serenity, known to attract prosperity and gently allow for releasing the body's internal energies.",
    care: "Polish with a soft cloth. Jade absorbs natural oils from skin which enhance its luster over time.",
    icon: "🟢",
    color: "#0ebf96"
  },
  {
    name: "Agarwood",
    property: "Root Chakra",
    healing: "Instantly grounding. The complex aroma is used in meditation to quiet the mind and reduce stress and anxiety.",
    care: "Avoid contact with water or perfume. To revive the scent, gently rub the beads with a dry, clean cloth.",
    icon: "🪵",
    color: "#4b3621"
  },
  {
    name: "Citrine",
    property: "Solar Plexus",
    healing: "Carries the power of the sun, energizing and life-giving. It aids in manifesting abundance, wealth, and success.",
    care: "Requires very little cleansing. Can be energized by brief exposure to morning sunlight or clear running water.",
    icon: "🟡",
    color: "#d4af37"
  },
  {
    name: "Rose Quartz",
    property: "Heart Chakra",
    healing: "The stone of universal love. It restores trust and harmony in relationships, encouraging unconditional love and self-forgiveness.",
    care: "Cleanse once a month by placing it in the moonlight. Sensitive to heat, so keep in a cool place.",
    icon: "💖",
    color: "#f4c2c2"
  },
  {
    name: "Obsidian",
    property: "Root Chakra",
    healing: "A strongly protective stone, it forms a shield against negativity. It grounds the soul and draws out mental stress and tension.",
    care: "Due to heavy protective work, cleanse frequently under cool running water or in a sea salt bath.",
    icon: "⚫",
    color: "#1a1a1a"
  }
];

export default function EncyclopediaPage() {
  return (
    <div className={styles.container}>
      <header className={scrollStyles.header}>
        <span className={scrollStyles.subtitle}>THE WISDOM ARCHIVE</span>
        <h1 className={scrollStyles.title}>Material <i>Wisdom</i> Encyclopedia</h1>
        <p className={scrollStyles.desc}>Deepen your connection with the earth's most sacred elements. Explore the origins, spiritual properties, and care rituals for our curated collection of crystals, jade, and woods.</p>
      </header>

      <section className={scrollStyles.grid}>
        {materials.map((m, i) => (
          <div key={i} className={scrollStyles.card} style={{'--card-accent': m.color} as React.CSSProperties}>
            <div className={scrollStyles.cardVisual}>
              <span className={scrollStyles.cardIcon}>{m.icon}</span>
              <div className={scrollStyles.cardBadge}>{m.name}</div>
            </div>
            <div className={scrollStyles.cardContent}>
              <div className={scrollStyles.sectionInfo}>
                <span className={scrollStyles.label}>Healing Properties</span>
                <span className={scrollStyles.value}>{m.property}</span>
                <p className={scrollStyles.bodyText}>{m.healing}</p>
              </div>
              <div className={scrollStyles.sectionInfo}>
                <span className={scrollStyles.label}>Care Instructions</span>
                <p className={scrollStyles.bodyText}>{m.care}</p>
              </div>
            </div>
          </div>
        ))}
      </section>

      <section className={scrollStyles.footerCta}>
        <div className={scrollStyles.footerIcon}>✨</div>
        <h2>Authenticity Matters</h2>
        <p>At Spiritual Boutique, every piece is vetted for its geological authenticity and spiritual purity. We work directly with master artisans and ethical mines to ensure the wisdom of these materials is preserved from the earth to your hands.</p>
        <div className={scrollStyles.actions}>
          <button className={styles.cta}>View Collections</button>
          <button className={scrollStyles.outlineBtn}>Our Ethical Charter</button>
        </div>
      </section>
    </div>
  );
}
