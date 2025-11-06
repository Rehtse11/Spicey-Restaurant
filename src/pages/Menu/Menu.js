import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import styles from './Menu.module.css';

const Menu = () => {
  const [activeTab, setActiveTab] = useState('starters');
  const { addToCart } = useCart();

  const menuItems = {
    starters: [
      {
        id: 'starter-1',
        name: 'Truffle Bruschetta',
        description: 'Artisan bread topped with wild mushrooms, truffle oil, and aged parmesan',
        price: 18,
        image: 'https://images.unsplash.com/photo-1727198826762-8a2bd0cb107b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwZm9vZCUyMGZvb2QlMjBzdHlsaW5nJTIwY3VsaW5hcnklMjBkaXNofGVufDB8Mnx8fDE3NjI0MjExMzl8MA&ixlib=rb-4.1.0&q=85',
        imageAlt: 'Gourmet appetizer by Racha Debbech on Unsplash'
      },
      {
        id: 'starter-2',
        name: 'Seared Scallops',
        description: 'Pan-seared scallops with cauliflower puree and crispy pancetta',
        price: 24,
        image: 'https://images.unsplash.com/photo-1590944391918-8737b559b7ee?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw3fHxnb3VybWV0JTIwZm9vZCUyMGZvb2QlMjBzdHlsaW5nJTIwY3VsaW5hcnklMjBkaXNofGVufDB8Mnx8fDE3NjI0MjExMzl8MA&ixlib=rb-4.1.0&q=85',
        imageAlt: 'Beautiful food photography by Olga Drach on Unsplash'
      },
      {
        id: 'starter-3',
        name: 'Burrata Salad',
        description: 'Fresh burrata with heirloom tomatoes, basil, and balsamic reduction',
        price: 16,
        image: 'https://images.unsplash.com/photo-1642615698467-80ea8847e202?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw1fHxnb3VybWV0JTIwZm9vZCUyMGZvb2QlMjBzdHlsaW5nJTIwY3VsaW5hcnklMjBkaXNofGVufDB8Mnx8fDE3NjI0MjExMzl8MA&ixlib=rb-4.1.0&q=85',
        imageAlt: 'Artistic food styling by mk. s on Unsplash'
      }
    ],
    mains: [
      {
        id: 'main-1',
        name: 'Wagyu Beef Tenderloin',
        description: 'Prime wagyu beef with roasted vegetables and red wine reduction',
        price: 58,
        image: 'https://images.unsplash.com/photo-1633237308525-cd587cf71926?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwyfHxzdGVhayUyMG1haW4lMjBjb3Vyc2UlMjBncmlsbGVkJTIwbWVhdHxlbnwwfDJ8fHwxNzYyNDIxMTM0fDA&ixlib=rb-4.1.0&q=85',
        imageAlt: 'Grilled steak by behrouz sasani on Unsplash'
      },
      {
        id: 'main-2',
        name: 'Lobster Linguine',
        description: 'Fresh lobster with handmade linguine in a light tomato cream sauce',
        price: 48,
        image: 'https://images.unsplash.com/photo-1708782340354-46c48848a3de?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMEl0YWxpYW4lMjBmb29kJTIwZ291cm1ldCUyMHBsYXRlZHxlbnwwfDJ8fHwxNzYyNDIxMTM0fDA&ixlib=rb-4.1.0&q=85',
        imageAlt: 'Gourmet pasta by Rimsha Noor on Unsplash'
      },
      {
        id: 'main-3',
        name: 'Pan-Seared Sea Bass',
        description: 'Mediterranean sea bass with lemon butter sauce and seasonal vegetables',
        price: 42,
        image: 'https://images.unsplash.com/photo-1697898108745-bd718dcf41b2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw4fHxyZXN0YXVyYW50JTIwZm9vZCUyMHBsYXRlZCUyMGRpc2glMjBnb3VybWV0JTIwcHJlc2VudGF0aW9ufGVufDB8MHx8fDE3NjI0MjExMzl8MA&ixlib=rb-4.1.0&q=85',
        imageAlt: 'Restaurant dish by Matheen Faiz on Unsplash'
      }
    ],
    desserts: [
      {
        id: 'dessert-1',
        name: 'Chocolate Lava Cake',
        description: 'Warm chocolate cake with molten center, vanilla ice cream',
        price: 14,
        image: 'https://images.unsplash.com/photo-1761637604893-f049f46d2bcd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBjYWtlJTIwZGVzc2VydCUyMHBhc3RyeSUyMGdvdXJtZXR8ZW58MHwyfHx8MTc2MjQyMTEzNHww&ixlib=rb-4.1.0&q=85',
        imageAlt: 'Chocolate dessert by Christian Agbede on Unsplash'
      },
      {
        id: 'dessert-2',
        name: 'Tiramisu',
        description: 'Classic Italian dessert with espresso-soaked ladyfingers and mascarpone',
        price: 12,
        image: 'https://images.unsplash.com/photo-1726576915247-144ee3df86bb?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwzfHxjaG9jb2xhdGUlMjBjYWtlJTIwZGVzc2VydCUyMHBhc3RyeSUyMGdvdXJtZXR8ZW58MHwyfHx8MTc2MjQyMTEzNHww&ixlib=rb-4.1.0&q=85',
        imageAlt: 'Elegant pastry by Ellie Eshaghi on Unsplash'
      },
      {
        id: 'dessert-3',
        name: 'Crème Brûlée',
        description: 'Vanilla bean custard with caramelized sugar crust',
        price: 13,
        image: 'https://images.unsplash.com/photo-1710417529913-9a065c298971?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw2fHxjaG9jb2xhdGUlMjBjYWtlJTIwZGVzc2VydCUyMHBhc3RyeSUyMGdvdXJtZXR8ZW58MHwyfHx8MTc2MjQyMTEzNHww&ixlib=rb-4.1.0&q=85',
        imageAlt: 'Gourmet dessert by LUIZ CARLOS SANTI on Unsplash'
      }
    ],
    drinks: [
      {
        id: 'drink-1',
        name: 'Signature Cocktail',
        description: 'House special blend with premium spirits and fresh ingredients',
        price: 16,
        image: 'https://images.unsplash.com/photo-1676471905760-10fccb031a31?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw1fHxjb2NrdGFpbCUyMGRyaW5rJTIwYmV2ZXJhZ2UlMjBiYXJ8ZW58MHwyfHx8MTc2MjQyMTEzOHww&ixlib=rb-4.1.0&q=85',
        imageAlt: 'Craft cocktail by Nima Naseri on Unsplash'
      },
      {
        id: 'drink-2',
        name: 'Vintage Wine Selection',
        description: 'Curated selection of fine wines from our cellar',
        price: 22,
        image: 'https://images.unsplash.com/photo-1560963689-49e1effbf59b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxjb2NrdGFpbCUyMGRyaW5rJTIwYmV2ZXJhZ2UlMjBiYXJ8ZW58MHwyfHx8MTc2MjQyMTEzOHww&ixlib=rb-4.1.0&q=85',
        imageAlt: 'Elegant drinks by Louis Hansel on Unsplash'
      },
      {
        id: 'drink-3',
        name: 'Artisan Coffee',
        description: 'Freshly brewed specialty coffee from single-origin beans',
        price: 6,
        image: 'https://images.unsplash.com/photo-1607446046657-578dcbb955a1?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw0fHxjb2NrdGFpbCUyMGRyaW5rJTIwYmV2ZXJhZ2UlMjBiYXJ8ZW58MHwyfHx8MTc2MjQyMTEzOHww&ixlib=rb-4.1.0&q=85',
        imageAlt: 'Beverage by Kike Salazar N on Unsplash'
      }
    ]
  };

  const tabs = [
    { id: 'starters', label: 'Starters' },
    { id: 'mains', label: 'Mains' },
    { id: 'desserts', label: 'Desserts' },
    { id: 'drinks', label: 'Drinks' }
  ];

  const handleAddToCart = (item) => {
    addToCart(item);
  };

  return (
    <div className={styles.menu}>
      <div className={styles.hero}>
        <h1 className={`${styles.title} heading-1`}>Our Menu</h1>
        <p className={`${styles.subtitle} body-large`}>
          Discover our carefully crafted culinary creations
        </p>
      </div>

      <div className={styles.container}>
        <div className={styles.tabs}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`${styles.tab} ${activeTab === tab.id ? styles.activeTab : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className={styles.menuGrid}>
          {menuItems[activeTab].map(item => (
            <div key={item.id} className={styles.menuCard}>
              <div className={styles.imageWrapper}>
                <img 
                  src={item.image} 
                  alt={item.imageAlt}
                  className={styles.image}
                />
              </div>
              <div className={styles.content}>
                <div className={styles.header}>
                  <h3 className={`${styles.itemName} heading-4`}>{item.name}</h3>
                  <span className={styles.price}>${item.price}</span>
                </div>
                <p className={`${styles.description} body-small`}>{item.description}</p>
                <button 
                  className={styles.addButton}
                  onClick={() => handleAddToCart(item)}
                >
                  <Plus size={18} />
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Menu;