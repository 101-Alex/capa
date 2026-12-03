import { ModuleRepository } from '../../repositories/ModuleRepository.js';

export interface Anime {
  titulo: string;
  estudio: string;
  genero: string[];
  anio: number;
}

export const animeRepository = new ModuleRepository<Anime>({
  modulo: 'anime',
  autor: 'AMBAR'
});
