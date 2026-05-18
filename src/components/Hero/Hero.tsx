import { ArrowRight, Play } from 'lucide-react';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.section}>
      <div className={styles.bg}>
        <div className={styles.blob1} />
        <div className={styles.blob2} />
        <div className={styles.grid} />
      </div>

      <div className={styles.container}>
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          <span>Introducing Luminary 2.0</span>
          <ArrowRight size={14} />
        </div>

        <h1 className={styles.headline}>
          Build products your
          <br />
          <span className={styles.gradient}>users will love.</span>
        </h1>

        <p className={styles.subheadline}>
          Luminary gives your team the tools to ship faster, collaborate smarter,
          and create experiences that delight — from idea to launch in record time.
        </p>

        <div className={styles.actions}>
          <a href="#pricing" className={styles.primaryBtn}>
            Start for free
            <ArrowRight size={16} />
          </a>
          <button className={styles.secondaryBtn}>
            <span className={styles.playIcon}>
              <Play size={14} fill="currentColor" />
            </span>
            Watch demo
          </button>
        </div>

        <div className={styles.stats}>
          {[
            { value: '50K+', label: 'Active teams' },
            { value: '4.9★', label: 'Average rating' },
            { value: '99.9%', label: 'Uptime SLA' },
          ].map((stat) => (
            <div key={stat.label} className={styles.stat}>
              <span className={styles.statValue}>{stat.value}</span>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          ))}
        </div>

        <div className={styles.heroCard}>
          <div className={styles.cardHeader}>
            <div className={styles.dots}>
              <span /><span /><span />
            </div>
            <span className={styles.cardTitle}>dashboard.luminary.app</span>
          </div>
          <div className={styles.cardBody}>
            <div className={styles.sidebar}>
              {['Overview', 'Projects', 'Team', 'Analytics', 'Settings'].map((item) => (
                <div key={item} className={styles.sidebarItem}>
                  <div className={styles.sidebarDot} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className={styles.content}>
              <div className={styles.chartArea}>
                {[65, 45, 80, 55, 90, 70, 85, 60, 95, 75].map((h, i) => (
                  <div key={i} className={styles.bar} style={{ height: `${h}%` }} />
                ))}
              </div>
              <div className={styles.metricRow}>
                {[
                  { label: 'Revenue', value: '$48.2K', change: '+12.4%' },
                  { label: 'Users', value: '2,841', change: '+8.1%' },
                  { label: 'Conversion', value: '3.6%', change: '+0.4%' },
                ].map((m) => (
                  <div key={m.label} className={styles.metric}>
                    <span className={styles.metricLabel}>{m.label}</span>
                    <span className={styles.metricValue}>{m.value}</span>
                    <span className={styles.metricChange}>{m.change}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
