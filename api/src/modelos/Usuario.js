import { DataTypes } from 'sequelize';
import baseDatos from '../config/baseDatos.js';

const Usuario = baseDatos.define(
  'Usuario',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    nombre: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    email: {
      type: DataTypes.STRING(150),
      allowNull: false,
      unique: true,
      validate: { isEmail: true }
    },
    passwordHash: {
      type: DataTypes.STRING,
      allowNull: false
    },
    rol: {
      type: DataTypes.ENUM('estudiante', 'instructor'),
      allowNull: false
    }
  },
  {
    tableName: 'usuarios',
    timestamps: true,
    createdAt: 'creadoEn',
    updatedAt: false
  }
);

export default Usuario;