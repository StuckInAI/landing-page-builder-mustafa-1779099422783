import { Zap, Twitter, Github, Linkedin } from 'lucide-react';
import styles from './Footer.module.css';

const LINKS = {
  Product: ['Features', 'Pricing', 'Changelog', 'Roadmap', 'Status'],
  Company: ['About', 'Blog', 'Careers', 'Press', 'Contact'],
  Resources: ['Documentation', 'API Reference', 'Guides', 'Community', 'Support'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR'],
};

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <a href="#" className={styles.logo}>
              <Zap size={20} className={styles.logoIcon} />
              <span>Luminary</span>
            </a>
            <p className={styles.tagline}>
              The platform for modern teams to build, collaborate, and ship faster.
            </p>
            <div className={styles.socials}>
              <a href="#" className={styles.social} aria-label="Twitter">
                <Twitter size={18} />
              </a>
              <a href="#" className={styles.social} aria-label="GitHub">
                <Github size={18} />
              </a>
              <a href="#" className={styles.social} aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div className={styles.links}>
            {Object.entries(LINKS).map(([category, items]) => (
              <div key={category} className={styles.linkGroup}>
                <h4 className={styles.groupTitle}>{category}</h4>
                <ul className={styles.linkList}>
                  {items.map((item) => (
                    <li key={item}>
                      <a href="#" className={styles.link}>{item}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} Luminary, Inc. All rights reserved.
          </p>
          <p className={styles.madeWith}>Built with ❤️ for builders worldwide.</p>
        </div>
      </div>
    </footer>
  );
}
