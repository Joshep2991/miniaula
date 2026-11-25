export const RUTA_INICIO_POR_ROL = {
    estudiante: '/catalogo',
    instructor: '/instructor/cursos'
};

export const ENLACES_POR_ROL = {
    estudiante: [
        { ruta: '/catalogo', texto: 'Catalogo' },
        { ruta: '/mis-cursos', texto: 'Mis cursos' },
        { ruta: '/perfil', texto: 'Mi perfil' }
    ],
    instructor: [
        { ruta: '/instructor/cursos', texto: 'Mis cursos' },
        { ruta: '/perfil', texto: 'Mi perfil' }
    ]
};