import styles from './HowItWorks.module.css';

const STEPS = [
  {
    number: '01',
    title: 'Connect your tools',
    description:
      'Integrate your existing stack in minutes. Luminary connects with 300+ tools you already use — no migration required.',
  },
  {
    number: '02',
    title: 'Invite your team',
    description:
      'Add teammates, set roles, and configure permissions. Onboarding takes seconds, not days.',
  },
  {
    number: '03',
    title: 'Build and iterate',
    description:
      'Use our powerful canvas to build, test, and iterate on your ideas. Real-time collaboration keeps everyone in sync.',
  },
  {
    number: '04',
    title: 'Ship with confidence',
    description:
      'One-click deployments with built-in staging environments, rollback, and monitoring. Ship fearlessly.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>How It Works</span>
          <h2 className={styles.title}>Up and running in minutes</h2>
          <p className={styles.subtitle}>
            No lengthy setup. No consultants. Just sign up and start building.
          </p>
        </div>

        <div className={styles.steps}>
          {STEPS.map((step, index) => (
            <div key={step.number} className={styles.step}>
              <div className={styles.stepLeft}>
                <div className={styles.numberWrap}>
                  <span className={styles.number}>{step.number}</span>
                </div>
                {index < STEPS.length - 1 && <div className={styles.connector} />}
              </div>
              <div className={styles.stepContent}>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
