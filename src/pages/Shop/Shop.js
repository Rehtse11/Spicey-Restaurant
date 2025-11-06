import { useState } from 'react';
import { Search, Plus } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import styles from './Shop.module.css';

const Shop = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { addToCart } = useCart();

  const products = [
    {
      id: 'shop-1',
      name: 'Gourmet Meal Kit',
      description: 'Complete meal kit with premium ingredients and chef instructions',
      price: 89,
      category: 'meal-kits',
      image: 'https://images.unsplash.com/photo-1590764035937-4aadb7bce322?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwyfHxtZWFsJTIwa2l0JTIwZm9vZCUyMGJveCUyMGluZ3JlZGllbnRzJTIwcGFja2FnaW5nfGVufDB8Mnx8fDE3NjI0MjExMzl8MA&ixlib=rb-4.1.0&q=85',
      imageAlt: 'Meal kit by LikeMeat on Unsplash'
    },
    {
      id: 'shop-2',
      name: 'Truffle Sauce',
      description: 'Artisan truffle-infused sauce, perfect for pasta and meats',
      price: 28,
      category: 'sauces',
      image: 'https://images.unsplash.com/photo-1691480208637-6ed63aac6694?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxzYXVjZSUyMGJvdHRsZSUyMGNvbmRpbWVudCUyMGdvdXJtZXQlMjBwcm9kdWN0fGVufDB8Mnx8fDE3NjI0MjExMzl8MA&ixlib=rb-4.1.0&q=85',
      imageAlt: 'Gourmet sauce by personalgraphic.com on Unsplash'
    },
    {
      id: 'shop-3',
      name: 'Chef\'s Apron',
      description: 'Professional-grade apron with our signature branding',
      price: 45,
      category: 'merchandise',
      image: 'https://images.unsplash.com/photo-1719488134786-a4c273733931?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw5fHxtZWFsJTIwa2l0JTIwZm9vZCUyMGJveCUyMGluZ3JlZGllbnRzJTIwcGFja2FnaW5nfGVufDB8Mnx8fDE3NjI0MjExMzl8MA&ixlib=rb-4.1.0&q=85',
      imageAlt: 'Product packaging by Zemos on Unsplash'
    },
    {
      id: 'shop-4',
      name: 'Signature Spice Blend',
      description: 'Our secret blend of premium spices used in signature dishes',
      price: 22,
      category: 'sauces',
      image: 'https://images.unsplash.com/photo-1734163174650-11b4262f77b5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwyfHxzYXVjZSUyMGJvdHRsZSUyMGNvbmRpbWVudCUyMGdvdXJtZXQlMjBwcm9kdWN0fGVufDB8Mnx8fDE3NjI0MjExMzl8MA&ixlib=rb-4.1.0&q=85',
      imageAlt: 'Artisan product by Tuan Nguyen on Unsplash'
    },
    {
      id: 'shop-5',
      name: 'Premium Meal Kit Deluxe',
      description: 'Luxury meal kit featuring wagyu beef and premium seafood',
      price: 149,
      category: 'meal-kits',
      image: 'https://images.unsplash.com/photo-1716817276042-21a922e2a8bc?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxtZWFsJTIwa2l0JTIwZm9vZCUyMGJveCUyMGluZ3JlZGllbnRzJTIwcGFja2FnaW5nfGVufDB8Mnx8fDE3NjI0MjExMzl8MA&ixlib=rb-4.1.0&q=85',
      imageAlt: 'Meal kit by Alexander Lyashkov on Unsplash'
    },
    {
      id: 'shop-6',
      name: 'Olive Oil Collection',
      description: 'Set of three premium extra virgin olive oils',
      price: 65,
      category: 'sauces',
      image: 'https://images.unsplash.com/photo-1646793150148-20f9f061a8cc?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwzfHxzYXVjZSUyMGJvdHRsZSUyMGNvbmRpbWVudCUyMGdvdXJtZXQlMjBwcm9kdWN0fGVufDB8Mnx8fDE3NjI0MjExMzl8MA&ixlib=rb-4.1.0&q=85',
      imageAlt: 'Gourmet condiment by Kouji Tsuru on Unsplash'
    }
  ];

  const categories = [
    { id: 'all', label: 'All Products' },
    { id: 'meal-kits', label: 'Meal Kits' },
    { id: 'sauces', label: 'Sauces & Condiments' },
    { id: 'merchandise', label: 'Merchandise' }
  ];

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className={styles.shop}>
      <div className={styles.hero}>
        <h1 className={`${styles.title} heading-1`}>Shop</h1>
        <p className={`${styles.subtitle} body-large`}>
          Bring our culinary excellence to your home
        </p>
      </div>

      <div className={styles.container}>
        <div className={styles.filters}>
          <div className={styles.searchWrapper}>
            <Search size={20} className={styles.searchIcon} />
            <input
              type="text"
              placeholder="Search products..."
              className={styles.searchInput}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className={styles.categories}>
            {categories.map(category => (
              <button
                key={category.id}
                className={`${styles.categoryButton} ${selectedCategory === category.id ? styles.active : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.productsGrid}>
          {filteredProducts.map(product => (
            <div key={product.id} className={styles.productCard}>
              <div className={styles.imageWrapper}>
                <img 
                  src={product.image} 
                  alt={product.imageAlt}
                  className={styles.image}
                />
              </div>
              <div className={styles.content}>
                <h3 className={`${styles.productName} heading-4`}>{product.name}</h3>
                <p className={`${styles.description} body-small`}>{product.description}</p>
                <div className={styles.footer}>
                  <span className={styles.price}>${product.price}</span>
                  <button 
                    className={styles.addButton}
                    onClick={() => addToCart(product)}
                  >
                    <Plus size={18} />
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className={styles.empty}>
            <p className="body-large">No products found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Shop;