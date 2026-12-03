import type { Ave, CreateAveInput, UpdateAveInput } from './types.js';

export interface ValidationIssue {
  campo: string;
  mensaje: string;
}

export interface ValidationResult<T> {
  valido: boolean;
  errores: ValidationIssue[];
  dato?: T;
}

const esCadena = (valor: unknown): valor is string => typeof valor === 'string';
const esObjeto = (valor: unknown): valor is Record<string, unknown> =>
  typeof valor === 'object' && valor !== null && !Array.isArray(valor);

function registrarError(errores: ValidationIssue[], campo: string, mensaje: string): void {
  errores.push({ campo, mensaje });
}

function cadenaObligatoria(valor: unknown, campo: string, errores: ValidationIssue[]): string | undefined {
  if (!esCadena(valor)) {
    registrarError(errores, campo, `${campo} es obligatorio y debe ser una cadena de texto.`);
    return undefined;
  }
  const limpio = valor.trim();
  if (limpio.length === 0) {
    registrarError(errores, campo, `${campo} no puede estar vac\u00edo.`);
    return undefined;
  }
  return limpio;
}

function cadenaOpcional(valor: unknown, campo: string, errores: ValidationIssue[]): string | undefined {
  if (valor === undefined) {
    return undefined;
  }
  return cadenaObligatoria(valor, campo, errores);
}

/**
 * Valida el contenido completo (`content`) de un registro de ave para crear.
 * Los cuatro campos son obligatorios y no pueden estar vacíos.
 */
export function validateCreateAve(data: unknown): ValidationResult<Ave> {
  const errores: ValidationIssue[] = [];

  if (!esObjeto(data)) {
    return {
      valido: false,
      errores: [{ campo: 'content', mensaje: 'El contenido del registro debe ser un objeto JSON v\u00e1lido.' }],
    };
  }

  const nombre = cadenaObligatoria(data.nombre, 'nombre', errores);
  const especie = cadenaObligatoria(data.especie, 'especie', errores);
  const habitat = cadenaObligatoria(data.habitat, 'habitat', errores);
  const alimentacion = cadenaObligatoria(data.alimentacion, 'alimentacion', errores);

  if (errores.length > 0) {
    return { valido: false, errores };
  }

  const dato: Ave = {
    nombre: nombre!,
    especie: especie!,
    habitat: habitat!,
    alimentacion: alimentacion!,
  };

  return { valido: true, errores: [], dato };
}

/**
 * Valida los campos parciales permitidos para actualizar un registro de ave.
 * Se acepta al menos un campo y cada campo enviado debe ser una cadena no vacía.
 */
export function validateUpdateAve(data: unknown): ValidationResult<UpdateAveInput> {
  const errores: ValidationIssue[] = [];

  if (!esObjeto(data)) {
    return {
      valido: false,
      errores: [{ campo: 'content', mensaje: 'El contenido del registro debe ser un objeto JSON v\u00e1lido.' }],
    };
  }

  if (Object.keys(data).length === 0) {
    return {
      valido: false,
      errores: [{ campo: 'content', mensaje: 'Debe enviar al menos un campo para actualizar el registro.' }],
    };
  }

  const dato: UpdateAveInput = {};
  let completado = false;

  const campos = ['nombre', 'especie', 'habitat', 'alimentacion'] as const;

  for (const campo of campos) {
    const valor = cadenaOpcional(data[campo], campo, errores);
    if (valor !== undefined) {
      dato[campo] = valor;
      completado = true;
    }
  }

  if (errores.length > 0) {
    return { valido: false, errores };
  }

  if (!completado) {
    return {
      valido: false,
      errores: [{ campo: 'content', mensaje: 'Debe enviar al menos un campo v\u00e1lido para actualizar el registro.' }],
    };
  }

  return { valido: true, errores: [], dato };
}
