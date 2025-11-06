import { Link } from 'react-router-dom';
import { ArrowRight, Star, Clock, Award } from 'lucide-react';
import styles from './Home.module.css';
import heroImage from './hero.jpg'; // Relative path

const Home = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      rating: 5,
      text: 'An absolutely incredible dining experience! The attention to detail in every dish is remarkable.',
      avatar: 'https://i.pravatar.cc/150?img=1'
    },
    {
      id: 2,
      name: 'Michael Chen',
      rating: 5,
      text: 'The best restaurant in the city. The ambiance, service, and food are all exceptional.',
      avatar: 'https://i.pravatar.cc/150?img=2'
    },
    {
      id: 3,
      name: 'Emma Williams',
      rating: 5,
      text: 'Every visit is a culinary journey. The chef\'s creativity and passion shine through.',
      avatar: 'https://i.pravatar.cc/150?img=3'
    }
  ];

  const features = [
    {
      icon: <Award size={32} />,
      title: 'Award Winning',
      description: 'Recognized for culinary excellence and innovation'
    },
    {
      icon: <Clock size={32} />,
      title: 'Fresh Daily',
      description: 'Ingredients sourced fresh every morning'
    },
    {
      icon: <Star size={32} />,
      title: 'Expert Chefs',
      description: 'Trained in world-renowned culinary institutes'
    }
  ];

  return (
    <div className={styles.home}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay} />
        <img 
          src={heroImage} alt="Hero"
          className={styles.heroImage}
        />
        <div className={styles.heroContent}>
          <h1 className={`${styles.heroTitle} heading-1`}>Taste the Tradition</h1>
          <p className={`${styles.heroSubtitle} body-large`}>
            Where culinary artistry meets timeless elegance
          </p>
          <div className={styles.heroButtons}>
            <Link to="/menu" className={`${styles.primaryButton} glass`}>
              Explore Menu
              <ArrowRight size={20} />
            </Link>
            <Link to="/reservations" className={styles.secondaryButton}>
              Book a Table
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className={styles.features}>
        <div className={styles.container}>
          <div className={styles.featuresGrid}>
            {features.map((feature, index) => (
              <div key={index} className={styles.featureCard}>
                <div className={styles.featureIcon}>{feature.icon}</div>
                <h3 className={`${styles.featureTitle} heading-4`}>{feature.title}</h3>
                <p className={`${styles.featureText} body-regular`}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className={styles.aboutPreview}>
        <div className={styles.container}>
          <div className={styles.aboutGrid}>
            <div className={styles.aboutImages}>
              <img 
                src="https://images.unsplash.com/photo-1759521296013-559479e2a891?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw4fHxjaGVmJTIwa2l0Y2hlbiUyMGN1bGluYXJ5JTIwcHJvZmVzc2lvbmFsfGVufDB8MXx8fDE3NjI0MjExMzR8MA&ixlib=rb-4.1.0&q=85"
                alt="Professional chef by Zayed Ahmed Zadu on Unsplash"
                className={styles.aboutImage}
              />
            </div>
            <div className={styles.aboutContent}>
              <span className={`${styles.label} label`}>Our Story</span>
              <h2 className={`${styles.aboutTitle} heading-2`}>A Legacy of Culinary Excellence</h2>
              <p className={`${styles.aboutText} body-regular`}>
                For over two decades, we've been crafting unforgettable dining experiences. 
                Our passion for authentic flavors, combined with innovative techniques, 
                creates dishes that tell a story with every bite.
              </p>
              <p className={`${styles.aboutText} body-regular`}>
                Led by our award-winning chef, our team brings together traditional recipes 
                and modern culinary artistry to create a truly unique dining experience.
              </p>
              <Link to="/about" className={styles.linkButton}>
                Learn More About Us
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className={styles.testimonials}>
        <div className={styles.container}>
          <h2 className={`${styles.sectionTitle} heading-2`}>What Our Guests Say</h2>
          <div className={styles.testimonialsGrid}>
            {testimonials.map(testimonial => (
              <div key={testimonial.id} className={styles.testimonialCard}>
                <div className={styles.stars}>
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" />
                  ))}
                </div>
                <p className={`${styles.testimonialText} body-regular`}>"{testimonial.text}"</p>
                <div className={styles.testimonialAuthor}>
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    className={styles.avatar}
                  />
                  <span className={styles.authorName}>{testimonial.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.cta}>
        <div className={styles.container}>
          <div className={styles.ctaContent}>
            <h2 className={`${styles.ctaTitle} heading-2`}>Ready for an Unforgettable Experience?</h2>
            <p className={`${styles.ctaText} body-large`}>
              Reserve your table today and embark on a culinary journey
            </p>
            <Link to="/reservations" className={styles.ctaButton}>
              Make a Reservation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;