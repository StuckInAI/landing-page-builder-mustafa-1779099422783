import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import clsx from 'clsx';
import styles from './FAQ.module.css';

const FAQS = [
  {
    question: 'How does the free trial work?',
    answer:
      'You get full access to all Pro features for 14 days, no credit card required. At the end of your trial, you can choose to upgrade or continue with the free Starter plan.',
  },
  {
    question: 'Can I change my plan later?',
    answer:
      'Absolutely. You can upgrade or downgrade your plan at any time. Changes take effect immediately, and we\'ll prorate any billing differences.',
  },
  {
    question: 'Is my data secure?',
    answer:
      'Yes. Luminary is SOC 2 Type II certified. All data is encrypted at rest and in transit. We perform regular third-party security audits and penetration tests.',
  },
  {
    question: 'Do you offer discounts for startups or nonprofits?',
    answer:
      'Yes! We offer 50% off for early-stage startups (under 2 years old, under $1M ARR) and nonprofits. Contact our sales team to apply.',
  },
  {
    question: 'What kind of support do you offer?',
    answer:
      'Starter plans get community forum access. Pro plans include priority email support with a 4-hour SLA. Enterprise plans include a dedicated account manager and 24/7 phone support.',
  },
  {
    question: 'Can I export my data if I decide to leave?',
    answer:
      'Of course. You own your data. You can export everything in standard formats (JSON, CSV, ZIP) at any time from your account settings.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>FAQ</span>
          <h2 className={styles.title}>Frequently asked questions</h2>
          <p className={styles.subtitle}>Can't find your answer? Reach out to our support team.</p>
        </div>

        <div className={styles.list}>
          {FAQS.map((faq, i) => (
            <div key={i} className={clsx(styles.item, openIndex === i && styles.open)}>
              <button
                className={styles.question}
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span>{faq.question}</span>
                <ChevronDown size={18} className={styles.chevron} />
              </button>
              {openIndex === i && (
                <div className={styles.answer}>
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
