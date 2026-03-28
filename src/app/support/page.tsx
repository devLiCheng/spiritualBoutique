import React from 'react';
import styles from '../page.module.css';
import supportStyles from './support.module.css';

const faqs = [
  {
    category: "Ritual & Care",
    questions: [
      { q: "How do I keep my jade glowing?", a: "Jade is a 'living' stone. The best way to keep it glowing is to wear it regularly. It absorbs natural oils from your skin which enhances its luster. You can also clean it with a soft, damp cloth and mild soap if needed." },
      { q: "How long does the blessing ritual take?", a: "Every blessing bracelet undergoes a three-day ritual starting on the nearest Full Moon or New Moon, depending on the intention (Shielding vs. Growth)." }
    ]
  },
  {
    category: "Orders & Support",
    questions: [
      { q: "Can I customize my intentional bracelet?", a: "Yes, we offer personalized guidance. You can select your dominant intention and zodiac sign during checkout, and our artisans will adjust the knotting pattern and stone sequence accordingly." },
      { q: "What is your celestial return policy?", a: "We accept returns within 30 days of arrival. However, as blessed items are tied to your personal energy, we ask that you perform a simple 'releasing ritual' (instructions included) before sending them back." }
    ]
  }
];

export default function SupportPage() {
  return (
    <div className={styles.container}>
      <header className={supportStyles.header}>
        <span className={supportStyles.label}>GUIDANCE CENTER</span>
        <h1 className={supportStyles.title}>How can we <i>guide</i> you?</h1>
        <div className={supportStyles.searchBar}>
          <input type="text" placeholder="Search for care, rituals, or orders..." />
          <button className={supportStyles.searchBtn}>🔍</button>
        </div>
      </header>

      <section className={supportStyles.faqSection}>
        {faqs.map((group, i) => (
          <div key={i} className={supportStyles.faqGroup}>
            <h2 className={supportStyles.categoryTitle}>{group.category}</h2>
            <div className={supportStyles.questions}>
              {group.questions.map((faq, j) => (
                <div key={j} className={supportStyles.faqItem}>
                  <h3 className={supportStyles.question}>{faq.q}</h3>
                  <p className={supportStyles.answer}>{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className={supportStyles.contact}>
        <div className={supportStyles.contactCard}>
          <h3>Still have questions?</h3>
          <p>Our spiritual guides are available for 1-on-1 consultations to help you find your path.</p>
          <button className={styles.cta}>Message a Guide</button>
        </div>
      </section>
    </div>
  );
}
