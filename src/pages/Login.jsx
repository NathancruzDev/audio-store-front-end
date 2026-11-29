import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/Authcontext';
import './Login.css';

export default function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate('/');
    } catch {
      alert('Backend offline ou credenciais inválidas. Use os botões de simulação abaixo para testar o visual!');
    }
  };

  const simulateLogin = (role) => {
    localStorage.setItem('token', 'token-visual-teste');
    localStorage.setItem('userEmail', role === 'ADMIN' ? 'admin@loja.com' : 'cliente@loja.com');
    localStorage.setItem('userRole', role);
    window.location.href = '/';
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h1 className="page-title">{isRegister ? 'Criar Conta' : 'Entrar na Loja'}</h1>
        <p className="page-subtitle">
          {isRegister
            ? 'Preencha seus dados para se cadastrar.'
            : 'Acesse sua conta para acompanhar pedidos e finalizar compras.'}
        </p>

        <form onSubmit={handleSubmit} className="auth-form">
          {isRegister && (
            <div>
              <label className="form-label">Nome Completo</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="form-input"
                placeholder="Ana Silva"
              />
            </div>
          )}

          <div>
            <label className="form-label">E-mail</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-input"
              placeholder="ana.silva@email.com"
            />
          </div>

          <div>
            <label className="form-label">Senha</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-input"
              placeholder="••••••••"
            />
          </div>

          <button type="submit" className="btn-primary btn-primary--square">
            {isRegister ? 'Cadastrar' : 'Entrar'}
          </button>
        </form>

        <div className="auth-switch">
          <button onClick={() => setIsRegister(!isRegister)} className="auth-switch-btn">
            {isRegister ? 'Já tem conta? Faça login' : 'Não tem conta? Cadastre-se'}
          </button>
        </div>

        <div className="preview-box">
          <p className="preview-label">Modo Preview Visual (Sem Backend)</p>
          <div className="preview-grid">
            <button type="button" onClick={() => simulateLogin('USER')} className="preview-btn-user">
              Simular Cliente
            </button>
            <button type="button" onClick={() => simulateLogin('ADMIN')} className="preview-btn-admin">
              Simular Admin
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}