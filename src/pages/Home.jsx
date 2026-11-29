import { useState, useEffect } from 'react';
import ProductCard from '../components/Productcard';
import api from '../api/api';
import './Home.css';

import imgFonePreto from '../assets/Fones de Ouvido Sem Fio Pretos.png';
import imgFoneBranco from '../assets/Estojo Branco de Fones Sem Fio.png';
import imgCaixaPreta from '../assets/Caixa de Som Bluetooth Preta.png';
import imgCaixaCompacta from '../assets/Caixa de Som Bluetooth Compacta.png';

const PRODUCT_IMAGES_BY_ID = {
  1: imgFonePreto,
  2: imgFoneBranco,
  3: imgCaixaPreta,
  4: imgCaixaCompacta,
};

export default function Home() {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/products/getAllProducts')
      .then((res) => setProducts(res.data))
      .catch((err) => console.error('Erro ao buscar produtos:', err))
      .finally(() => setLoading(false));
  }, []);


  const categories = ['Todos', ...new Set(products.map((p) => p.category).filter(Boolean))];

  const filteredProducts =
    selectedCategory === 'Todos'
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <main className="page-container">
      <div className="category-bar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`category-pill ${selectedCategory === cat ? 'category-pill--active' : ''}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <p style={{ color: '#a3a3a3', fontSize: '14px' }}>Carregando produtos...</p>
      ) : (
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}