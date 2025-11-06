import { useState } from 'react';
import { Calendar, Clock, Users, Check } from 'lucide-react';
import styles from './Reservations.module.css';

const Reservations = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    specialRequests: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!formData.name || !formData.email || !formData.phone || !formData.date || !formData.time) {
      setError('Please fill in all required fields');
      return;
    }

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        guests: '2',
        specialRequests: ''
      });
    }, 5000);
  };

  const timeSlots = [
    '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
    '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
    '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM',
    '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM',
    '9:00 PM', '9:30 PM'
  ];

  if (submitted) {
    return (
      <div className={styles.reservations}>
        <div className={styles.container}>
          <div className={styles.success}>
            <div className={styles.successIcon}>
              <Check size={64} />
            </div>
            <h2 className={`${styles.successTitle} heading-2`}>Reservation Confirmed!</h2>
            <p className={`${styles.successText} body-large`}>
              Thank you for your reservation. We've sent a confirmation email to {formData.email}.
            </p>
            <p className={`${styles.successDetails} body-regular`}>
              We look forward to serving you on {formData.date} at {formData.time}.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.reservations}>
      <div className={styles.hero}>
        <h1 className={`${styles.title} heading-1`}>Make a Reservation</h1>
        <p className={`${styles.subtitle} body-large`}>
          Reserve your table for an unforgettable dining experience
        </p>
      </div>

      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.info}>
            <h2 className={`${styles.infoTitle} heading-3`}>Reservation Information</h2>
            <div className={styles.infoList}>
              <div className={styles.infoItem}>
                <Calendar size={24} />
                <div>
                  <h3 className="heading-4">Opening Hours</h3>
                  <p className="body-small">Lunch: 11:00 AM - 3:00 PM</p>
                  <p className="body-small">Dinner: 5:00 PM - 10:00 PM</p>
                </div>
              </div>
              <div className={styles.infoItem}>
                <Clock size={24} />
                <div>
                  <h3 className="heading-4">Reservation Policy</h3>
                  <p className="body-small">Reservations recommended</p>
                  <p className="body-small">24-hour cancellation policy</p>
                </div>
              </div>
              <div className={styles.infoItem}>
                <Users size={24} />
                <div>
                  <h3 className="heading-4">Group Bookings</h3>
                  <p className="body-small">For parties of 8 or more,</p>
                  <p className="body-small">please call us directly</p>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className={styles.form}>
            <h2 className={`${styles.formTitle} heading-3`}>Reservation Details</h2>

            {error && (
              <div className={styles.error}>
                {error}
              </div>
            )}

            <div className={styles.formGrid}>
              <div className={styles.field}>
                <label htmlFor="name" className={styles.label}>Full Name *</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  className={styles.input}
                  placeholder="John Doe"
                  required
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="email" className={styles.label}>Email *</label>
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
                <label htmlFor="phone" className={styles.label}>Phone *</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  className={styles.input}
                  placeholder="+1 (555) 123-4567"
                  required
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="guests" className={styles.label}>Number of Guests *</label>
                <select
                  id="guests"
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  className={styles.select}
                  required
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                    <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                  ))}
                </select>
              </div>

              <div className={styles.field}>
                <label htmlFor="date" className={styles.label}>Date *</label>
                <input
                  id="date"
                  name="date"
                  type="date"
                  value={formData.date}
                  onChange={handleChange}
                  className={styles.input}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="time" className={styles.label}>Time *</label>
                <select
                  id="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  className={styles.select}
                  required
                >
                  <option value="">Select a time</option>
                  {timeSlots.map(slot => (
                    <option key={slot} value={slot}>{slot}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor="specialRequests" className={styles.label}>Special Requests</label>
              <textarea
                id="specialRequests"
                name="specialRequests"
                value={formData.specialRequests}
                onChange={handleChange}
                className={styles.textarea}
                placeholder="Any dietary restrictions, allergies, or special occasions?"
                rows="4"
              />
            </div>

            <button type="submit" className={styles.submitButton}>
              Confirm Reservation
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Reservations;