import { Zap, Shield, BarChart3, Users, Globe, Layers } from 'lucide-react';
import styles from './Features.module.css';

const FEATURES = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Deploy in milliseconds with our globally distributed edge network. Zero cold starts, infinite scale.',
    color: '#f5a623',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'SOC 2 Type II certified with end-to-end encryption, SSO, and granular role-based access controls.',
    color: '#3ecf8e',
  },
  {
    icon: BarChart3,
    title: 'Deep Analytics',
    description: 'Real-time dashboards, custom reports, and AI-powered insights to help you make better decisions.',
    color: '#7c6af7',
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Multiplayer editing, threaded comments, and async workflows built for distributed teams.',
    color: '#f0609e',
  },
  {
    icon: Globe,
    title: 'Global CDN',
    description: 'Serve content from 200+ PoPs worldwide with automatic failover and smart routing.',
    color: '#3ecf8e',
  },
  {
    icon: Layers,
    title: 'Powerful Integrations',
    description: '300+ native integrations with your favorite tools. Build custom workflows with our open API.',
    color: '#7c6af7',
  },
];

export default function Features() {
  return (
    <section id="features" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Features</span>
          <h2 className={styles.title}>Everything you need to ship</h2>
          <p className={styles.subtitle}>
            A complete platform built for modern teams. No duct tape required.
          </p>
        </div>

        <div className={styles.grid}>
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.title} className={styles.card}>
                <div
                  className={styles.iconWrap}
                  style={{ background: `${feature.color}18`, border: `1px solid ${feature.color}30` }}
                >
                  <Icon size={22} style={{ color: feature.color }} />
                </div>
                <h3 className={styles.cardTitle}>{feature.title}</h3>
                <p className={styles.cardDesc}>{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
