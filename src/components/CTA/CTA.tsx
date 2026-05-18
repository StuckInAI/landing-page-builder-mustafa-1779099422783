import { ArrowRight, Sparkles } from 'lucide-react';
import styles from './CTA.module.css';

export default function CTA() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.blob1} />
        <div className={styles.blob2} />
        <div className={styles.content}>
          <div className={styles.icon}>
            <Sparkles size={28} />
          </div>
          <h2 className={styles.title}>
            Ready to build something
            <br />
            <span className={styles.gradient}>extraordinary?</span>
          </h2>
          <p className={styles.subtitle}>
            Join 50,000+ teams who ship faster, collaborate smarter, and build
            products users love with Luminary.
          </p>
          <div className={styles.actions}>
            <a href="#pricing" className={styles.primaryBtn}>
              Start for free
              <ArrowRight size={16} />
            </a>
            <a href="#" className={styles.secondaryBtn}>
              Schedule a demo
            </a>
          </div>
          <p className={styles.footnote}>No credit card required · Free 14-day trial · Cancel anytime</p>
        </div>
      </div>
    </section>
  );
}
