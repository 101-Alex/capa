import { animeRepository } from './index.js';
import { validarAnime } from './validation.js';

export async function crearAnime(data: unknown) {
  validarAnime(data);
  return animeRepository.create(data);
}

export async function listarAnime() {
  return animeRepository.findAll();
}

export async function obtenerAnime(id: string) {
  return animeRepository.findById(id);
}

export async function buscarAnimePorTitulo(titulo: string) {
  return animeRepository.findByField('titulo', titulo);
}

export async function actualizarAnime(id: string, data: unknown) {
  validarAnime(data);
  return animeRepository.update(id, data);
}

export async function eliminarAnime(id: string) {
  return animeRepository.delete(id);
}
