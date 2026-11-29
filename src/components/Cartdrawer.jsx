import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/Cartcontext';
import './Cartdrawer.css';

export default function CartDrawer() {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    totalPrice,
  } = useCart();
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  const handleGoToCheckout = () => {
    setIsCartOpen(false);
    navigate('/checkout');
  };

  return (
    <div className="drawer-overlay">
      <div className="drawer-panel">
        <div className="drawer-header">
          <h2 className="drawer-title">Meu Carrinho</h2>
          <button onClick={() => setIsCartOpen(false)} className="drawer-close-btn">
            <X size={16} />
          </button>
        </div>

        <div className="drawer-body">
          {cartItems.length === 0 ? (
            <div className="drawer-empty">
              <ShoppingBag size={48} strokeWidth={1} />
              <p>Seu carrinho está vazio.</p>
            </div>
          ) : (
            <ul className="drawer-list">
              {cartItems.map((item) => (
                <li key={item.id} className="drawer-item">
                  <div className="drawer-item-info">
                    <img src={item.imageUrl} alt={item.name} className="drawer-item-img" />
                    <div>
                      <h3 className="drawer-item-name">{item.name}</h3>
                      <p className="drawer-item-price">
                        R$ {item.price.toFixed(2).replace('.', ',')}
                      </p>
                    </div>
                  </div>

                  <div className="drawer-controls">
                    <div className="qty-box">
                      <button onClick={() => updateQuantity(item.id, -1)} className="qty-btn">
                        <Minus size={12} />
                      </button>
                      <span className="qty-value">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)} className="qty-btn">
                        <Plus size={12} />
                      </button>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="remove-btn">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="drawer-footer">
            <div className="drawer-row">
              <span>Frete</span>
              <span>Calculado no checkout</span>
            </div>
            <div className="drawer-total">
              <span>Total</span>
              <span>R$ {totalPrice.toFixed(2).replace('.', ',')}</span>
            </div>
            <button onClick={handleGoToCheckout} className="btn-primary">
              Finalizar Compra
            </button>
          </div>
        )}
      </div>
    </div>
  );
}