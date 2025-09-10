import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // Simulación de login - aquí conectarías con tu API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Por ahora, cualquier email/password válido permite el acceso
      if (email && password) {
        localStorage.setItem('user', JSON.stringify({ email }));
        navigate('/dashboard');
      } else {
        alert('Por favor ingresa email y contraseña');
      }
    } catch (error) {
      alert('Error al iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-left">
        <div className="login-image">
          <div className="image-placeholder">
            <div className="children-eating">
              <div className="child-1"></div>
              <div className="child-2"></div>
              <div className="food-plate"></div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="login-right">
        <div className="login-form-container">
          <h1 className="login-title">COMEYA!</h1>
          
          <form onSubmit={handleSubmit} className="login-form">
            <div className="input-group">
              <input
                type="email"
                placeholder="EMAIL"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="login-input"
                required
              />
            </div>
            
            <div className="input-group">
              <input
                type="password"
                placeholder="PASSWORD"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="login-input"
                required
              />
            </div>
            
            <button 
              type="submit" 
              className="login-button"
              disabled={loading}
            >
              {loading ? 'INGRESANDO...' : 'INGRESAR'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;

