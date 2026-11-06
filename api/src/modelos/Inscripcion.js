import { DataTypes } from 'sequelize';
import sequelize from '../config/baseDatos.js';

export const Inscripcion = sequelize.define('Inscripcion', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    fechaInscripcion: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    completado: { type: DataTypes.BOOLEAN, defaultValue: false }
}, {
    tableName: 'inscripciones',
    timestamps: false,
    indexes: [
        { unique: true, fields: ['estudianteId', 'cursoId'] }
    ]
});