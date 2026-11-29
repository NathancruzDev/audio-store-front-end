import { useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { useCart } from '../context/Cartcontext';
import { useAuth } from '../context/Authcontext';
import { CreditCard, QrCode, CheckCircle2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/api';
import './Checkout.css';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

function StripeCheckoutForm({ totalPrice, onSuccess }) {
  const stripe = useStripe();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setIsProcessing(true);
    setErrorMessage('');

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      redirect: 'if_required',
    });

    if (error) {
      setErrorMessage(error.message || 'Falha ao processar o pagamento.');
      setIsProcessing(false);
    } else if (paymentIntent && paymentIntent.status === 'succeeded') {
      onSuccess();
    } else {
      // Para PIX ou métodos que aguardam confirmação assíncrona
      onSuccess();
    }
  };

  return (
    <form onSubmit={handlePaymentSubmit} style={{ marginTop: '16px' }}>
      <div style={{ marginBottom: '20px' }}>
        <PaymentElement />
      </div>

      {errorMessage && (
        <p style={{ color: '#f87171', fontSize: '13px', marginBottom: '12px' }}>
          {errorMessage}
        </p>
      )}

      <button type="submit" disabled={!stripe || isProcessing} className="btn-primary">
        {isProcessing
          ? 'Processando pagamento...'
          : `Confirmar Pagamento • R$ ${totalPrice.toFixed(2).replace('.', ',')}`}
      </button>
    </form>
  );
}

export default function Checkout() {
  const { cartItems, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [formPayment, setFormPayment] = useState('CARD');
  const [clientSecret, setClientSecret] = useState('');
  const [loadingIntent, setLoadingIntent] = useState(false);
  const [orderCompleted, setOrderCompleted] = useState(false);

  const handleCreatePaymentIntent = async () => {
    if (!user) {
      alert('Faça login antes de finalizar a compra.');
      navigate('/login');
      return;
    }

    setLoadingIntent(true);
    try {
     
      const response = await api.post('/api/payments/checkout', {
        paymentMethod: formPayment,
        items: cartItems.map((item) => ({
          productId: item.id,
          quantity: item.quantity,
        })),
      });

      setClientSecret(response.data.clientSecret);
    } catch (err) {
      console.error(err);
      alert('Erro ao iniciar pagamento no servidor. Verifique o console e o backend.');
    } finally {
      setLoadingIntent(false);
    }
  };

  const handleSuccess = () => {
    setOrderCompleted(true);
    clearCart();
  };

  if (orderCompleted) {
    return (
      <div className="success-box">
        <CheckCircle2 size={64} className="success-icon" />
        <h1 className="page-title">Pagamento Confirmado!</h1>
        <p className="page-subtitle">
          Seu pedido foi registrado com sucesso e já está sendo processado.
        </p>
        <Link to="/my-orders" className="btn-primary">
          Acompanhar Meus Pedidos
        </Link>
      </div>
    );
  }

  return (
    <div className="page-container--narrow">
      <h1 className="page-title">Finalizar Pedido</h1>

      <div className="checkout-grid">
        <div>
          <h2 className="section-heading">Forma de Pagamento</h2>
          <div className="payment-methods">
            <button
              type="button"
              disabled={!!clientSecret}
              onClick={() => setFormPayment('CARD')}
              className={`payment-option ${formPayment === 'CARD' ? 'payment-option--active' : ''}`}
            >
              <CreditCard size={16} />
              Cartão de Crédito
            </button>
            <button
              type="button"
              disabled={!!clientSecret}
              onClick={() => setFormPayment('PIX')}
              className={`payment-option ${formPayment === 'PIX' ? 'payment-option--active' : ''}`}
            >
              <QrCode size={16} />
              PIX
            </button>
          </div>

          {!clientSecret ? (
            <button
              type="button"
              onClick={handleCreatePaymentIntent}
              disabled={cartItems.length === 0 || loadingIntent}
              className="btn-primary"
            >
              {loadingIntent
                ? 'Gerando sessão segura...'
                : `Continuar para Pagamento • R$ ${totalPrice.toFixed(2).replace('.', ',')}`}
            </button>
          ) : (
            <Elements
              stripe={stripePromise}
              options={{
                clientSecret,
                appearance: { theme: 'night' },
              }}
            >
              <StripeCheckoutForm totalPrice={totalPrice} onSuccess={handleSuccess} />
            </Elements>
          )}
        </div>

        <div className="summary-card">
          <h2 className="section-heading">Resumo dos Itens</h2>
          <div className="summary-items">
            {cartItems.map((item) => (
              <div key={item.id} className="summary-row">
                <span>
                  {item.quantity}x {item.name}
                </span>
                <strong>R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}</strong>
              </div>
            ))}
          </div>
          <div className="summary-total">
            <span>Total</span>
            <span>R$ {totalPrice.toFixed(2).replace('.', ',')}</span>
          </div>
        </div>
      </div>
    </div>
  );
}