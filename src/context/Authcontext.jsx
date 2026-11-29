import { createContext, useState, useContext, useEffect } from 'react';
import api from '../api/api';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    const savedEmail = localStorage.getItem('userEmail');
    const savedRole = localStorage.getItem('userRole');

    if (savedToken && savedEmail) {
      setUser({
        email: savedEmail,
        role: savedRole || 'USER',
        isAdmin: savedRole === 'ADMIN' || savedRole === 'ROLE_ADMIN',
      });
    }
    setLoading(false);
  }, []);

  const login = async (emailAddress, password) => {
    const response = await api.post('/auth/login', { emailAddress, password });
    const token = response.data.token || response.data.password;
    const role = response.data.userRole || response.data.role || 'USER';

    localStorage.setItem('token', token);
    localStorage.setItem('userEmail', emailAddress);
    localStorage.setItem('userRole', role);

    setUser({
      email: emailAddress,
      role: role,
      isAdmin: role === 'ADMIN' || role === 'ROLE_ADMIN',
    });
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userRole');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isAdmin: user?.isAdmin || false, login, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);