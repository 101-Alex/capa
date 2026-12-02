import { ModuleRepository } from '../../repositories/ModuleRepository.js';

export interface Ave {
  nombre: string;
  especie: string;
  habitat: string;
  alimentacion: string;
}

export const avesRepository = new ModuleRepository<Ave>({
  modulo: 'aves',
  autor: 'CANEK'
});
