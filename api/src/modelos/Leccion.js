import { DataTypes } from 'sequelize';
import baseDatos from '../config/baseDatos.js';

const Leccion = baseDatos.define(
  'Leccion',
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
    tipo: {
      type: DataTypes.ENUM('contenido', 'cuestionario'),
      allowNull: false
    },
    contenido: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    videoUrl: {
      type: DataTypes.STRING(500),
      allowNull: true
    },
    orden: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    notaMinima: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    cursoId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'cursos', key: 'id' },
      onDelete: 'CASCADE'
    }
  },
  {
    tableName: 'lecciones',
    timestamps: false
  }
);

export default Leccion;