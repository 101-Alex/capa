# Módulo Aves

## Propósito

Consultar, registrar y administrar información sobre aves, con especial atención a las aves endémicas de Campeche, dentro de la plataforma CAPA.

## Responsable

- **Integrante:** CANEK Abisaid
- **Módulo:** `aves`
- **Autor del registro:** `CANEK`

## Estructura de datos

Todos los módulos de CAPA utilizan la tabla compartida `records` en Turso/libSQL:

- `id`: identificador UUID.
- `created_at`: fecha de creación.
- `autor`: integrante responsable (`CANEK`).
- `modulo`: módulo al que pertenece el registro (`aves`).
- `content`: objeto JSONB con los datos del ave.

## Campos de `content`

| Campo | Tipo | Descripción |
|---|---|---|
| `nombre` | `string` | Nombre común del ave. |
| `especie` | `string` | Especie a la que pertenece. |
| `habitat` | `string` | Hábitat donde se encuentra. |
| `alimentacion` | `string` | Tipo de alimentación. |

## Operaciones implementadas

- Crear registros de ave.
- Listar registros del módulo.
- Consultar un registro por ID.
- Buscar por un campo de `content` mediante `findByField`.
- Actualizar registros.
- Eliminar registros.

Todas las operaciones delegan en `ModuleRepository` sobre la tabla compartida `records`; no se crean tablas ni conexiones independientes.

## Validaciones

- Los cuatro campos (`nombre`, `especie`, `habitat`, `alimentacion`) son obligatorios.
- Cada campo debe ser una cadena de texto no vacía.
- Se rechazan datos incompletos o de tipos incorrectos.
- Las actualizaciones aceptan al menos un campo y cada campo enviado debe ser una cadena no vacía.

## Ejecución de pruebas

Desde la raíz del repositorio (requiere `.env` con las credenciales de Turso):

```bash
npx tsx backend/src/modules/aves/example.ts
```

También debe pasar la verificación de tipos:

```bash
npm run typecheck
```

## Ejemplos de uso

```ts
import { avesService } from './modules/aves/index.js';

const nuevaAve = await avesService.create({
  nombre: 'Pavo ocelado',
  especie: 'Meleagris ocellata',
  habitat: 'Selva baja y sabana',
  alimentacion: 'Semillas y bocados vegetales'
});

const encontrados = await avesService.findByField('nombre', 'Pavo ocelado');
const actualizado = await avesService.update(nuevaAve.id, {
  habitat: 'Selva baja y sabana'
});
```

## Reglas del equipo

- Trabajar exclusivamente dentro de `backend/src/modules/aves/`.
- No modificar la tabla `records`, el `ModuleRepository` ni la configuración de Turso.
- No crear tablas ni conexiones independientes.
- Conservar `modulo: 'aves'` y `autor: 'CANEK'`.
