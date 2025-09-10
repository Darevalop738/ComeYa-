import { Router } from 'express';

const router = Router();

// Simulación de almacenamiento en memoria
const comedores: any[] = [];

router.get('/comedores', (req, res) => {
  res.json(comedores);
});

router.post('/comedores', (req, res) => {
  const { nombre, direccion, horarios, latitud, longitud, creado_por } = req.body;
  // Aquí deberías validar y guardar en la base de datos real
  const nuevoComedor = {
    id: comedores.length + 1,
    nombre,
    direccion,
    horarios,
    latitud,
    longitud,
    creado_por,
  };
  comedores.push(nuevoComedor);
  res.status(201).json(nuevoComedor);
});

router.delete('/comedores/:id', (req, res) => {
  const { id } = req.params;
  const index = comedores.findIndex(c => c.id === parseInt(id));
  if (index === -1) {
    return res.status(404).json({ error: 'Comedor no encontrado' });
  }
  comedores.splice(index, 1);
  res.json({ message: 'Comedor eliminado exitosamente' });
});

export default router;
