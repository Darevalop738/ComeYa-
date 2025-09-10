import React, { useState, useEffect } from 'react';
import './Map.css';

interface Comedor {
  id: number;
  nombre: string;
  direccion: string;
  latitud: number;
  longitud: number;
  horarios?: string;
  activo: boolean;
  calificacion: number;
}

const Map: React.FC = () => {
  const [comedores, setComedores] = useState<Comedor[]>([]);
  const [selectedComedor, setSelectedComedor] = useState<Comedor | null>(null);
  const [loading, setLoading] = useState(true);
  const [mapView, setMapView] = useState<'map' | 'list'>('map');

  useEffect(() => {
    // Simular carga de comedores con coordenadas
    setTimeout(() => {
      setComedores([
        {
          id: 1,
          nombre: 'Comedor San Juan',
          direccion: 'Av. San Juan 123, Lima',
          latitud: -12.046374,
          longitud: -77.042793,
          horarios: 'Lunes a Viernes 12:00-14:00',
          activo: true,
          calificacion: 4.8
        },
        {
          id: 2,
          nombre: 'Comedor Los Olivos',
          direccion: 'Jr. Los Olivos 456, Lima',
          latitud: -12.056374,
          longitud: -77.052793,
          horarios: 'Todos los días 11:30-15:00',
          activo: true,
          calificacion: 4.5
        },
        {
          id: 3,
          nombre: 'Comedor Villa El Salvador',
          direccion: 'Av. Villa El Salvador 789, Lima',
          latitud: -12.036374,
          longitud: -77.032793,
          horarios: 'Lunes a Sábado 12:00-16:00',
          activo: false,
          calificacion: 4.2
        },
        {
          id: 4,
          nombre: 'Comedor San Miguel',
          direccion: 'Av. La Marina 321, Lima',
          latitud: -12.066374,
          longitud: -77.062793,
          horarios: 'Lunes a Viernes 11:00-14:30',
          activo: true,
          calificacion: 4.9
        },
        {
          id: 5,
          nombre: 'Comedor Callao',
          direccion: 'Av. Grau 654, Callao',
          latitud: -12.056374,
          longitud: -77.132793,
          horarios: 'Todos los días 12:00-15:00',
          activo: true,
          calificacion: 4.6
        }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const getStatusColor = (activo: boolean) => {
    return activo ? '#28a745' : '#dc3545';
  };

  const getStatusText = (activo: boolean) => {
    return activo ? 'Activo' : 'Inactivo';
  };

  const renderStars = (calificacion: number) => {
    return '⭐'.repeat(Math.floor(calificacion)) + '☆'.repeat(5 - Math.floor(calificacion));
  };

  if (loading) {
    return (
      <div className="map-container">
        <div className="loading">Cargando mapa de comedores...</div>
      </div>
    );
  }

  return (
    <div className="map-container">
      <div className="map-header">
        <h1>🗺️ Mapa de Comedores</h1>
        <div className="view-controls">
          <button 
            className={`view-btn ${mapView === 'map' ? 'active' : ''}`}
            onClick={() => setMapView('map')}
          >
            🗺️ Mapa
          </button>
          <button 
            className={`view-btn ${mapView === 'list' ? 'active' : ''}`}
            onClick={() => setMapView('list')}
          >
            📋 Lista
          </button>
        </div>
      </div>

      <div className="map-content">
        {mapView === 'map' ? (
          <div className="map-view">
            <div className="map-placeholder">
              <div className="map-mockup">
                <h3>🗺️ Mapa Interactivo</h3>
                <p>Aquí se mostraría el mapa con los comedores marcados</p>
                <div className="map-stats">
                  <div className="map-stat">
                    <span className="stat-number">{comedores.length}</span>
                    <span className="stat-label">Comedores</span>
                  </div>
                  <div className="map-stat">
                    <span className="stat-number">{comedores.filter(c => c.activo).length}</span>
                    <span className="stat-label">Activos</span>
                  </div>
                  <div className="map-stat">
                    <span className="stat-number">{(comedores.reduce((acc, c) => acc + c.calificacion, 0) / comedores.length).toFixed(1)}</span>
                    <span className="stat-label">Calificación Promedio</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="comedores-sidebar">
              <h3>Comedores Cercanos</h3>
              <div className="comedores-list">
                {comedores.map((comedor) => (
                  <div 
                    key={comedor.id} 
                    className={`comedor-item ${selectedComedor?.id === comedor.id ? 'selected' : ''}`}
                    onClick={() => setSelectedComedor(comedor)}
                  >
                    <div className="comedor-header">
                      <h4>{comedor.nombre}</h4>
                      <span 
                        className="status-badge"
                        style={{ backgroundColor: getStatusColor(comedor.activo) }}
                      >
                        {getStatusText(comedor.activo)}
                      </span>
                    </div>
                    <p className="comedor-address">{comedor.direccion}</p>
                    <div className="comedor-rating">
                      {renderStars(comedor.calificacion)} ({comedor.calificacion})
                    </div>
                    {comedor.horarios && (
                      <p className="comedor-hours">🕒 {comedor.horarios}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="list-view">
            <div className="list-header">
              <h3>Lista de Comedores</h3>
              <div className="list-filters">
                <select className="filter-select">
                  <option value="all">Todos</option>
                  <option value="active">Solo Activos</option>
                  <option value="inactive">Solo Inactivos</option>
                </select>
              </div>
            </div>
            
            <div className="comedores-grid">
              {comedores.map((comedor) => (
                <div key={comedor.id} className="comedor-card">
                  <div className="comedor-card-header">
                    <h4>{comedor.nombre}</h4>
                    <span 
                      className="status-badge"
                      style={{ backgroundColor: getStatusColor(comedor.activo) }}
                    >
                      {getStatusText(comedor.activo)}
                    </span>
                  </div>
                  
                  <div className="comedor-card-body">
                    <p className="comedor-address">📍 {comedor.direccion}</p>
                    
                    <div className="comedor-rating">
                      <span>⭐ {renderStars(comedor.calificacion)}</span>
                      <span className="rating-number">({comedor.calificacion})</span>
                    </div>
                    
                    {comedor.horarios && (
                      <p className="comedor-hours">🕒 {comedor.horarios}</p>
                    )}
                    
                    <div className="comedor-coordinates">
                      <span>📍 {comedor.latitud.toFixed(6)}, {comedor.longitud.toFixed(6)}</span>
                    </div>
                  </div>
                  
                  <div className="comedor-card-actions">
                    <button className="action-btn primary">Ver Detalles</button>
                    <button className="action-btn secondary">Editar</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {selectedComedor && (
        <div className="comedor-modal">
          <div className="modal-content">
            <div className="modal-header">
              <h3>{selectedComedor.nombre}</h3>
              <button 
                className="close-btn"
                onClick={() => setSelectedComedor(null)}
              >
                ✕
              </button>
            </div>
            
            <div className="modal-body">
              <div className="comedor-details">
                <p><strong>📍 Dirección:</strong> {selectedComedor.direccion}</p>
                <p><strong>🕒 Horarios:</strong> {selectedComedor.horarios || 'No especificado'}</p>
                <p><strong>⭐ Calificación:</strong> {renderStars(selectedComedor.calificacion)} ({selectedComedor.calificacion})</p>
                <p><strong>📊 Estado:</strong> 
                  <span 
                    className="status-text"
                    style={{ color: getStatusColor(selectedComedor.activo) }}
                  >
                    {getStatusText(selectedComedor.activo)}
                  </span>
                </p>
                <p><strong>🗺️ Coordenadas:</strong> {selectedComedor.latitud}, {selectedComedor.longitud}</p>
              </div>
            </div>
            
            <div className="modal-footer">
              <button className="action-btn primary">Ver en Mapa</button>
              <button className="action-btn secondary">Editar Comedor</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Map;

