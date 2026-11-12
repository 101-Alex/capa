import { ModuleRepository } from '../../repositories/ModuleRepository.js';
import { AvesService } from './service.js';
import type { Ave, CreateAveInput, UpdateAveInput } from './types.js';

export const avesRepository = new ModuleRepository<Ave>({
  modulo: 'aves',
  autor: 'CANEK'
});

export const avesService = new AvesService(avesRepository);

export type { Ave, CreateAveInput, UpdateAveInput } from './types.js';
