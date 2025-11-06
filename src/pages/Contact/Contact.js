import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import styles from './Contact.module.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    }, 3000);
  };

  return (
    <div className={styles.contact}>
      <div className={styles.hero}>
        <h1 className={`${styles.title} heading-1`}>Contact Us</h1>
        <p className={`${styles.subtitle} body-large`}>
          We'd love to hear from you
        </p>
      </div>

      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.info}>
            <h2 className={`${styles.infoTitle} heading-3`}>Get in Touch</h2>
            <p className={`${styles.infoText} body-regular`}>
              Have a question or want to make a reservation? Reach out to us and we'll get back to you as soon as possible.
            </p>

            <div className={styles.contactList}>
              <div className={styles.contactItem}>
                <div className={styles.iconWrapper}>
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="heading-4">Address</h3>
                  <p className="body-regular">123 Gourmet Street</p>
                  <p className="body-regular">Food City, FC 12345</p>
                </div>
              </div>

              <div className={styles.contactItem}>
                <div className={styles.iconWrapper}>
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="heading-4">Phone</h3>
                  <p className="body-regular">+1 (555) 123-4567</p>
                  <p className="body-small">Mon-Sun: 11:00 AM - 10:00 PM</p>
                </div>
              </div>

              <div className={styles.contactItem}>
                <div className={styles.iconWrapper}>
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="heading-4">Email</h3>
                  <p className="body-regular">info@tastethetradition.com</p>
                  <p className="body-regular">reservations@tastethetradition.com</p>
                </div>
              </div>

              <div className={styles.contactItem}>
                <div className={styles.iconWrapper}>
                  <Clock size={24} />
                </div>
                <div>
                  <h3 className="heading-4">Hours</h3>
                  <p className="body-regular">Lunch: 11:00 AM - 3:00 PM</p>
                  <p className="body-regular">Dinner: 5:00 PM - 10:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className={styles.form}>
            <h2 className={`${styles.formTitle} heading-3`}>Send us a Message</h2>

            {submitted && (
              <div className={styles.success}>
                Message sent successfully! We'll get back to you soon.
              </div>
            )}

            <div className={styles.field}>
              <label htmlFor="name" className={styles.label}>Name</label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                className={styles.input}
                placeholder="Your name"
                required
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="email" className={styles.label}>Email</label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                className={styles.input}
                placeholder="your@email.com"
                required
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="subject" className={styles.label}>Subject</label>
              <input
                id="subject"
                name="subject"
                type="text"
                value={formData.subject}
                onChange={handleChange}
                className={styles.input}
                placeholder="What is this about?"
                required
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="message" className={styles.label}>Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                className={styles.textarea}
                placeholder="Your message..."
                rows="6"
                required
              />
            </div>

            <button type="submit" className={styles.submitButton}>
              <Send size={20} />
              Send Message
            </button>
          </form>
        </div>

        <div className={styles.mapSection}>
          <h2 className={`${styles.mapTitle} heading-3`}>Find Us</h2>
          <div className={styles.map}>
            <iframe
              src="https://maps.google.com/maps?width=100%25&height=400&hl=en&q=40.7128,-74.0060&t=&z=14&ie=UTF8&iwloc=B&output=embed"
              width="100%"
              height="400"
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Restaurant location"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;