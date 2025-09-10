import React from 'react';
import { Link } from 'react-router-dom';
import './Dashboard.css';

const Dashboard: React.FC = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  return (
    <div className="dashboard-container">
      <div className="dashboard-welcome">
        <h1>¡Bienvenido, {user.name || user.email}!</h1>
        <p>Gestiona comedores comunitarios de manera eficiente</p>
      </div>

      <div className="dashboard-cards">
        <Link to="/comedores" className="dashboard-card">
          <div className="card-icon">🍽️</div>
          <h3>Comedores</h3>
          <p>Gestionar comedores comunitarios</p>
          <span className="card-arrow">→</span>
        </Link>

        <Link to="/comedores/crear" className="dashboard-card">
          <div className="card-icon">➕</div>
          <h3>Crear Comedor</h3>
          <p>Registrar nuevo comedor</p>
          <span className="card-arrow">→</span>
        </Link>

        <Link to="/mapa" className="dashboard-card">
          <div className="card-icon">🗺️</div>
          <h3>Mapa</h3>
          <p>Ver comedores en el mapa</p>
          <span className="card-arrow">→</span>
        </Link>

        <Link to="/estadisticas" className="dashboard-card">
          <div className="card-icon">📊</div>
          <h3>Estadísticas</h3>
          <p>Ver reportes y métricas</p>
          <span className="card-arrow">→</span>
        </Link>

        <Link to="/usuarios" className="dashboard-card">
          <div className="card-icon">👥</div>
          <h3>Usuarios</h3>
          <p>Gestionar usuarios del sistema</p>
          <span className="card-arrow">→</span>
        </Link>

        <Link to="/perfil" className="dashboard-card">
          <div className="card-icon">👤</div>
          <h3>Mi Perfil</h3>
          <p>Configurar perfil personal</p>
          <span className="card-arrow">→</span>
        </Link>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-icon">🍽️</div>
          <div className="stat-content">
            <h3>156</h3>
            <p>Comedores Registrados</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <h3>142</h3>
            <p>Comedores Activos</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3>2,340</h3>
            <p>Usuarios Registrados</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">⭐</div>
          <div className="stat-content">
            <h3>4.8</h3>
            <p>Calificación Promedio</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
