const referencia = (nombre) => ({
    $ref: `#/components/schemas/${nombre}`
});

const texto = (opciones = {}) => ({
    type: 'string',
    ...opciones
});

const entero = (opciones = {}) => ({
    type: 'integer',
    ...opciones
});

const booleano = {
    type: 'boolean'
};

const identificador = entero({ minimum: 1 });

const cantidad = entero({ minimum: 0 });

const porcentaje = entero({
    minimum: 0,
    maximum: 100
});

const fecha = texto({
    format: 'date-time'
});

const correo = texto({
    format: 'email'
});

const lista = (items) => ({
    type: 'array',
    items
});

const objeto = (properties, required = []) => ({
    type: 'object',
    properties,
    ...(required.length > 0 ? { required } : {})
});

const mensaje = texto({
    example: 'Operacion realizada con exito'
});

const rol = texto({
    enum: ['estudiante', 'instructor']
});

const estadoCurso = texto({
    enum: ['borrador', 'publicado', 'archivado']
});

const nivel = texto({
    enum: ['Basico', 'Intermedio', 'Avanzado']
});

const tipoLeccion = texto({
    enum: ['contenido', 'cuestionario']
});

const camposCurso = {
    titulo: texto({ minLength: 3, maxLength: 150 }),
    descripcion: texto({ maxLength: 2000 }),
    categoria: texto({ minLength: 2, maxLength: 80 }),
    nivel
};

const camposLeccion = {
    id: identificador,
    cursoId: identificador,
    titulo: texto(),
    tipo: tipoLeccion,
    contenido: texto({ nullable: true }),
    videoUrl: texto({ nullable: true }),
    orden: identificador,
    notaMinima: entero({
        minimum: 0,
        maximum: 100,
        nullable: true
    })
};

const camposPregunta = {
    enunciado: texto({
        minLength: 5,
        maxLength: 500
    }),
    opciones: {
        type: 'array',
        minItems: 2,
        maxItems: 10,
        items: texto({
            minLength: 1,
            maxLength: 200
        })
    }
};

const camposProgreso = {
    totalLecciones: cantidad,
    leccionesCompletadas: cantidad,
    porcentajeAvance: porcentaje
};

const camposProgresoLeccion = {
    completada: booleano,
    intentos: entero({
        minimum: 0,
        maximum: 3
    }),
    mejorNota: porcentaje
};

const esquemas = {
    Error: objeto({
        error: objeto({
            code: texto({
                example: 'ERROR_VALIDACION'
            }),
            message: texto({
                example: 'Datos de entrada invalidos'
            }),
            details: {
                type: 'array',
                nullable: true,
                items: objeto({
                    campo: texto(),
                    mensaje: texto()
                })
            }
        }, ['code', 'message', 'details'])
    }, ['error']),

    Salud: objeto({
        estado: texto({ example: 'ok' }),
        mensaje: texto({
            example: 'API de MiniAula funcionando correctamente'
        })
    }),

    Registro: objeto({
        nombre: texto({ minLength: 2 }),
        email: correo,
        password: texto({
            minLength: 6,
            format: 'password'
        }),
        rol: {
            ...rol,
            default: 'estudiante'
        }
    }, ['nombre', 'email', 'password']),

    Login: objeto({
        email: correo,
        password: texto({
            minLength: 1,
            format: 'password'
        })
    }, ['email', 'password']),

    Usuario: objeto({
        id: identificador,
        nombre: texto(),
        email: correo,
        rol
    }),

    Perfil: objeto({
        id: identificador,
        nombre: texto(),
        email: correo,
        rol,
        creadoEn: fecha
    }),

    ActualizarPerfil: {
        ...objeto({
            nombre: texto({ minLength: 2 }),
            email: correo
        }),
        minProperties: 1
    },

    Sesion: objeto({
        mensaje,
        token: texto({
            description: 'Token JWT de autenticacion'
        }),
        usuario: referencia('Usuario')
    }),

    InstructorPublico: objeto({
        id: identificador,
        nombre: texto()
    }),

    CrearCurso: objeto(
        camposCurso,
        ['titulo', 'categoria', 'nivel']
    ),

    ActualizarCurso: {
        ...objeto(camposCurso),
        minProperties: 1
    },

    CambiarEstado: objeto({
        estado: texto({
            enum: ['publicado', 'archivado']
        })
    }, ['estado']),

    Curso: objeto({
        id: identificador,
        ...camposCurso,
        descripcion: texto({ nullable: true }),
        estado: estadoCurso,
        instructorId: identificador,
        creadoEn: fecha
    }),

    CursoCatalogo: objeto({
        id: identificador,
        ...camposCurso,
        descripcion: texto({ nullable: true }),
        estado: estadoCurso,
        instructorId: identificador,
        creadoEn: fecha,
        totalLecciones: cantidad,
        instructor: referencia('InstructorPublico')
    }),

    CursoInstructor: objeto({
        id: identificador,
        ...camposCurso,
        descripcion: texto({ nullable: true }),
        estado: estadoCurso,
        instructorId: identificador,
        creadoEn: fecha,
        totalLecciones: cantidad
    }),

    LeccionPublica: objeto({
        id: identificador,
        titulo: texto(),
        tipo: tipoLeccion,
        orden: identificador
    }),

    DetalleCurso: objeto({
        id: identificador,
        ...camposCurso,
        descripcion: texto({ nullable: true }),
        estado: estadoCurso,
        instructorId: identificador,
        creadoEn: fecha,
        instructor: referencia('InstructorPublico'),
        lecciones: lista(referencia('LeccionPublica'))
    }),

    Catalogo: objeto({
        datos: lista(referencia('CursoCatalogo')),
        total: cantidad,
        pagina: identificador,
        totalPaginas: cantidad
    }),

    CrearLeccionContenido: {
        ...objeto({
            titulo: texto({
                minLength: 3,
                maxLength: 150
            }),
            tipo: texto({
                enum: ['contenido']
            }),
            contenido: texto({
                maxLength: 20000
            }),
            videoUrl: texto({
                format: 'uri',
                maxLength: 500
            })
        }, ['titulo', 'tipo']),
        anyOf: [
            { required: ['contenido'] },
            { required: ['videoUrl'] }
        ]
    },

    CrearLeccionCuestionario: objeto({
        titulo: texto({
            minLength: 3,
            maxLength: 150
        }),
        tipo: texto({
            enum: ['cuestionario']
        }),
        notaMinima: {
            ...porcentaje,
            default: 70
        }
    }, ['titulo', 'tipo']),

    CrearLeccion: {
        oneOf: [
            referencia('CrearLeccionContenido'),
            referencia('CrearLeccionCuestionario')
        ],
        discriminator: {
            propertyName: 'tipo',
            mapping: {
                contenido: '#/components/schemas/CrearLeccionContenido',
                cuestionario: '#/components/schemas/CrearLeccionCuestionario'
            }
        }
    },

    ActualizarLeccion: {
        ...objeto({
            titulo: texto({
                minLength: 3,
                maxLength: 150
            }),
            contenido: texto({
                nullable: true,
                maxLength: 20000
            }),
            videoUrl: texto({
                nullable: true,
                format: 'uri',
                maxLength: 500
            }),
            notaMinima: porcentaje
        }),
        minProperties: 1
    },

    ReordenarLecciones: objeto({
        ids: {
            type: 'array',
            minItems: 1,
            uniqueItems: true,
            items: identificador
        }
    }, ['ids']),

    Leccion: objeto(camposLeccion),

    CrearPregunta: objeto({
        ...camposPregunta,
        indiceCorrecto: cantidad
    }, [
        'enunciado',
        'opciones',
        'indiceCorrecto'
    ]),

    PreguntaInstructor: objeto({
        id: identificador,
        leccionId: identificador,
        ...camposPregunta,
        indiceCorrecto: cantidad
    }),

    PreguntaEstudiante: objeto({
        id: identificador,
        ...camposPregunta
    }),

    LeccionInstructor: objeto({
        ...camposLeccion,
        preguntas: lista(
            referencia('PreguntaInstructor')
        )
    }),

    LeccionEstudiante: objeto({
        ...camposLeccion,
        preguntas: lista(
            referencia('PreguntaEstudiante')
        )
    }),

    Inscripcion: objeto({
        id: identificador,
        estudianteId: identificador,
        cursoId: identificador,
        fechaInscripcion: fecha,
        completado: booleano
    }),

    MiCurso: objeto({
        id: identificador,
        inscripcionId: identificador,
        titulo: texto(),
        categoria: texto(),
        nivel,
        estado: estadoCurso,
        instructor: referencia('InstructorPublico'),
        fechaInscripcion: fecha,
        ...camposProgreso
    }),

    ProgresoLeccion: objeto(
        camposProgresoLeccion
    ),

    DetalleLeccionEstudiante: objeto({
        leccion: referencia('LeccionEstudiante'),
        progreso: referencia('ProgresoLeccion')
    }),

    LeccionCompletada: objeto({
        mensaje,
        progreso: referencia('ProgresoLeccion'),
        cursoCompletado: booleano
    }),

    RespuestaPregunta: objeto({
        preguntaId: identificador,
        indiceSeleccionado: cantidad
    }, ['preguntaId', 'indiceSeleccionado']),

    IntentoCuestionario: objeto({
        respuestas: {
            type: 'array',
            minItems: 1,
            items: referencia('RespuestaPregunta')
        }
    }, ['respuestas']),

    ResultadoCuestionario: objeto({
        mensaje,
        notaObtenida: porcentaje,
        mejorNota: porcentaje,
        notaMinima: porcentaje,
        aprobado: booleano,
        completada: booleano,
        intentosUsados: entero({
            minimum: 1,
            maximum: 3
        }),
        intentosRestantes: entero({
            minimum: 0,
            maximum: 2
        }),
        cursoCompletado: booleano
    }),

    CursoResumen: objeto({
        id: identificador,
        titulo: texto(),
        estado: estadoCurso
    }),

    LeccionProgreso: objeto({
        id: identificador,
        titulo: texto(),
        tipo: tipoLeccion,
        orden: identificador,
        notaMinima: entero({
            minimum: 0,
            maximum: 100,
            nullable: true
        }),
        estado: texto({
            enum: [
                'completada',
                'actual',
                'bloqueada'
            ]
        }),
        ...camposProgresoLeccion
    }),

    ProgresoCurso: objeto({
        curso: referencia('CursoResumen'),
        completado: booleano,
        ...camposProgreso,
        lecciones: lista(
            referencia('LeccionProgreso')
        )
    }),

    EstadisticaLeccion: objeto({
        id: identificador,
        titulo: texto(),
        tipo: tipoLeccion,
        orden: identificador,
        estudiantesLlegaron: cantidad,
        estudiantesCompletaron: cantidad,
        estudiantesEstancados: cantidad
    }),

    ResumenInstructor: objeto({
        curso: referencia('CursoResumen'),
        totalInscritos: cantidad,
        totalLecciones: cantidad,
        cantidadCompletaronCurso: cantidad,
        progresoPromedio: porcentaje,
        notaPromedio: porcentaje,
        cantidadCuestionariosRespondidos: cantidad,
        lecciones: lista(
            referencia('EstadisticaLeccion')
        ),
        leccionEstancamiento: {
            ...objeto({
                id: identificador,
                titulo: texto(),
                orden: identificador,
                estudiantesEstancados: cantidad
            }),
            nullable: true
        }
    })
};

const descripcionesError = {
    400: 'Datos de entrada invalidos',
    401: 'Sesion requerida, token invalido o credenciales incorrectas',
    403: 'Acceso denegado o incumplimiento de una regla de acceso',
    404: 'Recurso no encontrado o no disponible',
    409: 'Conflicto con el estado actual del recurso',
    422: 'Incumplimiento de una regla de negocio',
    429: 'Demasiados intentos de inicio de sesion',
    500: 'Error interno del servidor'
};

const respuestaJson = (description, schema) => ({
    description,
    content: {
        'application/json': {
            schema
        }
    }
});

const respuestaVacia = {
    description: 'Recurso eliminado correctamente'
};

const respuestaError = (codigo, descripcion) =>
    respuestaJson(
        descripcion || descripcionesError[codigo],
        referencia('Error')
    );

const conDatos = (schema) => objeto({
    datos: lista(schema)
});

const conMensaje = (campo, schema) => objeto({
    mensaje,
    [campo]: schema
});

const parametroId = (description) => ({
    name: 'id',
    in: 'path',
    required: true,
    description,
    schema: identificador
});

const parametroConsulta = (name, description, schema) => ({
    name,
    in: 'query',
    required: false,
    description,
    schema
});

const cuerpoJson = (nombre, ejemplo) => ({
    required: true,
    content: {
        'application/json': {
            schema: referencia(nombre),
            ...(ejemplo !== undefined
                ? { example: ejemplo }
                : {})
        }
    }
});

const operacion = ({
    grupo,
    resumen,
    acceso = 'publico',
    descripcion = '',
    parametros = [],
    cuerpo,
    codigo = 200,
    respuesta,
    errores = {}
}) => ({
    tags: [grupo],
    summary: resumen,
    description: [
        acceso === 'publico'
            ? 'Acceso publico.'
            : `Acceso: ${acceso}.`,
        descripcion
    ].filter(Boolean).join(' '),
    security: acceso === 'publico'
        ? []
        : [{ bearerAuth: [] }],
    ...(parametros.length > 0
        ? { parameters: parametros }
        : {}),
    ...(cuerpo ? { requestBody: cuerpo } : {}),
    responses: {
        [codigo]: codigo === 204
            ? respuestaVacia
            : respuestaJson(
                codigo === 201
                    ? 'Recurso creado correctamente'
                    : 'Operacion realizada correctamente',
                respuesta
            ),
        ...(acceso !== 'publico'
            ? { 401: respuestaError(401) }
            : {}),
        ...Object.fromEntries(
            Object.entries(errores).map(
                ([estado, detalle]) => [
                    estado,
                    respuestaError(estado, detalle)
                ]
            )
        ),
        500: respuestaError(500)
    }
});

const rutas = {
    '/salud': {
        get: operacion({
            grupo: 'Sistema',
            resumen: 'Comprobar estado de la API',
            respuesta: referencia('Salud')
        })
    },

    '/auth/register': {
        post: operacion({
            grupo: 'Autenticacion',
            resumen: 'Registrar usuario',
            cuerpo: cuerpoJson('Registro', {
                nombre: 'Usuario de prueba',
                email: 'prueba@miniaula.com',
                password: '123456',
                rol: 'estudiante'
            }),
            codigo: 201,
            respuesta: referencia('Sesion'),
            errores: {
                400: 'ERROR_VALIDACION',
                409: 'EMAIL_DUPLICADO'
            }
        })
    },

    '/auth/login': {
        post: operacion({
            grupo: 'Autenticacion',
            resumen: 'Iniciar sesion',
            descripcion: 'Devuelve un token JWT con una duracion de 24 horas.',
            cuerpo: cuerpoJson('Login', {
                email: 'estudiante1@miniaula.com',
                password: '123456'
            }),
            respuesta: referencia('Sesion'),
            errores: {
                400: 'ERROR_VALIDACION',
                401: 'CREDENCIALES_INVALIDAS',
                429: 'DEMASIADOS_INTENTOS'
            }
        })
    },

    '/users/me': {
        get: operacion({
            grupo: 'Usuarios',
            resumen: 'Consultar perfil',
            acceso: 'usuario autenticado',
            respuesta: objeto({
                usuario: referencia('Perfil')
            }),
            errores: {
                404: 'USUARIO_NO_ENCONTRADO'
            }
        }),

        put: operacion({
            grupo: 'Usuarios',
            resumen: 'Actualizar perfil',
            acceso: 'usuario autenticado',
            cuerpo: cuerpoJson('ActualizarPerfil', {
                nombre: 'Nombre actualizado'
            }),
            respuesta: conMensaje(
                'usuario',
                referencia('Perfil')
            ),
            errores: {
                400: 'ERROR_VALIDACION',
                404: 'USUARIO_NO_ENCONTRADO',
                409: 'EMAIL_DUPLICADO'
            }
        })
    },

    '/cursos': {
        get: operacion({
            grupo: 'Cursos',
            resumen: 'Consultar catalogo de cursos',
            descripcion: 'Solo devuelve cursos publicados (RN-05).',
            parametros: [
                parametroConsulta(
                    'q',
                    'Buscar por titulo',
                    texto({ minLength: 1 })
                ),
                parametroConsulta(
                    'categoria',
                    'Filtrar por categoria',
                    texto({ minLength: 1 })
                ),
                parametroConsulta(
                    'page',
                    'Numero de pagina',
                    entero({
                        minimum: 1,
                        default: 1
                    })
                ),
                parametroConsulta(
                    'limit',
                    'Cantidad por pagina',
                    entero({
                        minimum: 1,
                        maximum: 50,
                        default: 6
                    })
                )
            ],
            respuesta: referencia('Catalogo'),
            errores: {
                400: 'ERROR_VALIDACION'
            }
        }),

        post: operacion({
            grupo: 'Cursos',
            resumen: 'Crear curso',
            acceso: 'instructor',
            descripcion: 'El curso se crea siempre como borrador.',
            cuerpo: cuerpoJson('CrearCurso', {
                titulo: 'Introduccion a JavaScript',
                descripcion: 'Curso de fundamentos',
                categoria: 'Programacion',
                nivel: 'Basico'
            }),
            codigo: 201,
            respuesta: conMensaje(
                'curso',
                referencia('Curso')
            ),
            errores: {
                400: 'ERROR_VALIDACION',
                403: 'ACCESO_DENEGADO'
            }
        })
    },

    '/cursos/{id}': {
        get: operacion({
            grupo: 'Cursos',
            resumen: 'Consultar detalle publico',
            descripcion: 'Muestra el temario sin contenido ni respuestas correctas.',
            parametros: [
                parametroId('Identificador del curso')
            ],
            respuesta: referencia('DetalleCurso'),
            errores: {
                400: 'ERROR_VALIDACION',
                404: 'CURSO_NO_ENCONTRADO'
            }
        }),

        put: operacion({
            grupo: 'Cursos',
            resumen: 'Actualizar curso',
            acceso: 'instructor propietario',
            parametros: [
                parametroId('Identificador del curso')
            ],
            cuerpo: cuerpoJson('ActualizarCurso', {
                titulo: 'Curso actualizado'
            }),
            respuesta: conMensaje(
                'curso',
                referencia('Curso')
            ),
            errores: {
                400: 'ERROR_VALIDACION',
                403: 'ACCESO_DENEGADO',
                404: 'CURSO_NO_ENCONTRADO'
            }
        }),

        delete: operacion({
            grupo: 'Cursos',
            resumen: 'Eliminar curso',
            acceso: 'instructor propietario',
            descripcion: 'No permite eliminar cursos con estudiantes inscritos (RN-06).',
            parametros: [
                parametroId('Identificador del curso')
            ],
            codigo: 204,
            errores: {
                400: 'ERROR_VALIDACION',
                403: 'ACCESO_DENEGADO',
                404: 'Curso no encontrado',
                409: 'CURSO_CON_INSCRITOS'
            }
        })
    },

    '/cursos/{id}/estado': {
        patch: operacion({
            grupo: 'Cursos',
            resumen: 'Publicar o archivar curso',
            acceso: 'instructor propietario',
            descripcion: 'Para publicar debe existir al menos una leccion.',
            parametros: [
                parametroId('Identificador del curso')
            ],
            cuerpo: cuerpoJson('CambiarEstado', {
                estado: 'publicado'
            }),
            respuesta: conMensaje(
                'curso',
                referencia('Curso')
            ),
            errores: {
                400: 'ERROR_VALIDACION',
                403: 'ACCESO_DENEGADO',
                404: 'Curso no encontrado',
                422: 'CURSO_SIN_LECCIONES'
            }
        })
    },

    '/instructor/cursos': {
        get: operacion({
            grupo: 'Instructor',
            resumen: 'Consultar mis cursos como instructor',
            acceso: 'instructor',
            respuesta: conDatos(
                referencia('CursoInstructor')
            ),
            errores: {
                403: 'ACCESO_DENEGADO'
            }
        })
    },

    '/instructor/cursos/{id}/resumen': {
        get: operacion({
            grupo: 'Instructor',
            resumen: 'Consultar estadisticas del curso',
            acceso: 'instructor propietario',
            descripcion: 'Calcula inscritos, progreso promedio, mejores notas de cuestionarios respondidos, estudiantes que completaron y estancamiento por leccion (RF-16, RN-07).',
            parametros: [
                parametroId('Identificador del curso')
            ],
            respuesta: referencia('ResumenInstructor'),
            errores: {
                400: 'ERROR_VALIDACION',
                403: 'ACCESO_DENEGADO',
                404: 'CURSO_NO_ENCONTRADO'
            }
        })
    },

    '/cursos/{id}/lecciones': {
        get: operacion({
            grupo: 'Lecciones',
            resumen: 'Consultar lecciones para edicion',
            acceso: 'instructor propietario',
            descripcion: 'Incluye las preguntas y respuestas correctas para su gestion.',
            parametros: [
                parametroId('Identificador del curso')
            ],
            respuesta: conDatos(
                referencia('LeccionInstructor')
            ),
            errores: {
                400: 'ERROR_VALIDACION',
                403: 'ACCESO_DENEGADO',
                404: 'CURSO_NO_ENCONTRADO'
            }
        }),

        post: operacion({
            grupo: 'Lecciones',
            resumen: 'Crear leccion',
            acceso: 'instructor propietario',
            descripcion: 'Asigna automaticamente el siguiente orden. Las lecciones de contenido necesitan texto o video.',
            parametros: [
                parametroId('Identificador del curso')
            ],
            cuerpo: cuerpoJson('CrearLeccion', {
                titulo: 'Introduccion',
                tipo: 'contenido',
                contenido: 'Contenido de la leccion'
            }),
            codigo: 201,
            respuesta: conMensaje(
                'leccion',
                referencia('Leccion')
            ),
            errores: {
                400: 'ERROR_VALIDACION',
                403: 'ACCESO_DENEGADO',
                404: 'CURSO_NO_ENCONTRADO'
            }
        })
    },

    '/cursos/{id}/lecciones/orden': {
        patch: operacion({
            grupo: 'Lecciones',
            resumen: 'Reordenar lecciones',
            acceso: 'instructor propietario',
            descripcion: 'Debe recibir todos los identificadores del curso, sin repetir.',
            parametros: [
                parametroId('Identificador del curso')
            ],
            cuerpo: cuerpoJson('ReordenarLecciones', {
                ids: [1, 2, 3, 4, 5]
            }),
            respuesta: conMensaje(
                'lecciones',
                lista(referencia('LeccionPublica'))
            ),
            errores: {
                400: 'ERROR_VALIDACION',
                403: 'ACCESO_DENEGADO',
                404: 'CURSO_NO_ENCONTRADO',
                422: 'ORDEN_INVALIDO'
            }
        })
    },

    '/lecciones/{id}': {
        get: operacion({
            grupo: 'Aprendizaje',
            resumen: 'Consultar leccion como estudiante',
            acceso: 'estudiante inscrito',
            descripcion: 'Verifica el bloqueo secuencial (RN-01). Las preguntas no incluyen indiceCorrecto (RN-02).',
            parametros: [
                parametroId('Identificador de la leccion')
            ],
            respuesta: referencia(
                'DetalleLeccionEstudiante'
            ),
            errores: {
                400: 'ERROR_VALIDACION',
                403: 'ACCESO_DENEGADO, NO_INSCRITO o LECCION_BLOQUEADA',
                404: 'LECCION_NO_ENCONTRADA'
            }
        }),

        put: operacion({
            grupo: 'Lecciones',
            resumen: 'Actualizar leccion',
            acceso: 'instructor propietario',
            descripcion: 'Solo modifica campos correspondientes al tipo de leccion.',
            parametros: [
                parametroId('Identificador de la leccion')
            ],
            cuerpo: cuerpoJson('ActualizarLeccion', {
                titulo: 'Leccion actualizada'
            }),
            respuesta: conMensaje(
                'leccion',
                referencia('Leccion')
            ),
            errores: {
                400: 'ERROR_VALIDACION',
                403: 'ACCESO_DENEGADO',
                404: 'LECCION_NO_ENCONTRADA',
                422: 'SIN_CAMBIOS_APLICABLES o LECCION_SIN_CONTENIDO'
            }
        }),

        delete: operacion({
            grupo: 'Lecciones',
            resumen: 'Eliminar leccion',
            acceso: 'instructor propietario',
            parametros: [
                parametroId('Identificador de la leccion')
            ],
            codigo: 204,
            errores: {
                400: 'ERROR_VALIDACION',
                403: 'ACCESO_DENEGADO',
                404: 'LECCION_NO_ENCONTRADA',
                422: 'CURSO_PUBLICADO_SIN_LECCIONES'
            }
        })
    },

    '/lecciones/{id}/preguntas': {
        post: operacion({
            grupo: 'Preguntas',
            resumen: 'Crear pregunta de cuestionario',
            acceso: 'instructor propietario',
            descripcion: 'El indiceCorrecto empieza en cero y debe corresponder a una opcion existente.',
            parametros: [
                parametroId('Identificador de la leccion')
            ],
            cuerpo: cuerpoJson('CrearPregunta', {
                enunciado: 'Que metodo permite consultar recursos?',
                opciones: ['GET', 'POST', 'DELETE'],
                indiceCorrecto: 0
            }),
            codigo: 201,
            respuesta: conMensaje(
                'pregunta',
                referencia('PreguntaInstructor')
            ),
            errores: {
                400: 'ERROR_VALIDACION',
                403: 'ACCESO_DENEGADO',
                404: 'LECCION_NO_ENCONTRADA',
                422: 'LECCION_NO_ES_CUESTIONARIO'
            }
        })
    },

    '/preguntas/{id}': {
        put: operacion({
            grupo: 'Preguntas',
            resumen: 'Actualizar pregunta',
            acceso: 'instructor propietario',
            parametros: [
                parametroId('Identificador de la pregunta')
            ],
            cuerpo: cuerpoJson('CrearPregunta', {
                enunciado: 'Que metodo permite crear recursos?',
                opciones: ['GET', 'POST', 'DELETE'],
                indiceCorrecto: 1
            }),
            respuesta: conMensaje(
                'pregunta',
                referencia('PreguntaInstructor')
            ),
            errores: {
                400: 'ERROR_VALIDACION',
                403: 'ACCESO_DENEGADO',
                404: 'PREGUNTA_NO_ENCONTRADA'
            }
        }),

        delete: operacion({
            grupo: 'Preguntas',
            resumen: 'Eliminar pregunta',
            acceso: 'instructor propietario',
            parametros: [
                parametroId('Identificador de la pregunta')
            ],
            codigo: 204,
            errores: {
                400: 'ERROR_VALIDACION',
                403: 'ACCESO_DENEGADO',
                404: 'PREGUNTA_NO_ENCONTRADA'
            }
        })
    },

    '/cursos/{id}/inscripcion': {
        post: operacion({
            grupo: 'Inscripciones',
            resumen: 'Inscribirse en un curso',
            acceso: 'estudiante',
            descripcion: 'Solo permite inscripciones en cursos publicados y evita duplicados (RN-04).',
            parametros: [
                parametroId('Identificador del curso')
            ],
            codigo: 201,
            respuesta: conMensaje(
                'inscripcion',
                referencia('Inscripcion')
            ),
            errores: {
                400: 'ERROR_VALIDACION',
                403: 'ACCESO_DENEGADO',
                404: 'CURSO_NO_ENCONTRADO',
                409: 'YA_INSCRITO'
            }
        })
    },

    '/inscripciones/mias': {
        get: operacion({
            grupo: 'Inscripciones',
            resumen: 'Consultar mis cursos como estudiante',
            acceso: 'estudiante',
            descripcion: 'Devuelve exclusivamente las inscripciones del estudiante autenticado (RN-08).',
            respuesta: conDatos(
                referencia('MiCurso')
            ),
            errores: {
                403: 'ACCESO_DENEGADO'
            }
        })
    },

    '/lecciones/{id}/completar': {
        post: operacion({
            grupo: 'Aprendizaje',
            resumen: 'Completar leccion de contenido',
            acceso: 'estudiante inscrito',
            descripcion: 'Registra el progreso sin duplicados y permite desbloquear la siguiente leccion.',
            parametros: [
                parametroId('Identificador de la leccion')
            ],
            respuesta: referencia('LeccionCompletada'),
            errores: {
                400: 'ERROR_VALIDACION',
                403: 'ACCESO_DENEGADO, NO_INSCRITO o LECCION_BLOQUEADA',
                404: 'LECCION_NO_ENCONTRADA',
                422: 'CUESTIONARIO_REQUIERE_APROBACION'
            }
        })
    },

    '/lecciones/{id}/intentos': {
        post: operacion({
            grupo: 'Aprendizaje',
            resumen: 'Enviar intento de cuestionario',
            acceso: 'estudiante inscrito',
            descripcion: 'Califica en el servidor. Permite como maximo tres intentos y conserva la mejor nota (RN-01, RN-02 y RN-03). Los indices seleccionados empiezan en cero.',
            parametros: [
                parametroId('Identificador del cuestionario')
            ],
            cuerpo: cuerpoJson('IntentoCuestionario', {
                respuestas: [
                    {
                        preguntaId: 1,
                        indiceSeleccionado: 0
                    },
                    {
                        preguntaId: 2,
                        indiceSeleccionado: 1
                    }
                ]
            }),
            respuesta: referencia('ResultadoCuestionario'),
            errores: {
                400: 'ERROR_VALIDACION',
                403: 'ACCESO_DENEGADO, NO_INSCRITO, LECCION_BLOQUEADA o LIMITE_INTENTOS_ALCANZADO',
                404: 'LECCION_NO_ENCONTRADA',
                422: 'TIPO_LECCION_INVALIDO, CUESTIONARIO_SIN_PREGUNTAS, RESPUESTAS_DUPLICADAS, RESPUESTAS_INCOMPLETAS, PREGUNTA_INVALIDA u OPCION_INVALIDA'
            }
        })
    },

    '/cursos/{id}/progreso': {
        get: operacion({
            grupo: 'Aprendizaje',
            resumen: 'Consultar progreso del curso',
            acceso: 'estudiante inscrito',
            descripcion: 'Devuelve el porcentaje de avance, el estado de cada leccion, los intentos y la mejor nota.',
            parametros: [
                parametroId('Identificador del curso')
            ],
            respuesta: referencia('ProgresoCurso'),
            errores: {
                400: 'ERROR_VALIDACION',
                403: 'Acceso denegado o estudiante no inscrito',
                404: 'Curso no encontrado'
            }
        })
    }
};

export const documentacionSwagger = {
    openapi: '3.0.3',
    info: {
        title: 'MiniAula - API REST',
        version: '1.0.0',
        description: 'Documentacion interactiva del proyecto final de Ingenieria Web 2. MiniAula permite gestionar cursos, lecciones, cuestionarios, inscripciones, progreso y estadisticas. Las rutas protegidas requieren un token JWT obtenido desde POST /auth/login.'
    },
    servers: [
        {
            url: '/api',
            description: 'Servidor de MiniAula'
        }
    ],
    tags: [
        {
            name: 'Sistema',
            description: 'Estado del servidor'
        },
        {
            name: 'Autenticacion',
            description: 'Registro e inicio de sesion'
        },
        {
            name: 'Usuarios',
            description: 'Gestion del perfil'
        },
        {
            name: 'Cursos',
            description: 'Catalogo y gestion de cursos'
        },
        {
            name: 'Instructor',
            description: 'Cursos propios y estadisticas'
        },
        {
            name: 'Lecciones',
            description: 'Gestion del contenido educativo'
        },
        {
            name: 'Preguntas',
            description: 'Gestion de preguntas y opciones'
        },
        {
            name: 'Inscripciones',
            description: 'Inscripcion y cursos del estudiante'
        },
        {
            name: 'Aprendizaje',
            description: 'Lecciones, cuestionarios y progreso'
        }
    ],
    components: {
        securitySchemes: {
            bearerAuth: {
                type: 'http',
                scheme: 'bearer',
                bearerFormat: 'JWT',
                description: 'Introduce el token obtenido en el inicio de sesion, sin escribir el prefijo Bearer.'
            }
        },
        schemas: esquemas
    },
    paths: rutas
};

export const opcionesSwagger = {
    customSiteTitle: 'MiniAula - Documentacion API',
    customCss: '.swagger-ui .topbar { display: none; }',
    swaggerOptions: {
        docExpansion: 'none',
        displayRequestDuration: true,
        persistAuthorization: false,
        validatorUrl: null,
        filter: true
    }
};