# Módulo Anime — AMBAR

## Contrato de datos del módulo
- `titulo`: título, texto obligatorio.
- `estudio`: estudio de animación, texto obligatorio.
- `genero`: arreglo no vacío de géneros.
- `anio`: entero entre 1900 y 2100.

## Archivos
- `index.ts`: tipo `Anime` y repositorio (`anime` / `AMBAR`).
- `validation.ts`: valida los cuatro campos.
- `service.ts`: CRUD con validación previa en altas y modificaciones.
- `example.ts`: prueba de integración contra Turso.

## Ejecutar
`npx tsx backend/src/modules/anime/example.ts`

La prueba crea un registro temporal y lo elimina al finalizar. No modifica el esquema de Turso.
