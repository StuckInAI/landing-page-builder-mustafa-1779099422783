import { Quote } from 'lucide-react';
import styles from './Testimonials.module.css';

const TESTIMONIALS = [
  {
    name: 'Sarah Chen',
    role: 'CTO',
    company: 'Verve Health',
    initials: 'SC',
    color: '#7c6af7',
    quote:
      'Luminary cut our deployment time by 80%. What used to take our team a full day now happens in under two hours. It\'s become the backbone of our entire engineering workflow.',
  },
  {
    name: 'Marcus Williams',
    role: 'Head of Product',
    company: 'Orbit Finance',
    initials: 'MW',
    color: '#f0609e',
    quote:
      'The collaboration features are unlike anything I\'ve used before. Our remote team finally feels like we\'re in the same room. Ship velocity tripled in our first month.',
  },
  {
    name: 'Priya Nair',
    role: 'Engineering Lead',
    company: 'Beacon AI',
    initials: 'PN',
    color: '#3ecf8e',
    quote:
      'We evaluated 12 platforms before choosing Luminary. Nothing comes close to the depth of analytics and the quality of the developer experience. Absolute game-changer.',
  },
  {
    name: 'James Okoye',
    role: 'Founder & CEO',
    company: 'Stackr',
    initials: 'JO',
    color: '#f5a623',
    quote:
      'As a solo founder, Luminary gives me the leverage of a 10-person team. I shipped my MVP in a weekend and had paying customers by Monday. Incredible product.',
  },
  {
    name: 'Lena Müller',
    role: 'VP Engineering',
    company: 'Flowdesk',
    initials: 'LM',
    color: '#7c6af7',
    quote:
      'Security and compliance were our biggest concerns. Luminary\'s enterprise controls gave us everything we needed to pass our SOC 2 audit without breaking a sweat.',
  },
  {
    name: 'David Park',
    role: 'Design Lead',
    company: 'Nimble Studio',
    initials: 'DP',
    color: '#f0609e',
    quote:
      'I never thought I\'d say a developer tool has great UX, but here we are. Luminary is genuinely beautiful and a pleasure to use every single day.',
  },
];

export default function Testimonials() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Testimonials</span>
          <h2 className={styles.title}>Loved by builders worldwide</h2>
          <p className={styles.subtitle}>
            Don't take our word for it. Here's what teams using Luminary have to say.
          </p>
        </div>

        <div className={styles.grid}>
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className={styles.card}>
              <Quote size={20} className={styles.quoteIcon} />
              <p className={styles.quote}>{t.quote}</p>
              <div className={styles.author}>
                <div
                  className={styles.avatar}
                  style={{ background: `${t.color}22`, border: `1px solid ${t.color}44`, color: t.color }}
                >
                  {t.initials}
                </div>
                <div className={styles.authorInfo}>
                  <span className={styles.authorName}>{t.name}</span>
                  <span className={styles.authorRole}>{t.role}, {t.company}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
