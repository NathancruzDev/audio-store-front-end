import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, ShieldCheck, Users, PackageSearch, LogOut, User } from 'lucide-react';
import { useAuth } from '../context/Authcontext';
import { useCart } from '../context/Cartcontext';
import './Navbar.css';

export default function Navbar() {
  const { user, isAdmin, logout } = useAuth();
  const { totalItems, setIsCartOpen } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="navbar-left">
          <Link to="/" className="navbar-logo">
            <div className="navbar-logo-icon">▲</div>
            <span>MINHA LOJA</span>
          </Link>

          <nav className="navbar-links">
            <Link to="/" className="navbar-link">
              Produtos
            </Link>
            {user && (
              <Link to="/my-orders" className="navbar-link">
                Meus Pedidos
              </Link>
            )}
          </nav>
        </div>

        <div className="navbar-right">
          {isAdmin && (
            <div className="admin-toolbar">
              <span className="admin-badge">
                <ShieldCheck size={16} />
                ADMIN:
              </span>

              <Link to="/admin?tab=users" className="admin-btn">
                <Users size={14} color="#fbbf24" />
                Consultar Usuários
              </Link>

              <Link to="/admin?tab=orders" className="admin-btn">
                <PackageSearch size={14} color="#fbbf24" />
                Relatório Geral
              </Link>
            </div>
          )}

          {user ? (
            <button onClick={handleLogout} title="Sair da conta" className="nav-action-btn">
              <LogOut size={16} />
              <span>Sair</span>
            </button>
          ) : (
            <Link to="/login" className="nav-action-btn">
              <User size={16} />
              <span>Entrar</span>
            </Link>
          )}

          <button onClick={() => setIsCartOpen(true)} className="cart-btn">
            <ShoppingBag size={16} />
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}