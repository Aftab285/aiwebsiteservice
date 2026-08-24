'use client';

import { useState } from 'react';
import styles from './page.module.css';

export default function SpeedFaqAccordion({ faqs = [] }) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <div className={styles.faq_accordion}>
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={index}
            className={`${styles.faq_item} ${isOpen ? styles.faq_item_open : ''}`}
          >
            <button
              className={styles.faq_question_btn}
              onClick={() => toggle(index)}
              aria-expanded={isOpen}
            >
              <span className={styles.faq_question_text}>{faq.question}</span>
              <span className={styles.faq_chevron} aria-hidden="true">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{
                    transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.25s ease',
                  }}
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </span>
            </button>
            {isOpen && (
              <div className={styles.faq_answer_panel}>
                <p className={styles.faq_answer_text}>{faq.answer}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
