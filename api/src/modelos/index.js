import sequelize from '../config/baseDatos.js';
import Usuario from './Usuario.js';
import Curso from './Curso.js';
import Leccion from './Leccion.js';
import { Pregunta } from './Pregunta.js';
import { Inscripcion } from './Inscripcion.js';
import { Progreso } from './Progreso.js';

Usuario.hasMany(Curso, { foreignKey: 'instructorId', as: 'cursosCreados' });
Curso.belongsTo(Usuario, { foreignKey: 'instructorId', as: 'instructor' });

Curso.hasMany(Leccion, { foreignKey: 'cursoId', as: 'lecciones' });
Leccion.belongsTo(Curso, { foreignKey: 'cursoId' });

Leccion.hasMany(Pregunta, { foreignKey: 'leccionId', as: 'preguntas', onDelete: 'CASCADE' });
Pregunta.belongsTo(Leccion, { foreignKey: 'leccionId', onDelete: 'CASCADE' });

Usuario.hasMany(Inscripcion, { foreignKey: 'estudianteId', as: 'inscripciones' });
Inscripcion.belongsTo(Usuario, { foreignKey: 'estudianteId', as: 'estudiante' });

Curso.hasMany(Inscripcion, { foreignKey: 'cursoId', as: 'inscripciones' });
Inscripcion.belongsTo(Curso, { foreignKey: 'cursoId' });

Inscripcion.hasMany(Progreso, { foreignKey: 'inscripcionId', as: 'progresos', onDelete: 'CASCADE' });
Progreso.belongsTo(Inscripcion, { foreignKey: 'inscripcionId', onDelete: 'CASCADE' });

Leccion.hasMany(Progreso, { foreignKey: 'leccionId', as: 'progresos', onDelete: 'CASCADE' });
Progreso.belongsTo(Leccion, { foreignKey: 'leccionId', onDelete: 'CASCADE' });

export {
    sequelize,
    Usuario,
    Curso,
    Leccion,
    Pregunta,
    Inscripcion,
    Progreso
};