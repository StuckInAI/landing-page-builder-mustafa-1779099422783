import styles from './LogoStrip.module.css';

const LOGOS = [
  'Figma', 'Notion', 'Slack', 'Linear', 'Vercel', 'GitHub', 'Stripe', 'Intercom',
];

export default function LogoStrip() {
  return (
    <section className={styles.section}>
      <p className={styles.label}>Trusted by teams at world-class companies</p>
      <div className={styles.track}>
        <div className={styles.logos}>
          {[...LOGOS, ...LOGOS].map((logo, i) => (
            <div key={`${logo}-${i}`} className={styles.logo}>
              {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
