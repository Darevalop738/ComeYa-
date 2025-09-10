const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 5173;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Simulación de almacenamiento en memoria
const comedores = [];
let comedorId = 1;

// Rutas API
app.get('/api', (req, res) => {
  res.json({ 
    message: 'API COMEYA funcionando',
    version: '1.0.0',
    comedores: comedores.length
  });
});

app.get('/api/comedores', (req, res) => {
  res.json(comedores);
});

app.post('/api/comedores', (req, res) => {
  const { nombre, direccion, horarios, latitud, longitud, creado_por } = req.body;
  
  const nuevoComedor = {
    id: comedorId++,
    nombre,
    direccion,
    horarios,
    latitud: latitud ? parseFloat(latitud) : null,
    longitud: longitud ? parseFloat(longitud) : null,
    creado_por: parseInt(creado_por) || 1,
    fecha_creacion: new Date().toISOString(),
    activo: true
  };
  
  comedores.push(nuevoComedor);
  res.status(201).json(nuevoComedor);
});

app.delete('/api/comedores/:id', (req, res) => {
  const { id } = req.params;
  const index = comedores.findIndex(c => c.id === parseInt(id));
  
  if (index === -1) {
    return res.status(404).json({ error: 'Comedor no encontrado' });
  }
  
  comedores.splice(index, 1);
  res.json({ message: 'Comedor eliminado exitosamente' });
});

// Servir el archivo HTML
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor COMEYA funcionando en puerto ${PORT}`);
  console.log(`📱 Frontend: http://localhost:${PORT}`);
  console.log(`🔧 API: http://localhost:${PORT}/api`);
  console.log(`📊 Estado: ✅ Funcionando correctamente`);
  console.log(`\n🌐 Abre tu navegador en: http://localhost:${PORT}`);
});
