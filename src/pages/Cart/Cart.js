import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import styles from './Cart.module.css';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className={styles.cart}>
        <div className={styles.container}>
          <div className={styles.empty}>
            <ShoppingBag size={64} className={styles.emptyIcon} />
            <h2 className={`${styles.emptyTitle} heading-2`}>Your cart is empty</h2>
            <p className={`${styles.emptyText} body-regular`}>
              Add some delicious items to get started
            </p>
            <Link to="/menu" className={styles.shopButton}>
              Browse Menu
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.cart}>
      <div className={styles.hero}>
        <h1 className={`${styles.title} heading-1`}>Shopping Cart</h1>
      </div>

      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.items}>
            {cartItems.map(item => (
              <div key={item.id} className={styles.cartItem}>
                <div className={styles.itemImage}>
                  {item.image && (
                    <img src={item.image} alt={item.name} />
                  )}
                </div>
                <div className={styles.itemDetails}>
                  <h3 className={`${styles.itemName} heading-4`}>{item.name}</h3>
                  {item.description && (
                    <p className={`${styles.itemDescription} body-small`}>{item.description}</p>
                  )}
                  <div className={styles.itemPrice}>${item.price}</div>
                </div>
                <div className={styles.itemActions}>
                  <div className={styles.quantity}>
                    <button
                      className={styles.quantityButton}
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      aria-label="Decrease quantity"
                    >
                      <Minus size={16} />
                    </button>
                    <span className={styles.quantityValue}>{item.quantity}</span>
                    <button
                      className={styles.quantityButton}
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      aria-label="Increase quantity"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  <button
                    className={styles.removeButton}
                    onClick={() => removeFromCart(item.id)}
                    aria-label="Remove item"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.summary}>
            <h2 className={`${styles.summaryTitle} heading-3`}>Order Summary</h2>
            <div className={styles.summaryRow}>
              <span className="body-regular">Subtotal</span>
              <span className={styles.summaryValue}>${getCartTotal().toFixed(2)}</span>
            </div>
            <div className={styles.summaryRow}>
              <span className="body-regular">Tax (10%)</span>
              <span className={styles.summaryValue}>${(getCartTotal() * 0.1).toFixed(2)}</span>
            </div>
            <div className={styles.summaryDivider} />
            <div className={styles.summaryRow}>
              <span className={`${styles.totalLabel} heading-4`}>Total</span>
              <span className={styles.totalValue}>${(getCartTotal() * 1.1).toFixed(2)}</span>
            </div>
            <button className={styles.checkoutButton}>
              Proceed to Checkout
            </button>
            <Link to="/menu" className={styles.continueButton}>
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;