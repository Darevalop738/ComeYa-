import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ComedorForm from '../ComedorForm';
import './ComedoresCreate.css';

const ComedoresCreate: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (data: any) => {
    setLoading(true);
    try {
      const response = await fetch('/api/comedores', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      
      if (response.ok) {
        alert('Comedor registrado exitosamente!');
        navigate('/comedores');
      } else {
        alert('Error al registrar comedor');
      }
    } catch (error) {
      alert('Error de conexión con el backend');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="comedores-create-container">
      <header className="comedores-create-header">
        <h1>Crear Nuevo Comedor</h1>
        <button 
          onClick={() => navigate('/comedores')}
          className="btn-secondary"
        >
          ← Volver a Lista
        </button>
      </header>

      <div className="comedores-create-content">
        <div className="form-container">
          <ComedorForm onSubmit={handleSubmit} />
          {loading && (
            <div className="loading-overlay">
              <div className="loading-spinner"></div>
              <p>Registrando comedor...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ComedoresCreate;

