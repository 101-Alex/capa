import { db } from '../../config/database.js';
import { avesService } from './index.js';

async function runAvesExample(): Promise<void> {
  try {
    // CREATE: contenido completo de la ave dentro del JSONB de `content`.
    const createdA = await avesService.create({
      nombre: 'Pavo ocelado',
      especie: 'Meleagris ocellata',
      habitat: 'Selva baja y sabana',
      alimentacion: 'Semillas y bocados vegetales'
    });

    const createdB = await avesService.create({
      nombre: 'Colibr\u00ed',
      especie: 'Archilochus colubris',
      habitat: 'Jardines y bosques',
      alimentacion: 'N\u00e9ctar y peque\u00f1os insectos'
    });

    console.log('\nCREATE A:', createdA);
    console.log('\nCREATE B:', createdB);

    // READ ALL: solo registros del m\u00f3dulo aves.
    console.log('\nFIND ALL:', await avesService.findAll());

    // READ BY ID.
    console.log('\nFIND BY ID:', await avesService.findById(createdA.id));

    // FILTER: busca dentro de content.nombre.
    console.log('\nFIND BY FIELD:', await avesService.findByField('nombre', 'Pavo ocelado'));

    // UPDATE: se env\u00edan solo los campos a modificar.
    const updated = await avesService.update(createdA.id, {
      habitat: 'Selva baja, sabana y zonas agr\u00edcolas'
    });

    console.log('\nUPDATE:', updated);

    // READ BY ID: consulta el registro actualizado.
    console.log('\nFIND BY ID (UPDATED):', await avesService.findById(createdA.id));

    // DELETE: eliminaci\u00f3n controlada de los registros de prueba creados en este script.
    console.log('\nDELETE A:', await avesService.delete(createdA.id));
    console.log('\nDELETE B:', await avesService.delete(createdB.id));
  } finally {
    await db.close();
  }
}

runAvesExample().catch((error) => {
  console.error('Error ejecutando el CRUD de aves:', error);
  process.exitCode = 1;
});
