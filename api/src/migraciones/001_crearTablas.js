export const crearTablas = async (baseDatos, transaction) => {
    await baseDatos.query(`
        DO $$
        BEGIN
            CREATE TYPE enum_usuarios_rol AS ENUM ('estudiante', 'instructor');
        EXCEPTION WHEN duplicate_object THEN NULL;
        END $$;

        DO $$
        BEGIN
            CREATE TYPE enum_cursos_estado AS ENUM ('borrador', 'publicado', 'archivado');
        EXCEPTION WHEN duplicate_object THEN NULL;
        END $$;

        DO $$
        BEGIN
            CREATE TYPE enum_lecciones_tipo AS ENUM ('contenido', 'cuestionario');
        EXCEPTION WHEN duplicate_object THEN NULL;
        END $$;

        CREATE TABLE IF NOT EXISTS usuarios (
            id SERIAL PRIMARY KEY,
            nombre VARCHAR(100) NOT NULL,
            email VARCHAR(150) NOT NULL UNIQUE,
            "passwordHash" VARCHAR(255) NOT NULL,
            rol enum_usuarios_rol NOT NULL,
            "creadoEn" TIMESTAMPTZ NOT NULL
        );

        CREATE TABLE IF NOT EXISTS cursos (
            id SERIAL PRIMARY KEY,
            titulo VARCHAR(150) NOT NULL,
            descripcion TEXT,
            categoria VARCHAR(80) NOT NULL,
            nivel VARCHAR(30) NOT NULL,
            estado enum_cursos_estado NOT NULL DEFAULT 'borrador',
            "instructorId" INTEGER NOT NULL REFERENCES usuarios(id)
                ON DELETE CASCADE ON UPDATE CASCADE,
            "creadoEn" TIMESTAMPTZ NOT NULL
        );

        CREATE TABLE IF NOT EXISTS lecciones (
            id SERIAL PRIMARY KEY,
            titulo VARCHAR(150) NOT NULL,
            tipo enum_lecciones_tipo NOT NULL,
            contenido TEXT,
            "videoUrl" VARCHAR(500),
            orden INTEGER NOT NULL,
            "notaMinima" INTEGER,
            "cursoId" INTEGER NOT NULL REFERENCES cursos(id)
                ON DELETE CASCADE ON UPDATE CASCADE
        );

        CREATE TABLE IF NOT EXISTS preguntas (
            id SERIAL PRIMARY KEY,
            enunciado TEXT NOT NULL,
            opciones JSON NOT NULL,
            "indiceCorrecto" INTEGER NOT NULL,
            "leccionId" INTEGER REFERENCES lecciones(id)
                ON DELETE CASCADE ON UPDATE CASCADE
        );

        CREATE TABLE IF NOT EXISTS inscripciones (
            id SERIAL PRIMARY KEY,
            "fechaInscripcion" TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
            completado BOOLEAN DEFAULT FALSE,
            "estudianteId" INTEGER REFERENCES usuarios(id)
                ON DELETE SET NULL ON UPDATE CASCADE,
            "cursoId" INTEGER REFERENCES cursos(id)
                ON DELETE SET NULL ON UPDATE CASCADE
        );

        CREATE TABLE IF NOT EXISTS progresos (
            id SERIAL PRIMARY KEY,
            completada BOOLEAN DEFAULT FALSE,
            intentos INTEGER DEFAULT 0,
            "mejorNota" INTEGER DEFAULT 0,
            "actualizadoEn" TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
            "inscripcionId" INTEGER REFERENCES inscripciones(id)
                ON DELETE CASCADE ON UPDATE CASCADE,
            "leccionId" INTEGER REFERENCES lecciones(id)
                ON DELETE CASCADE ON UPDATE CASCADE
        );

        CREATE UNIQUE INDEX IF NOT EXISTS inscripciones_estudiante_id_curso_id
            ON inscripciones ("estudianteId", "cursoId");

        CREATE UNIQUE INDEX IF NOT EXISTS progresos_inscripcion_id_leccion_id
            ON progresos ("inscripcionId", "leccionId");
    `, { transaction });
};