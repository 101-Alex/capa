import { ModuleRepository, type RecordItem } from '../../repositories/ModuleRepository.js';
import { validateCreateAve, validateUpdateAve } from './validation.js';
import type { Ave, CreateAveInput, UpdateAveInput } from './types.js';

/**
 * Servicio de negocio del módulo Aves.
 *
 * Delega en el ModuleRepository genérico existente, respetando el aislamiento
 * por módulo y el autor asignado (CANEK).
 */
export class AvesService {
  private readonly repository: ModuleRepository<Ave>;

  constructor(repository: ModuleRepository<Ave>) {
    this.repository = repository;
  }

  async create(data: CreateAveInput): Promise<RecordItem<Ave>> {
    const result = validateCreateAve(data);

    if (!result.valido || !result.dato) {
      throw new Error(
        `Datos inv\u00e1lidos para el registro de ave: ${result.errores
          .map((error) => `${error.campo}: ${error.mensaje}`)
          .join(' | ')}`
      );
    }

    return this.repository.create(result.dato);
  }

  async findAll(): Promise<RecordItem<Ave>[]> {
    return this.repository.findAll();
  }

  async findById(id: string): Promise<RecordItem<Ave> | null> {
    return this.repository.findById(id);
  }

  async findByField(jsonKey: string, value: string | number | boolean | null): Promise<RecordItem<Ave>[]> {
    return this.repository.findByField(jsonKey, value);
  }

  async update(id: string, data: UpdateAveInput): Promise<RecordItem<Ave> | null> {
    const result = validateUpdateAve(data);

    if (!result.valido || !result.dato) {
      throw new Error(
        `Datos inv\u00e1lidos para actualizar el registro de ave: ${result.errores
          .map((error) => `${error.campo}: ${error.mensaje}`)
          .join(' | ')}`
      );
    }

    const existente = await this.repository.findById(id);

    if (!existente) {
      return null;
    }

    const contenido: Ave = { ...existente.content };

    if (result.dato.nombre !== undefined) {
      contenido.nombre = result.dato.nombre;
    }
    if (result.dato.especie !== undefined) {
      contenido.especie = result.dato.especie;
    }
    if (result.dato.habitat !== undefined) {
      contenido.habitat = result.dato.habitat;
    }
    if (result.dato.alimentacion !== undefined) {
      contenido.alimentacion = result.dato.alimentacion;
    }

    return this.repository.update(id, contenido);
  }

  async delete(id: string): Promise<boolean> {
    return this.repository.delete(id);
  }
}
