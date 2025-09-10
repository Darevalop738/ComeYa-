const express = require('express');
const path = require('path');

const app = express();
const PORT = 8080;

// Servir archivos estáticos
app.use(express.static('src/frontend'));

// Ruta para el test
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'src/frontend/test.html'));
});

app.listen(PORT, () => {
  console.log(`🧪 Servidor de prueba funcionando en puerto ${PORT}`);
  console.log(`📱 Test: http://localhost:${PORT}`);
  console.log(`🚀 Aplicación: http://localhost:5173`);
});
