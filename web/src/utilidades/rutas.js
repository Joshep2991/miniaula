export const RUTA_INICIO_POR_ROL = {
    estudiante: '/catalogo',
    instructor: '/perfil'
};

export const ENLACES_POR_ROL = {
    estudiante: [
        { ruta: '/catalogo', texto: 'Catalogo' },
        { ruta: '/perfil', texto: 'Mi perfil' }
    ],
    instructor: [{ ruta: '/perfil', texto: 'Mi perfil' }]
};