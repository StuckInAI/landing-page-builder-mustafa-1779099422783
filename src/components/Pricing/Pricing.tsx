import { useState } from 'react';
import { Check, Zap } from 'lucide-react';
import clsx from 'clsx';
import styles from './Pricing.module.css';

const PLANS = [
  {
    name: 'Starter',
    monthlyPrice: 0,
    yearlyPrice: 0,
    description: 'Perfect for side projects and small teams getting started.',
    features: [
      'Up to 3 projects',
      '5 team members',
      '10GB storage',
      'Community support',
      'Basic analytics',
    ],
    highlighted: false,
    cta: 'Get started free',
  },
  {
    name: 'Pro',
    monthlyPrice: 49,
    yearlyPrice: 39,
    description: 'For growing teams that need more power and collaboration.',
    features: [
      'Unlimited projects',
      '25 team members',
      '100GB storage',
      'Priority support',
      'Advanced analytics',
      'Custom domains',
      'API access',
    ],
    highlighted: true,
    cta: 'Start free trial',
  },
  {
    name: 'Enterprise',
    monthlyPrice: 149,
    yearlyPrice: 119,
    description: 'For large organizations with advanced security and compliance needs.',
    features: [
      'Unlimited everything',
      'Unlimited team members',
      '1TB storage',
      'Dedicated support',
      'Custom analytics',
      'SSO & SAML',
      'Audit logs',
      'SLA guarantee',
    ],
    highlighted: false,
    cta: 'Contact sales',
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Pricing</span>
          <h2 className={styles.title}>Simple, transparent pricing</h2>
          <p className={styles.subtitle}>
            No hidden fees. No surprises. Pick the plan that works for your team.
          </p>

          <div className={styles.toggle}>
            <span className={clsx(styles.toggleLabel, !yearly && styles.active)}>Monthly</span>
            <button
              className={clsx(styles.toggleBtn, yearly && styles.on)}
              onClick={() => setYearly(!yearly)}
              aria-label="Toggle yearly billing"
            >
              <span className={styles.toggleThumb} />
            </button>
            <span className={clsx(styles.toggleLabel, yearly && styles.active)}>
              Yearly
              <span className={styles.saveBadge}>Save 20%</span>
            </span>
          </div>
        </div>

        <div className={styles.grid}>
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={clsx(styles.card, plan.highlighted && styles.highlighted)}
            >
              {plan.highlighted && (
                <div className={styles.popularBadge}>
                  <Zap size={12} /> Most Popular
                </div>
              )}
              <div className={styles.planName}>{plan.name}</div>
              <div className={styles.priceRow}>
                <span className={styles.currency}>$</span>
                <span className={styles.price}>
                  {yearly ? plan.yearlyPrice : plan.monthlyPrice}
                </span>
                {(plan.monthlyPrice > 0) && (
                  <span className={styles.period}>/mo</span>
                )}
              </div>
              {plan.monthlyPrice === 0 && (
                <div className={styles.freeLabel}>Free forever</div>
              )}
              <p className={styles.planDesc}>{plan.description}</p>
              <a
                href="#"
                className={clsx(styles.planCta, plan.highlighted && styles.ctaPrimary)}
              >
                {plan.cta}
              </a>
              <ul className={styles.features}>
                {plan.features.map((f) => (
                  <li key={f} className={styles.feature}>
                    <Check size={15} className={styles.checkIcon} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
