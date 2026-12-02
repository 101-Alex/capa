import { Router } from 'express';
import {
  crearComida,
  listarComidas,
  obtenerComida,
  actualizarComida,
  eliminarComida
} from '../modules/comida/service.js';
import { validarComida } from '../modules/comida/validation.js';

const router = Router();

function validarSolicitud(data: unknown, res: any): boolean {
  try {
    validarComida(data);
    return true;
  } catch (error) {
    res.status(400).json({
      mensaje: error instanceof Error ? error.message : 'Datos no validos.'
    });
    return false;
  }
}

// Consultar todos los platillos
router.get('/', async (_req, res) => {
  try {
    res.json(await listarComidas());
  } catch (error) {
    console.error('Error al consultar comidas:', error);
    res.status(500).json({ mensaje: 'Error al consultar comidas.' });
  }
});

// Consultar un platillo por ID
router.get('/:id', async (req, res) => {
  try {
    const comida = await obtenerComida(req.params.id);

    if (!comida) {
      return res.status(404).json({ mensaje: 'Comida no encontrada.' });
    }

    res.json(comida);
  } catch (error) {
    console.error('Error al consultar comida:', error);
    res.status(500).json({ mensaje: 'Error al consultar comida.' });
  }
});

// Registrar un platillo
router.post('/', async (req, res) => {
  if (!validarSolicitud(req.body, res)) return;

  try {
    const nuevaComida = await crearComida(req.body);
    res.status(201).json(nuevaComida);
  } catch (error) {
    console.error('Error al registrar comida:', error);
    res.status(500).json({ mensaje: 'Error al registrar comida.' });
  }
});

// Actualizar un platillo
router.put('/:id', async (req, res) => {
  if (!validarSolicitud(req.body, res)) return;

  try {
    const comidaActualizada = await actualizarComida(
      req.params.id,
      req.body
    );

    if (!comidaActualizada) {
      return res.status(404).json({ mensaje: 'Comida no encontrada.' });
    }

    res.json(comidaActualizada);
  } catch (error) {
    console.error('Error al actualizar comida:', error);
    res.status(500).json({ mensaje: 'Error al actualizar comida.' });
  }
});

// Eliminar un platillo
router.delete('/:id', async (req, res) => {
  try {
    const eliminada = await eliminarComida(req.params.id);

    if (!eliminada) {
      return res.status(404).json({ mensaje: 'Comida no encontrada.' });
    }

    res.json({ mensaje: 'Comida eliminada correctamente.' });
  } catch (error) {
    console.error('Error al eliminar comida:', error);
    res.status(500).json({ mensaje: 'Error al eliminar comida.' });
  }
});

export default router;