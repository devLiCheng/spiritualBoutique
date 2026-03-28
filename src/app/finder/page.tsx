"use client";

import React, { useState } from 'react';
import styles from '../page.module.css';
import finderStyles from './finder.module.css';

const questions = [
  {
    id: 1,
    text: "What is your primary intention today?",
    options: [
      { id: 'peace', label: "Inner Peace & Serenity", icon: "🧘" },
      { id: 'protection', label: "Protection & Shielding", icon: "🛡️" },
      { id: 'abundance', label: "Abundance & Growth", icon: "🌱" },
      { id: 'love', label: "Self-Love & Connection", icon: "💖" },
    ]
  },
  {
    id: 2,
    text: "Which energy resonates with you most?",
    options: [
      { id: 'earth', label: "Grounding Earth", icon: "🌍" },
      { id: 'water', label: "Flowing Water", icon: "💧" },
      { id: 'fire', label: "Transformative Fire", icon: "🔥" },
      { id: 'air', label: "Inspiring Air", icon: "🌬️" },
    ]
  }
];

const FinderPage = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const handleSelect = (optionId: string) => {
    setAnswers({ ...answers, [questions[step].id]: optionId });
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      setStep(questions.length); // Results step
    }
  };

  const reset = () => {
    setStep(0);
    setAnswers({});
  };

  return (
    <div className={styles.container}>
      <section className={finderStyles.wrapper}>
        {step < questions.length ? (
          <div className={finderStyles.questionCard}>
            <span className={finderStyles.stepInfo}>Step {step + 1} of {questions.length}</span>
            <h1 className={finderStyles.questionText}>{questions[step].text}</h1>
            <div className={finderStyles.optionsGrid}>
              {questions[step].options.map((option) => (
                <button 
                  key={option.id} 
                  className={finderStyles.optionBtn}
                  onClick={() => handleSelect(option.id)}
                >
                  <span className={finderStyles.optionIcon}>{option.icon}</span>
                  <span className={finderStyles.optionLabel}>{option.label}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className={finderStyles.resultsCard}>
            <h1 className={finderStyles.questionText}>Your Path is Revealed</h1>
            <p className={finderStyles.resultsDesc}>基于你的选择，我们为你推荐 <b>翡翠平安扣手链</b>。</p>
            <div className={finderStyles.recommendation}>
              <div className={finderStyles.recIcon}>📿</div>
              <h3>Jade Serenity Bracelet</h3>
              <p>Perfect for grounding and finding inner peace.</p>
            </div>
            <div className={finderStyles.actions}>
              <button className={styles.cta}>Shop Now</button>
              <button className={finderStyles.resetBtn} onClick={reset}>Start Over</button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

export default FinderPage;
