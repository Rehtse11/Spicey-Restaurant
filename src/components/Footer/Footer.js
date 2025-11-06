import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import styles from './Footer.module.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.column}>
            <h3 className={styles.title}>Spicey</h3>
            <p className={styles.description}>
              Experience fine dining at its best. Our passion for culinary excellence 
              and warm hospitality creates unforgettable moments.
            </p>
            <div className={styles.social}>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                <Facebook size={20} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                <Instagram size={20} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Quick Links</h4>
            <nav className={styles.links}>
              <Link to="/" className={styles.link}>Home</Link>
              <Link to="/menu" className={styles.link}>Menu</Link>
              <Link to="/shop" className={styles.link}>Shop</Link>
              <Link to="/about" className={styles.link}>About Us</Link>
              <Link to="/reservations" className={styles.link}>Reservations</Link>
              <Link to="/gallery" className={styles.link}>Gallery</Link>
            </nav>
          </div>

          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Contact</h4>
            <div className={styles.contact}>
              <div className={styles.contactItem}>
                <MapPin size={18} />
                <span>123 Gourmet Street, Food City, FC 12345</span>
              </div>
              <div className={styles.contactItem}>
                <Phone size={18} />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className={styles.contactItem}>
                <Mail size={18} />
                <span>info@tastethetradition.com</span>
              </div>
            </div>
          </div>

          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Newsletter</h4>
            <p className={styles.newsletterText}>
              Subscribe to receive updates, special offers, and culinary inspiration.
            </p>
            <form className={styles.newsletter}>
              <input
                type="email"
                placeholder="Your email"
                className={styles.input}
                required
              />
              <button type="submit" className={styles.button}>
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {currentYear} Taste the Tradition. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;