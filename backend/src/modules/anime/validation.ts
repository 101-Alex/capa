import type { Anime } from './index.js';

function esObjeto(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function texto(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function listaTexto(value: unknown): value is string[] {
  return Array.isArray(value) && value.length > 0 && value.every(texto);
}

export function validarAnime(data: unknown): asserts data is Anime {
  if (!esObjeto(data)) throw new Error('El anime debe ser un objeto válido.');
  if (!texto(data.titulo)) throw new Error('El título es obligatorio.');
  if (!texto(data.estudio)) throw new Error('El estudio de animación es obligatorio.');
  if (!listaTexto(data.genero)) throw new Error('Agrega al menos un género válido.');
  if (!Number.isInteger(data.anio) || Number(data.anio) < 1900 || Number(data.anio) > 2100) {
    throw new Error('El año debe ser un entero entre 1900 y 2100.');
  }
}
