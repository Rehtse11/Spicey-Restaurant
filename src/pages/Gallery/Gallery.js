import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './Gallery.module.css';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const images = [
    {
      id: 1,
      url: 'https://images.unsplash.com/photo-1734330931856-77cdf1b5bba9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwyfHxnb3VybWV0JTIwZm9vZCUyMGZpbmUlMjBkaW5pbmclMjBwbGF0ZWQlMjBkaXNoJTIwcmVzdGF1cmFudHxlbnwwfDB8fHwxNzYyNDIxMTM0fDA&ixlib=rb-4.1.0&q=85',
      alt: 'Elegant fine dining by Prithiviraj A on Unsplash',
      category: 'food'
    },
    {
      id: 2,
      url: 'https://images.unsplash.com/photo-1759038086841-506aae3e1545?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw1fHxyZXN0YXVyYW50JTIwaW50ZXJpb3IlMjBkaW5pbmclMjByb29tJTIwZWxlZ2FudCUyMGFtYmlhbmNlfGVufDB8MHx8fDE3NjI0MjExMzR8MA&ixlib=rb-4.1.0&q=85',
      alt: 'Restaurant interior by Neon Wang on Unsplash',
      category: 'ambiance'
    },
    {
      id: 3,
      url: 'https://images.unsplash.com/photo-1633237308525-cd587cf71926?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwyfHxzdGVhayUyMG1haW4lMjBjb3Vyc2UlMjBncmlsbGVkJTIwbWVhdHxlbnwwfDJ8fHwxNzYyNDIxMTM0fDA&ixlib=rb-4.1.0&q=85',
      alt: 'Grilled steak by behrouz sasani on Unsplash',
      category: 'food'
    },
    {
      id: 4,
      url: 'https://images.unsplash.com/photo-1738050132431-43a47d729def?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwzfHxraXRjaGVuJTIwY2hlZnMlMjBjb29raW5nJTIwcmVzdGF1cmFudHxlbnwwfDB8fHwxNzYyNDIxMTM5fDA&ixlib=rb-4.1.0&q=85',
      alt: 'Kitchen by Anisa Gauri on Unsplash',
      category: 'behind-scenes'
    },
    {
      id: 5,
      url: 'https://images.unsplash.com/photo-1708782340354-46c48848a3de?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMEl0YWxpYW4lMjBmb29kJTIwZ291cm1ldCUyMHBsYXRlZHxlbnwwfDJ8fHwxNzYyNDIxMTM0fDA&ixlib=rb-4.1.0&q=85',
      alt: 'Gourmet pasta by Rimsha Noor on Unsplash',
      category: 'food'
    },
    {
      id: 6,
      url: 'https://images.unsplash.com/photo-1761637604893-f049f46d2bcd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBjYWtlJTIwZGVzc2VydCUyMHBhc3RyeSUyMGdvdXJtZXR8ZW58MHwyfHx8MTc2MjQyMTEzNHww&ixlib=rb-4.1.0&q=85',
      alt: 'Chocolate dessert by Christian Agbede on Unsplash',
      category: 'food'
    },
    {
      id: 7,
      url: 'https://images.unsplash.com/photo-1676128923106-1f4bf988f347?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwyfHxraXRjaGVuJTIwY2hlZnMlMjBjb29raW5nJTIwcmVzdGF1cmFudHxlbnwwfDB8fHwxNzYyNDIxMTM5fDA&ixlib=rb-4.1.0&q=85',
      alt: 'Chefs working by hybridnighthawk on Unsplash',
      category: 'behind-scenes'
    },
    {
      id: 8,
      url: 'https://images.unsplash.com/photo-1676471905760-10fccb031a31?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw1fHxjb2NrdGFpbCUyMGRyaW5rJTIwYmV2ZXJhZ2UlMjBiYXJ8ZW58MHwyfHx8MTc2MjQyMTEzOHww&ixlib=rb-4.1.0&q=85',
      alt: 'Craft cocktail by Nima Naseri on Unsplash',
      category: 'food'
    },
    {
      id: 9,
      url: 'https://images.unsplash.com/photo-1538114147362-73afdeb1edea?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw3fHxyZXN0YXVyYW50JTIwaW50ZXJpb3IlMjBkaW5pbmclMjByb29tJTIwZWxlZ2FudCUyMGFtYmlhbmNlfGVufDB8MHx8fDE3NjI0MjExMzR8MA&ixlib=rb-4.1.0&q=85',
      alt: 'Dining room by Dennis Alvear Perez on Unsplash',
      category: 'ambiance'
    }
  ];

  const handlePrevious = () => {
    const currentIndex = images.findIndex(img => img.id === selectedImage.id);
    const previousIndex = currentIndex === 0 ? images.length - 1 : currentIndex - 1;
    setSelectedImage(images[previousIndex]);
  };

  const handleNext = () => {
    const currentIndex = images.findIndex(img => img.id === selectedImage.id);
    const nextIndex = currentIndex === images.length - 1 ? 0 : currentIndex + 1;
    setSelectedImage(images[nextIndex]);
  };

  return (
    <div className={styles.gallery}>
      <div className={styles.hero}>
        <h1 className={`${styles.title} heading-1`}>Gallery</h1>
        <p className={`${styles.subtitle} body-large`}>
          A visual journey through our culinary artistry
        </p>
      </div>

      <div className={styles.container}>
        <div className={styles.grid}>
          {images.map(image => (
            <div
              key={image.id}
              className={styles.imageCard}
              onClick={() => setSelectedImage(image)}
            >
              <img src={image.url} alt={image.alt} />
              <div className={styles.overlay}>
                <span className={styles.category}>{image.category.replace('-', ' ')}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedImage && (
        <div className={styles.lightbox} onClick={() => setSelectedImage(null)}>
          <button
            className={styles.closeButton}
            onClick={() => setSelectedImage(null)}
            aria-label="Close lightbox"
          >
            <X size={32} />
          </button>
          <button
            className={`${styles.navButton} ${styles.prevButton}`}
            onClick={(e) => {
              e.stopPropagation();
              handlePrevious();
            }}
            aria-label="Previous image"
          >
            <ChevronLeft size={32} />
          </button>
          <button
            className={`${styles.navButton} ${styles.nextButton}`}
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            aria-label="Next image"
          >
            <ChevronRight size={32} />
          </button>
          <div className={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
            <img src={selectedImage.url} alt={selectedImage.alt} />
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;