import { ModuleRepository } from '../../repositories/ModuleRepository.js';

export interface Comida {
  nombre: string;
  categoria: string;
  ingredientes: string[];
  origen: string;
}

export const comidaRepository = new ModuleRepository<Comida>({
  modulo: 'comida',
  autor: 'ALY'
});
