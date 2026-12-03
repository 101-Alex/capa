import { Router } from 'express';
import { avesRepository } from '../modules/aves/index.js';

const router = Router();

router.get('/', async (_req, res) => {
  try {
    res.json(await avesRepository.findAll());
  } catch (error) {
    console.error('Error al consultar aves:', error);
    res.status(500).json({ mensaje: 'Error al consultar aves' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const ave = await avesRepository.findById(req.params.id);
    if (!ave) return res.status(404).json({ mensaje: 'Ave no encontrada' });
    res.json(ave);
  } catch (error) {
    console.error('Error al consultar ave:', error);
    res.status(500).json({ mensaje: 'Error al consultar ave' });
  }
});

router.post('/', async (req, res) => {
  try {
    const nuevaAve = await avesRepository.create(req.body);
    res.status(201).json(nuevaAve);
  } catch (error) {
    console.error('Error al registrar ave:', error);
    res.status(500).json({ mensaje: 'Error al registrar ave' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const aveActualizada = await avesRepository.update(req.params.id, req.body);
    if (!aveActualizada) return res.status(404).json({ mensaje: 'Ave no encontrada' });
    res.json(aveActualizada);
  } catch (error) {
    console.error('Error al actualizar ave:', error);
    res.status(500).json({ mensaje: 'Error al actualizar ave' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const eliminada = await avesRepository.delete(req.params.id);
    if (!eliminada) return res.status(404).json({ mensaje: 'Ave no encontrada' });
    res.json({ mensaje: 'Ave eliminada correctamente' });
  } catch (error) {
    console.error('Error al eliminar ave:', error);
    res.status(500).json({ mensaje: 'Error al eliminar ave' });
  }
});

export default router;
