import { Sequelize } from 'sequelize';

const baseDatos = new Sequelize(
  process.env.BD_NOMBRE,
  process.env.BD_USUARIO,
  process.env.BD_PASSWORD,
  {
    host: process.env.BD_HOST,
    port: process.env.BD_PUERTO,
    dialect: 'postgres',
    logging: false
  }
);

export default baseDatos;