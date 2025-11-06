import { Award, Users, Heart, Clock } from 'lucide-react';
import styles from './About.module.css';

const About = () => {
  const values = [
    {
      icon: <Award size={32} />,
      title: 'Excellence',
      description: 'We strive for perfection in every dish we create'
    },
    {
      icon: <Heart size={32} />,
      title: 'Passion',
      description: 'Our love for food drives everything we do'
    },
    {
      icon: <Users size={32} />,
      title: 'Community',
      description: 'Building connections through shared dining experiences'
    },
    {
      icon: <Clock size={32} />,
      title: 'Tradition',
      description: 'Honoring time-tested recipes with modern innovation'
    }
  ];

  return (
    <div className={styles.about}>
      <div className={styles.hero}>
        <h1 className={`${styles.title} heading-1`}>Our Story</h1>
        <p className={`${styles.subtitle} body-large`}>
          A legacy of culinary excellence spanning two decades
        </p>
      </div>

      <div className={styles.container}>
        <section className={styles.story}>
          <div className={styles.storyGrid}>
            <div className={styles.storyImage}>
              <img 
                src="https://images.unsplash.com/photo-1759038086841-506aae3e1545?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw1fHxyZXN0YXVyYW50JTIwaW50ZXJpb3IlMjBkaW5pbmclMjByb29tJTIwZWxlZ2FudCUyMGFtYmlhbmNlfGVufDB8MHx8fDE3NjI0MjExMzR8MA&ixlib=rb-4.1.0&q=85"
                alt="Elegant restaurant interior by Neon Wang on Unsplash"
              />
            </div>
            <div className={styles.storyContent}>
              <h2 className={`${styles.sectionTitle} heading-2`}>Where It All Began</h2>
              <p className={`${styles.text} body-regular`}>
                Founded in 2003, Taste the Tradition started as a small family-owned restaurant 
                with a simple mission: to bring authentic, high-quality cuisine to our community. 
                What began as a humble establishment has grown into an award-winning dining destination.
              </p>
              <p className={`${styles.text} body-regular`}>
                Our founder, Chef Alessandro Romano, brought with him generations of culinary 
                knowledge passed down through his family. His vision was to create a space where 
                traditional recipes meet contemporary techniques, resulting in dishes that honor 
                the past while embracing the future.
              </p>
              <p className={`${styles.text} body-regular`}>
                Today, we continue to uphold these values, sourcing the finest ingredients and 
                treating each dish as a work of art. Our commitment to excellence has earned us 
                recognition from food critics and loyal patrons alike.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.chef}>
          <div className={styles.chefGrid}>
            <div className={styles.chefContent}>
              <span className={`${styles.label} label`}>Meet Our Chef</span>
              <h2 className={`${styles.sectionTitle} heading-2`}>Chef Alessandro Romano</h2>
              <p className={`${styles.text} body-regular`}>
                With over 25 years of culinary experience, Chef Alessandro has trained in some 
                of the world's most prestigious kitchens. His innovative approach to traditional 
                cuisine has earned him numerous accolades, including three Michelin stars.
              </p>
              <p className={`${styles.text} body-regular`}>
                Chef Alessandro believes that great food starts with great ingredients. He 
                personally selects each component that goes into our dishes, working closely 
                with local farmers and artisans to ensure the highest quality.
              </p>
              <p className={`${styles.text} body-regular`}>
                His philosophy is simple: respect the ingredients, honor the traditions, and 
                never stop learning. This dedication to his craft is evident in every plate 
                that leaves our kitchen.
              </p>
            </div>
            <div className={styles.chefImage}>
              <img 
                src="https://images.unsplash.com/photo-1759521296013-559479e2a891?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw4fHxjaGVmJTIwa2l0Y2hlbiUyMGN1bGluYXJ5JTIwcHJvZmVzc2lvbmFsfGVufDB8MXx8fDE3NjI0MjExMzR8MA&ixlib=rb-4.1.0&q=85"
                alt="Professional chef by Zayed Ahmed Zadu on Unsplash"
              />
            </div>
          </div>
        </section>

        <section className={styles.values}>
          <h2 className={`${styles.sectionTitle} heading-2`}>Our Values</h2>
          <div className={styles.valuesGrid}>
            {values.map((value, index) => (
              <div key={index} className={styles.valueCard}>
                <div className={styles.valueIcon}>{value.icon}</div>
                <h3 className={`${styles.valueTitle} heading-4`}>{value.title}</h3>
                <p className={`${styles.valueText} body-regular`}>{value.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.awards}>
          <h2 className={`${styles.sectionTitle} heading-2`}>Awards & Recognition</h2>
          <div className={styles.awardsList}>
            <div className={styles.awardItem}>
              <div className={styles.awardYear}>2023</div>
              <div className={styles.awardDetails}>
                <h3 className="heading-4">Best Fine Dining Restaurant</h3>
                <p className="body-small">National Restaurant Awards</p>
              </div>
            </div>
            <div className={styles.awardItem}>
              <div className={styles.awardYear}>2022</div>
              <div className={styles.awardDetails}>
                <h3 className="heading-4">Three Michelin Stars</h3>
                <p className="body-small">Michelin Guide</p>
              </div>
            </div>
            <div className={styles.awardItem}>
              <div className={styles.awardYear}>2021</div>
              <div className={styles.awardDetails}>
                <h3 className="heading-4">Chef of the Year</h3>
                <p className="body-small">Culinary Excellence Awards</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;