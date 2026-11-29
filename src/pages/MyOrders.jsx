import { useState, useEffect } from 'react';
import api from '../api/api';
import './Myorders.css';

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/auth/my-requests')
      .then((res) => setOrders(res.data))
      .catch((err) => console.error('Erro ao buscar meus pedidos:', err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-container--narrow">
      <h1 className="page-title">Meus Pedidos</h1>
      <p className="page-subtitle">Histórico de compras vinculado à sua conta.</p>

      {loading ? (
        <p style={{ color: '#a3a3a3', fontSize: '14px' }}>Carregando pedidos...</p>
      ) : orders.length === 0 ? (
        <div className="orders-card">Você ainda não realizou nenhum pedido.</div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {orders.map((order) => (
            <div key={order.orderHash || order.id} className="orders-card">
              Pedido #{order.orderHash} — Status:{' '}
              <span className="status-paid">{order.status}</span> — R${' '}
              {Number(order.total || order.amount || 0).toFixed(2).replace('.', ',')}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}