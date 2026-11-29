import { Plus } from 'lucide-react';
import { useCart } from '../context/Cartcontext';
import './Productcard.css';

export default function ProductCard({ product, featured = false }) {
  const { addToCart } = useCart();

  return (
    <div className={`product-card ${featured ? 'product-card--featured' : ''}`}>
      <div className="product-card-img-wrapper">
        <img src={product.imageUrl} alt={product.name} className="product-card-img" />
      </div>

      <div className="product-card-footer">
        <div className="product-pill">
          <span className="product-name">{product.name}</span>
          <span className="product-price-tag">
            R$ {product.price.toFixed(2).replace('.', ',')}
          </span>
        </div>

        <button
          onClick={() => addToCart(product)}
          title="Adicionar ao carrinho"
          className="product-add-btn"
        >
          <Plus size={16} />
        </button>
      </div>
    </div>
  );
}