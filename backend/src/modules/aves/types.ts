/**
 * Estructura de datos del módulo Aves.
 *
 * Todo el contenido de un registro de la tabla compartida `records`
 * se guarda dentro de la columna `content` en formato JSONB.
 */

export interface Ave {
  /** Nombre común del ave. */
  nombre: string;
  /** Especie a la que pertenece. */
  especie: string;
  /** Hábitat donde se encuentra el ave. */
  habitat: string;
  /** Tipo de alimentación del ave. */
  alimentacion: string;
}

/** Contenido completo requerido para crear un registro de ave. */
export type CreateAveInput = Ave;

/** Campos permitidos para actualizar el contenido de un registro de ave. */
export type UpdateAveInput = {
  nombre?: string;
  especie?: string;
  habitat?: string;
  alimentacion?: string;
};
