import '../config/cargarEntorno.js';
import bcrypt from 'bcrypt';
import { sequelize, Usuario, Curso, Leccion, Pregunta } from '../modelos/index.js';
import { ejecutarMigraciones } from '../migraciones/migrar.js';

const CLAVE_PRUEBA = '123456';
const RONDAS_BCRYPT = 10;
const NOTA_MINIMA = 70;

const usuariosBase = [
    { nombre: 'Ana Perez', email: 'instructor1@miniaula.com', rol: 'instructor' },
    { nombre: 'Luis Rojas', email: 'instructor2@miniaula.com', rol: 'instructor' },
    { nombre: 'Carla Vaca', email: 'estudiante1@miniaula.com', rol: 'estudiante' },
    { nombre: 'Mario Suarez', email: 'estudiante2@miniaula.com', rol: 'estudiante' },
    { nombre: 'Lucia Mendez', email: 'estudiante3@miniaula.com', rol: 'estudiante' }
];

const cursosBase = [
    {
        instructor: 'instructor1@miniaula.com',
        datos: {
            titulo: 'Node.js desde cero',
            descripcion: 'Aprende a crear APIs REST con Node.js y Express.',
            categoria: 'Programacion',
            nivel: 'Basico'
        },
        lecciones: [
            {
                titulo: 'Introduccion',
                tipo: 'contenido',
                contenido: 'Node.js permite ejecutar JavaScript fuera del navegador. En este curso construiras una API REST completa.',
                videoUrl: 'https://www.youtube.com/watch?v=1hpc70_OoAg'
            },
            {
                titulo: 'Instalar Node',
                tipo: 'contenido',
                contenido: 'Descarga Node.js desde su sitio oficial y verifica la instalacion con node --version y npm --version.'
            },
            {
                titulo: 'Express basico',
                tipo: 'contenido',
                contenido: 'Express es un framework que simplifica la creacion de rutas, middlewares y respuestas HTTP.'
            },
            {
                titulo: 'Cuestionario 1',
                tipo: 'cuestionario',
                notaMinima: NOTA_MINIMA,
                preguntas: [
                    {
                        enunciado: 'Que metodo HTTP se usa para crear un recurso?',
                        opciones: ['GET', 'POST', 'PUT'],
                        indiceCorrecto: 1
                    },
                    {
                        enunciado: 'Que codigo HTTP indica que un recurso fue creado?',
                        opciones: ['200 OK', '201 Created', '404 Not Found'],
                        indiceCorrecto: 1
                    },
                    {
                        enunciado: 'Que comando instala una dependencia en un proyecto Node?',
                        opciones: ['npm install', 'node install', 'npm create'],
                        indiceCorrecto: 0
                    },
                    {
                        enunciado: 'Que archivo guarda las dependencias de un proyecto Node?',
                        opciones: ['index.js', 'package.json', 'servidor.log'],
                        indiceCorrecto: 1
                    },
                    {
                        enunciado: 'Que framework se usa en este curso para crear la API?',
                        opciones: ['Express', 'Django', 'Laravel'],
                        indiceCorrecto: 0
                    }
                ]
            },
            {
                titulo: 'APIs REST',
                tipo: 'contenido',
                contenido: 'Una API REST organiza los recursos en rutas y usa los metodos HTTP y los codigos de estado para comunicar resultados.'
            }
        ]
    },
    {
        instructor: 'instructor2@miniaula.com',
        datos: {
            titulo: 'Diseño UI con Figma',
            descripcion: 'Diseña interfaces y prototipos navegables con Figma.',
            categoria: 'Diseño',
            nivel: 'Intermedio'
        },
        lecciones: [
            {
                titulo: 'Conociendo Figma',
                tipo: 'contenido',
                contenido: 'Figma es una herramienta de diseño colaborativo que funciona en el navegador.',
                videoUrl: 'https://www.youtube.com/watch?v=VdS9ZGHHXWQ'
            },
            {
                titulo: 'Frames y capas',
                tipo: 'contenido',
                contenido: 'Los frames son los contenedores donde se diseña cada pantalla y las capas organizan sus elementos.'
            },
            {
                titulo: 'Componentes y variantes',
                tipo: 'contenido',
                contenido: 'Los componentes permiten reutilizar un elemento en muchas pantallas y las variantes agrupan sus estados.'
            },
            {
                titulo: 'Cuestionario 1',
                tipo: 'cuestionario',
                notaMinima: NOTA_MINIMA,
                preguntas: [
                    {
                        enunciado: 'Como se llama el contenedor principal donde se diseña una pantalla en Figma?',
                        opciones: ['Frame', 'Plugin', 'Comentario'],
                        indiceCorrecto: 0
                    },
                    {
                        enunciado: 'Que permite reutilizar un mismo elemento en muchas pantallas?',
                        opciones: ['Exportaciones', 'Componentes', 'Comentarios'],
                        indiceCorrecto: 1
                    },
                    {
                        enunciado: 'Que se usa para ver como navega el usuario entre pantallas?',
                        opciones: ['Mascara', 'Boceto', 'Prototipo'],
                        indiceCorrecto: 2
                    },
                    {
                        enunciado: 'Que hace Auto layout en un elemento?',
                        opciones: ['Se ajusta solo a su contenido', 'Bloquea su posicion', 'Lo exporta como imagen'],
                        indiceCorrecto: 0
                    },
                    {
                        enunciado: 'Que formato conviene para exportar un icono que escala sin perder calidad?',
                        opciones: ['JPG', 'SVG', 'BMP'],
                        indiceCorrecto: 1
                    }
                ]
            },
            {
                titulo: 'Prototipado',
                tipo: 'contenido',
                contenido: 'Conecta las pantallas con interacciones para simular la navegacion real de la aplicacion.'
            }
        ]
    },
    {
        instructor: 'instructor1@miniaula.com',
        datos: {
            titulo: 'Ingles para devs',
            descripcion: 'Vocabulario y comunicacion en ingles para el trabajo en tecnologia.',
            categoria: 'Idiomas',
            nivel: 'Basico'
        },
        lecciones: [
            {
                titulo: 'Vocabulario de programacion',
                tipo: 'contenido',
                contenido: 'Terminos clave: bug, feature, deploy, branch, commit, request y response.',
                videoUrl: 'https://www.youtube.com/watch?v=14EItKd-cU4'
            },
            {
                titulo: 'Leer documentacion',
                tipo: 'contenido',
                contenido: 'Aprende a identificar las secciones de una documentacion tecnica: getting started, guides y API reference.'
            },
            {
                titulo: 'Mensajes de commit',
                tipo: 'contenido',
                contenido: 'Un buen mensaje de commit es corto, usa el imperativo y describe que cambia, por ejemplo: add login endpoint.'
            },
            {
                titulo: 'Cuestionario 1',
                tipo: 'cuestionario',
                notaMinima: NOTA_MINIMA,
                preguntas: [
                    {
                        enunciado: 'Que significa bug en programacion?',
                        opciones: ['Un error en el codigo', 'Una funcion nueva', 'Un servidor'],
                        indiceCorrecto: 0
                    },
                    {
                        enunciado: 'Como se dice ramas de Git en ingles?',
                        opciones: ['Roots', 'Branches', 'Leaves'],
                        indiceCorrecto: 1
                    },
                    {
                        enunciado: 'Que significa deploy?',
                        opciones: ['Borrar codigo', 'Probar codigo', 'Publicar la aplicacion'],
                        indiceCorrecto: 2
                    },
                    {
                        enunciado: 'Que palabra en ingles se usa para la solicitud que un cliente envia al servidor?',
                        opciones: ['Request', 'Answer', 'Reply'],
                        indiceCorrecto: 0
                    },
                    {
                        enunciado: 'Que es un pull request?',
                        opciones: ['Reiniciar el servidor', 'Solicitud para mezclar cambios', 'Descargar un video'],
                        indiceCorrecto: 1
                    }
                ]
            },
            {
                titulo: 'Reuniones en ingles',
                tipo: 'contenido',
                contenido: 'Frases utiles para daily meetings: yesterday I worked on, today I will, I am blocked by.'
            }
        ]
    }
];

async function crearUsuarios(transaccion) {
    const passwordHash = await bcrypt.hash(CLAVE_PRUEBA, RONDAS_BCRYPT);
    const usuarios = {};

    for (const datos of usuariosBase) {
        const [usuario] = await Usuario.findOrCreate({
            where: { email: datos.email },
            defaults: { ...datos, passwordHash },
            transaction: transaccion
        });

        if (usuario.rol !== datos.rol) {
            throw new Error(`El usuario ${datos.email} tiene un rol diferente al esperado`);
        }

        usuarios[usuario.email] = usuario;
    }

    return usuarios;
}

async function crearCurso({ datos, lecciones }, instructorId, transaccion) {
    const [curso, creado] = await Curso.findOrCreate({
        where: { titulo: datos.titulo, instructorId },
        defaults: { ...datos, estado: 'publicado' },
        transaction: transaccion
    });

    if (!creado) {
        for (const datosLeccion of lecciones) {
            if (!datosLeccion.videoUrl) continue;

            await Leccion.update({
                videoUrl: datosLeccion.videoUrl
            }, {
                where: {
                    cursoId: curso.id,
                    titulo: datosLeccion.titulo,
                    videoUrl: enlacesAnteriores[datos.titulo]
                },
                transaction: transaccion
            });
        }

        return;
    }

    for (const [indice, datosLeccion] of lecciones.entries()) {
        const { preguntas = [], ...camposLeccion } = datosLeccion;

        const leccion = await Leccion.create({
            ...camposLeccion,
            orden: indice + 1,
            cursoId: curso.id
        }, {
            transaction: transaccion
        });

        if (preguntas.length > 0) {
            await Pregunta.bulkCreate(
                preguntas.map(pregunta => ({
                    ...pregunta,
                    leccionId: leccion.id
                })),
                { transaction: transaccion }
            );
        }
    }
}

const enlacesAnteriores = {
    'Node.js desde cero': 'https://www.youtube.com/watch?v=ejemplo-node',
    'Diseño UI con Figma': 'https://www.youtube.com/watch?v=ejemplo-figma',
    'Ingles para devs': 'https://www.youtube.com/watch?v=ejemplo-ingles'
};

async function ejecutarSemilla() {
    await sequelize.authenticate();
    await ejecutarMigraciones();

    await sequelize.transaction(async (transaccion) => {
        const usuarios = await crearUsuarios(transaccion);

        for (const definicion of cursosBase) {
            await crearCurso(
                definicion,
                usuarios[definicion.instructor].id,
                transaccion
            );
        }
    });

    console.log('Semilla aplicada sin eliminar datos existentes');
}

try {
    await ejecutarSemilla();
} catch (error) {
    console.error('Error en la semilla:', error);
    process.exitCode = 1;
} finally {
    await sequelize.close();
}