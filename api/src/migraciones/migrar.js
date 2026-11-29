import baseDatos from '../config/baseDatos.js';
import { crearTablas } from './001_crearTablas.js';

const migraciones = [
    { nombre: '001_crearTablas', ejecutar: crearTablas }
];

export const ejecutarMigraciones = async () => {
    await baseDatos.transaction(async (transaction) => {
        await baseDatos.query(`
            CREATE TABLE IF NOT EXISTS migraciones (
                nombre VARCHAR(150) PRIMARY KEY,
                "ejecutadaEn" TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
            )
        `, { transaction });

        await baseDatos.query(
            'LOCK TABLE migraciones IN EXCLUSIVE MODE',
            { transaction }
        );

        const [registros] = await baseDatos.query(
            'SELECT nombre FROM migraciones',
            { transaction }
        );

        for (const migracion of migraciones) {
            if (registros.some(registro => registro.nombre === migracion.nombre)) {
                continue;
            }

            await migracion.ejecutar(baseDatos, transaction);

            await baseDatos.query(
                'INSERT INTO migraciones (nombre) VALUES (:nombre)',
                {
                    replacements: { nombre: migracion.nombre },
                    transaction
                }
            );

            console.log(`Migracion aplicada: ${migracion.nombre}`);
        }
    });
};