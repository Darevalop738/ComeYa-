
import React, { useState } from 'react';
import './ComedorForm.css';

interface ComedorFormProps {
  onSubmit?: (data: any) => void;
}

const ComedorForm: React.FC<ComedorFormProps> = ({ onSubmit }) => {
  const [nombre, setNombre] = useState('');
  const [direccion, setDireccion] = useState('');
  const [horarios, setHorarios] = useState('');
  const [latitud, setLatitud] = useState('');
  const [longitud, setLongitud] = useState('');
  const [creadoPor, setCreadoPor] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      nombre,
      direccion,
      horarios,
      latitud: latitud ? parseFloat(latitud) : undefined,
      longitud: longitud ? parseFloat(longitud) : undefined,
      creado_por: creadoPor ? parseInt(creadoPor) : undefined,
    };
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
      } else {
        alert('Error al registrar comedor');
      }
    } catch (error) {
      alert('Error de conexión con el backend');
    }
    if (onSubmit) onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit} className="comedor-form">
      <h2>Registrar Comedor</h2>
      
      <div className="form-group">
        <label>Nombre del Comedor *</label>
        <input 
          type="text" 
          value={nombre} 
          onChange={e => setNombre(e.target.value)} 
          placeholder="Ej: Comedor San Juan"
          required 
        />
      </div>

      <div className="form-group">
        <label>Dirección *</label>
        <input 
          type="text" 
          value={direccion} 
          onChange={e => setDireccion(e.target.value)} 
          placeholder="Ej: Av. Principal 123, Ciudad"
          required 
        />
      </div>

      <div className="form-group">
        <label>Horarios de Atención</label>
        <input 
          type="text" 
          value={horarios} 
          onChange={e => setHorarios(e.target.value)} 
          placeholder="Ej: Lunes a Viernes 12:00-14:00"
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Latitud</label>
          <input 
            type="number" 
            step="0.000001" 
            value={latitud} 
            onChange={e => setLatitud(e.target.value)} 
            placeholder="Ej: -12.046374"
          />
        </div>
        
        <div className="form-group">
          <label>Longitud</label>
          <input 
            type="number" 
            step="0.000001" 
            value={longitud} 
            onChange={e => setLongitud(e.target.value)} 
            placeholder="Ej: -77.042793"
          />
        </div>
      </div>

      <div className="form-group">
        <label>ID Usuario Creador *</label>
        <input 
          type="number" 
          value={creadoPor} 
          onChange={e => setCreadoPor(e.target.value)} 
          placeholder="Ej: 1"
          required 
        />
      </div>

      <button type="submit" className="submit-btn">
        🍽️ Registrar Comedor
      </button>
    </form>
  );
};

export default ComedorForm;
