const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Simulación de almacenamiento en memoria
const comedores = [];
let comedorId = 1;

// Rutas
app.get('/', (req, res) => {
  res.json({ 
    message: 'API COMEYA funcionando con arquitectura hexagonal',
    version: '1.0.0',
    endpoints: {
      comedores: '/api/comedores',
      usuarios: '/api/users'
    }
  });
});

// Rutas de comedores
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

// Rutas de usuarios
app.post('/api/users', (req, res) => {
  const { name, email } = req.body;
  const user = {
    id: Date.now(),
    name: name || 'Usuario',
    email: email || 'usuario@email.com',
    created_at: new Date().toISOString()
  };
  res.status(201).json(user);
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor COMEYA escuchando en puerto ${PORT}`);
  console.log(`📱 Frontend: http://localhost:5173`);
  console.log(`🔧 API: http://localhost:${PORT}`);
  console.log(`📊 Estado: ✅ Funcionando correctamente`);
});
