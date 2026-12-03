import assert from 'node:assert/strict';
import { db } from '../../config/database.js';
import {
  crearAnime, listarAnime, obtenerAnime, actualizarAnime, eliminarAnime
} from './service.js';

async function probarCrudAnime(): Promise<void> {
  let id: string | undefined;
  try {
    await assert.rejects(
      () => crearAnime({ titulo: '   ', estudio: 'Estudio', genero: ['Acción'], anio: 2020 }),
      /título/i
    );
    await assert.rejects(
      () => crearAnime({ titulo: 'Anime', estudio: '', genero: ['Acción'], anio: 2020 }),
      /estudio/i
    );
    await assert.rejects(
      () => crearAnime({ titulo: 'Anime', estudio: 'Estudio', genero: [], anio: 2020 }),
      /género/i
    );
    await assert.rejects(
      () => crearAnime({ titulo: 'Anime', estudio: 'Estudio', genero: ['Acción'], anio: 2020.5 }),
      /año/i
    );
    console.log('Validaciones de anime: datos inválidos rechazados.');

    const creado = await crearAnime({
      titulo: 'Anime temporal CAPA',
      estudio: 'Estudio de prueba',
      genero: ['Aventura', 'Ciencia ficción'],
      anio: 2025
    });
    id = creado.id;
    assert.ok(id);
    assert.equal(creado.modulo, 'anime');
    assert.equal(creado.autor, 'AMBAR');

    const lista = await listarAnime();
    assert.ok(lista.some((item) => item.id === id));
    assert.ok(lista.every((item) => item.modulo === 'anime'));

    const encontrado = await obtenerAnime(id);
    assert.equal(encontrado?.content.titulo, 'Anime temporal CAPA');

    const actualizado = await actualizarAnime(id, {
      ...creado.content,
      anio: 2026
    });
    assert.equal(actualizado?.content.anio, 2026);
    assert.equal(actualizado?.modulo, 'anime');
    assert.equal(actualizado?.autor, 'AMBAR');

    console.log('CRUD de anime: CREATE, READ, UPDATE y DELETE verificados.');
  } finally {
    if (id) assert.equal(await eliminarAnime(id), true);
    await db.close();
  }
}

probarCrudAnime().catch((error) => {
  console.error('Falló la prueba CRUD de anime:', error);
  process.exitCode = 1;
});
