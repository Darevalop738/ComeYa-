import React, { useState } from 'react';
import './Profile.css';

const Profile: React.FC = () => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : { email: '', name: '', phone: '' };
  });
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user.name || '',
    email: user.email || '',
    phone: user.phone || '',
    address: user.address || '',
    role: user.role || 'Usuario'
  });

  const handleSave = () => {
    const updatedUser = { ...user, ...formData };
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
    setIsEditing(false);
    alert('Perfil actualizado exitosamente');
  };

  const handleCancel = () => {
    setFormData({
      name: user.name || '',
      email: user.email || '',
      phone: user.phone || '',
      address: user.address || '',
      role: user.role || 'Usuario'
    });
    setIsEditing(false);
  };

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h1>Mi Perfil</h1>
        <button 
          onClick={() => setIsEditing(!isEditing)}
          className="edit-btn"
        >
          {isEditing ? 'Cancelar' : '✏️ Editar'}
        </button>
      </div>

      <div className="profile-content">
        <div className="profile-card">
          <div className="profile-avatar">
            <div className="avatar-circle">
              {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
            </div>
            <h2>{user.name || 'Usuario'}</h2>
            <p className="user-role">{formData.role}</p>
          </div>

          <div className="profile-info">
            {isEditing ? (
              <div className="edit-form">
                <div className="form-group">
                  <label>Nombre Completo</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="Ingresa tu nombre completo"
                  />
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="tu@email.com"
                  />
                </div>

                <div className="form-group">
                  <label>Teléfono</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    placeholder="+51 999 999 999"
                  />
                </div>

                <div className="form-group">
                  <label>Dirección</label>
                  <textarea
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                    placeholder="Tu dirección completa"
                    rows={3}
                  />
                </div>

                <div className="form-actions">
                  <button onClick={handleSave} className="save-btn">
                    💾 Guardar Cambios
                  </button>
                  <button onClick={handleCancel} className="cancel-btn">
                    ❌ Cancelar
                  </button>
                </div>
              </div>
            ) : (
              <div className="info-display">
                <div className="info-item">
                  <span className="info-label">📧 Email:</span>
                  <span className="info-value">{user.email || 'No especificado'}</span>
                </div>

                <div className="info-item">
                  <span className="info-label">📱 Teléfono:</span>
                  <span className="info-value">{user.phone || 'No especificado'}</span>
                </div>

                <div className="info-item">
                  <span className="info-label">📍 Dirección:</span>
                  <span className="info-value">{user.address || 'No especificada'}</span>
                </div>

                <div className="info-item">
                  <span className="info-label">👤 Rol:</span>
                  <span className="info-value">{formData.role}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="profile-stats">
          <h3>Estadísticas de Actividad</h3>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">🍽️</div>
              <div className="stat-info">
                <span className="stat-number">12</span>
                <span className="stat-label">Comedores Creados</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">📅</div>
              <div className="stat-info">
                <span className="stat-number">45</span>
                <span className="stat-label">Días Activo</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">⭐</div>
              <div className="stat-info">
                <span className="stat-number">4.8</span>
                <span className="stat-label">Calificación</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

