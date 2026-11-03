import { DataTypes } from 'sequelize';
import baseDatos from '../config/baseDatos.js';

const Curso = baseDatos.define(
  'Curso',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    titulo: {
      type: DataTypes.STRING(150),
      allowNull: false
    },
    descripcion: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    categoria: {
      type: DataTypes.STRING(80),
      allowNull: false
    },
    nivel: {
      type: DataTypes.STRING(30),
      allowNull: false
    },
    estado: {
      type: DataTypes.ENUM('borrador', 'publicado', 'archivado'),
      allowNull: false,
      defaultValue: 'borrador'
    },
    instructorId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'usuarios', key: 'id' }
    }
  },
  {
    tableName: 'cursos',
    timestamps: true,
    createdAt: 'creadoEn',
    updatedAt: false
  }
);

export default Curso;