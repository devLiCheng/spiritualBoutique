import React from 'react';
import styles from '../page.module.css';
import aboutStyles from './about.module.css';

export default function AboutPage() {
  return (
    <div className={styles.container}>
      <section className={aboutStyles.hero}>
        <div className={aboutStyles.heroContent}>
          <span className={aboutStyles.label}>OUR ORIGIN</span>
          <h1 className={aboutStyles.title}>A Sanctuary of <i>Spiritual</i> Wisdom</h1>
          <p className={aboutStyles.lead}>We journey to the source, visiting the mines and meeting the families who have walked these paths for generations. Fair wages, safe conditions, and environmental respect are the cornerstones of our collection.</p>
        </div>
      </section>

      <section className={aboutStyles.storySection}>
        <div className={aboutStyles.storyGrid}>
          <div className={aboutStyles.storyItem}>
            <div className={aboutStyles.storyBanner}>Earth's Gift</div>
            <h3>Meticulously Sourced</h3>
            <p>Our minerals are chosen for their geological purity and vibrational resonance, ensuring the highest spiritual quality.</p>
          </div>
          <div className={aboutStyles.storyItem}>
            <div className={aboutStyles.storyBanner}>Conscious Path</div>
            <h3>Ethical Sourcing</h3>
            <p>A commitment to zero-waste cutting and restorative land practices in our sourcing regions.</p>
          </div>
          <div className={aboutStyles.storyItem}>
            <div className={aboutStyles.storyBanner}>Artisan Soul</div>
            <h3>Direct Heritage</h3>
            <p>By removing middlemen, we ensure that local artisans receive the full value of their skilled labor.</p>
          </div>
        </div>
      </section>

      <section className={aboutStyles.ritualSection}>
        <div className={aboutStyles.ritualContent}>
          <span className={aboutStyles.label}>ARTISAN HERITAGE</span>
          <h2 className={aboutStyles.sectionTitle}>The Monk's <i>Blessing</i></h2>
          <p>Our blessing bracelets are not merely jewelry; they are vessels of intention. Each piece is hand-knotted by master weavers and blessed by monks using ancient rituals to infuse the stones with protection and prosperity.</p>

          <div className={aboutStyles.ritualIcons}>
            <div className={aboutStyles.ritualIcon}>
              <span className={aboutStyles.icon}>🪷</span>
              <span>Spiritual Infusion</span>
            </div>
            <div className={aboutStyles.ritualIcon}>
              <span className={aboutStyles.icon}>📜</span>
              <span>Ancestral Techniques</span>
            </div>
          </div>
        </div>
      </section>

      <section className={aboutStyles.sacredSection}>
        <div className={aboutStyles.sacredContent}>
          <h2 className={aboutStyles.sectionTitle}>The Sacred <i>Agarwood</i></h2>
          <p>Our incense and Agarwood are aged for decades, producing a scent that transcends the physical. It is the bridge between the mundane and the divine—a tool for meditation used by sages for millennia.</p>
          <button className={styles.cta}>Discover the Ritual</button>
        </div>
      </section>

      <section className={aboutStyles.journeySection}>
        <div className={aboutStyles.journeyContent}>
          <span className={aboutStyles.infinity}>∞</span>
          <h2 className={aboutStyles.sectionTitle}>Begin Your Journey</h2>
          <p>"Your energy is your most precious resource. Align it with the wisdom of the earth."</p>
          <div className={aboutStyles.actions}>
            <button className={styles.cta}>Shop Collections</button>
            <button className={aboutStyles.textBtn}>Read the Journal</button>
          </div>
        </div>
      </section>
    </div>
  );
}
