import { Router } from 'express';
import { comidaRepository } from '../modules/comida/index.js';

const router = Router();

router.get('/', async (_req, res) => {
  try {
    res.json(await comidaRepository.findAll());
  } catch (error) {
    console.error('Error al consultar comidas:', error);
    res.status(500).json({ mensaje: 'Error al consultar comidas' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const comida = await comidaRepository.findById(req.params.id);
    if (!comida) return res.status(404).json({ mensaje: 'Comida no encontrada' });
    res.json(comida);
  } catch (error) {
    console.error('Error al consultar comida:', error);
    res.status(500).json({ mensaje: 'Error al consultar comida' });
  }
});

router.post('/', async (req, res) => {
  try {
    const nuevaComida = await comidaRepository.create(req.body);
    res.status(201).json(nuevaComida);
  } catch (error) {
    console.error('Error al registrar comida:', error);
    res.status(500).json({ mensaje: 'Error al registrar comida' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const comidaActualizada = await comidaRepository.update(req.params.id, req.body);
    if (!comidaActualizada) return res.status(404).json({ mensaje: 'Comida no encontrada' });
    res.json(comidaActualizada);
  } catch (error) {
    console.error('Error al actualizar comida:', error);
    res.status(500).json({ mensaje: 'Error al actualizar comida' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const eliminada = await comidaRepository.delete(req.params.id);
    if (!eliminada) return res.status(404).json({ mensaje: 'Comida no encontrada' });
    res.json({ mensaje: 'Comida eliminada correctamente' });
  } catch (error) {
    console.error('Error al eliminar comida:', error);
    res.status(500).json({ mensaje: 'Error al eliminar comida' });
  }
});

export default router;
