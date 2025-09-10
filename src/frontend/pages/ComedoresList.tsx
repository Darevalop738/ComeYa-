import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './ComedoresList.css';

interface Comedor {
  id: number;
  nombre: string;
  direccion: string;
  horarios?: string;
  latitud?: number;
  longitud?: number;
  creado_por: number;
}

const ComedoresList: React.FC = () => {
  const [comedores, setComedores] = useState<Comedor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchComedores();
  }, []);

  const fetchComedores = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/comedores');
      if (response.ok) {
        const data = await response.json();
        setComedores(data);
      } else {
        setError('Error al cargar comedores');
      }
    } catch (err) {
      setError('Error de conexión');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('¿Estás seguro de eliminar este comedor?')) {
      try {
        const response = await fetch(`/api/comedores/${id}`, {
          method: 'DELETE',
        });
        if (response.ok) {
          setComedores(comedores.filter(c => c.id !== id));
        } else {
          alert('Error al eliminar comedor');
        }
      } catch (err) {
        alert('Error de conexión');
      }
    }
  };

  if (loading) {
    return (
      <div className="comedores-container">
        <div className="loading">Cargando comedores...</div>
      </div>
    );
  }

  return (
    <div className="comedores-container">
      <header className="comedores-header">
        <h1>Lista de Comedores</h1>
        <Link to="/comedores/crear" className="btn-primary">
          ➕ Crear Nuevo Comedor
        </Link>
      </header>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      <div className="comedores-grid">
        {comedores.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🍽️</div>
            <h3>No hay comedores registrados</h3>
            <p>Comienza creando tu primer comedor comunitario</p>
            <Link to="/comedores/crear" className="btn-primary">
              Crear Comedor
            </Link>
          </div>
        ) : (
          comedores.map((comedor) => (
            <div key={comedor.id} className="comedor-card">
              <div className="comedor-header">
                <h3>{comedor.nombre}</h3>
                <div className="comedor-actions">
                  <button 
                    onClick={() => handleDelete(comedor.id)}
                    className="btn-delete"
                    title="Eliminar"
                  >
                    🗑️
                  </button>
                </div>
              </div>
              
              <div className="comedor-info">
                <p><strong>📍 Dirección:</strong> {comedor.direccion}</p>
                {comedor.horarios && (
                  <p><strong>🕒 Horarios:</strong> {comedor.horarios}</p>
                )}
                {comedor.latitud && comedor.longitud && (
                  <p><strong>🗺️ Coordenadas:</strong> {comedor.latitud}, {comedor.longitud}</p>
                )}
                <p><strong>👤 Creado por:</strong> Usuario #{comedor.creado_por}</p>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="back-link">
        <Link to="/dashboard">← Volver al Dashboard</Link>
      </div>
    </div>
  );
};

export default ComedoresList;

