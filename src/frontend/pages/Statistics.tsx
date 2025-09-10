import React, { useState, useEffect } from 'react';
import './Statistics.css';

interface StatData {
  totalComedores: number;
  comedoresActivos: number;
  totalUsuarios: number;
  comedoresPorRegion: { region: string; count: number }[];
  crecimientoMensual: { mes: string; comedores: number }[];
}

const Statistics: React.FC = () => {
  const [stats, setStats] = useState<StatData>({
    totalComedores: 0,
    comedoresActivos: 0,
    totalUsuarios: 0,
    comedoresPorRegion: [],
    crecimientoMensual: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simular carga de datos
    setTimeout(() => {
      setStats({
        totalComedores: 156,
        comedoresActivos: 142,
        totalUsuarios: 2340,
        comedoresPorRegion: [
          { region: 'Lima', count: 45 },
          { region: 'Arequipa', count: 23 },
          { region: 'Cusco', count: 18 },
          { region: 'Trujillo', count: 15 },
          { region: 'Chiclayo', count: 12 },
          { region: 'Piura', count: 10 },
          { region: 'Iquitos', count: 8 },
          { region: 'Huancayo', count: 7 },
          { region: 'Tacna', count: 6 },
          { region: 'Otros', count: 12 }
        ],
        crecimientoMensual: [
          { mes: 'Ene', comedores: 12 },
          { mes: 'Feb', comedores: 18 },
          { mes: 'Mar', comedores: 25 },
          { mes: 'Abr', comedores: 32 },
          { mes: 'May', comedores: 28 },
          { mes: 'Jun', comedores: 35 },
          { mes: 'Jul', comedores: 42 },
          { mes: 'Ago', comedores: 38 },
          { mes: 'Sep', comedores: 45 },
          { mes: 'Oct', comedores: 52 },
          { mes: 'Nov', comedores: 48 },
          { mes: 'Dic', comedores: 55 }
        ]
      });
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return (
      <div className="statistics-container">
        <div className="loading">Cargando estadísticas...</div>
      </div>
    );
  }

  return (
    <div className="statistics-container">
      <div className="statistics-header">
        <h1>📊 Estadísticas del Sistema</h1>
        <p>Análisis completo de comedores comunitarios</p>
      </div>

      <div className="stats-overview">
        <div className="stat-card primary">
          <div className="stat-icon">🍽️</div>
          <div className="stat-content">
            <h3>{stats.totalComedores}</h3>
            <p>Total Comedores</p>
            <span className="stat-change">+12% este mes</span>
          </div>
        </div>

        <div className="stat-card success">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <h3>{stats.comedoresActivos}</h3>
            <p>Comedores Activos</p>
            <span className="stat-change">91% del total</span>
          </div>
        </div>

        <div className="stat-card info">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3>{stats.totalUsuarios.toLocaleString()}</h3>
            <p>Usuarios Registrados</p>
            <span className="stat-change">+8% este mes</span>
          </div>
        </div>

        <div className="stat-card warning">
          <div className="stat-icon">📈</div>
          <div className="stat-content">
            <h3>4.8</h3>
            <p>Calificación Promedio</p>
            <span className="stat-change">Excelente</span>
          </div>
        </div>
      </div>

      <div className="charts-section">
        <div className="chart-container">
          <h3>Comedores por Región</h3>
          <div className="region-chart">
            {stats.comedoresPorRegion.map((item, index) => (
              <div key={item.region} className="region-item">
                <div className="region-info">
                  <span className="region-name">{item.region}</span>
                  <span className="region-count">{item.count}</span>
                </div>
                <div className="region-bar">
                  <div 
                    className="region-fill"
                    style={{ 
                      width: `${(item.count / Math.max(...stats.comedoresPorRegion.map(r => r.count))) * 100}%`,
                      animationDelay: `${index * 0.1}s`
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-container">
          <h3>Crecimiento Mensual</h3>
          <div className="growth-chart">
            {stats.crecimientoMensual.map((item, index) => (
              <div key={item.mes} className="growth-item">
                <div className="growth-bar">
                  <div 
                    className="growth-fill"
                    style={{ 
                      height: `${(item.comedores / Math.max(...stats.crecimientoMensual.map(m => m.comedores))) * 100}%`,
                      animationDelay: `${index * 0.1}s`
                    }}
                  ></div>
                </div>
                <span className="growth-month">{item.mes}</span>
                <span className="growth-value">{item.comedores}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="insights-section">
        <h3>💡 Insights y Recomendaciones</h3>
        <div className="insights-grid">
          <div className="insight-card">
            <div className="insight-icon">🎯</div>
            <h4>Región con Mayor Potencial</h4>
            <p>Lima concentra el 29% de todos los comedores. Considera expandir a regiones con menor cobertura como Huancayo y Tacna.</p>
          </div>

          <div className="insight-card">
            <div className="insight-icon">📅</div>
            <h4>Tendencia de Crecimiento</h4>
            <p>El crecimiento mensual promedio es de 4.2 comedores nuevos. Mantén este ritmo para alcanzar la meta anual.</p>
          </div>

          <div className="insight-card">
            <div className="insight-icon">⭐</div>
            <h4>Calidad del Servicio</h4>
            <p>La calificación promedio de 4.8/5 indica excelente satisfacción. Continúa con los estándares actuales.</p>
          </div>

          <div className="insight-card">
            <div className="insight-icon">🔄</div>
            <h4>Retención de Comedores</h4>
            <p>91% de comedores están activos. Implementa programas de apoyo para mantener esta alta tasa de retención.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Statistics;

