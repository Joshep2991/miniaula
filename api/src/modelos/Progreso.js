import { DataTypes } from 'sequelize';
import sequelize from '../config/baseDatos.js';

export const Progreso = sequelize.define('Progreso', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    completada: { type: DataTypes.BOOLEAN, defaultValue: false },
    intentos: { type: DataTypes.INTEGER, defaultValue: 0 },
    mejorNota: { type: DataTypes.INTEGER, defaultValue: 0 },
    actualizadoEn: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
}, {
    tableName: 'progresos',
    timestamps: false,
    indexes: [
        { unique: true, fields: ['inscripcionId', 'leccionId'] }
    ]
});