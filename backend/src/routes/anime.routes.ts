import { Router } from 'express';
import { animeRepository } from '../modules/anime/index.js';

const router = Router();

router.get('/', async (_req, res) => {
  try {
    res.json(await animeRepository.findAll());
  } catch (error) {
    console.error('Error al consultar anime:', error);
    res.status(500).json({ mensaje: 'Error al consultar anime' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const anime = await animeRepository.findById(req.params.id);
    if (!anime) return res.status(404).json({ mensaje: 'Anime no encontrado' });
    res.json(anime);
  } catch (error) {
    console.error('Error al consultar anime:', error);
    res.status(500).json({ mensaje: 'Error al consultar anime' });
  }
});

router.post('/', async (req, res) => {
  try {
    const nuevoAnime = await animeRepository.create(req.body);
    res.status(201).json(nuevoAnime);
  } catch (error) {
    console.error('Error al registrar anime:', error);
    res.status(500).json({ mensaje: 'Error al registrar anime' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const animeActualizado = await animeRepository.update(req.params.id, req.body);
    if (!animeActualizado) return res.status(404).json({ mensaje: 'Anime no encontrado' });
    res.json(animeActualizado);
  } catch (error) {
    console.error('Error al actualizar anime:', error);
    res.status(500).json({ mensaje: 'Error al actualizar anime' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const eliminado = await animeRepository.delete(req.params.id);
    if (!eliminado) return res.status(404).json({ mensaje: 'Anime no encontrado' });
    res.json({ mensaje: 'Anime eliminado correctamente' });
  } catch (error) {
    console.error('Error al eliminar anime:', error);
    res.status(500).json({ mensaje: 'Error al eliminar anime' });
  }
});

export default router;
