import { useState } from 'react';
import { usePeticion } from '../hooks/usePeticion.js';
import { obtenerCursos } from '../servicios/cursos.servicio.js';
import EstadoVista from '../componentes/EstadoVista.jsx';
import TarjetaCurso from '../componentes/TarjetaCurso.jsx';
import Paginacion from '../componentes/Paginacion.jsx';
import { CATEGORIAS } from '../utilidades/categorias.js';

const CURSOS_POR_PAGINA = 6;

const claseCategoria = (activa) =>
    `px-4 py-1 rounded-full border text-sm transition ${
        activa
            ? 'bg-blue-600 border-blue-600 text-white'
            : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
    }`;

export default function PaginaCatalogo() {
    const [textoBusqueda, setTextoBusqueda] = useState('');
    const [filtros, setFiltros] = useState({ q: '', categoria: '', pagina: 1 });

    const parametros = {
        q: filtros.q || undefined,
        categoria: filtros.categoria || undefined,
        page: filtros.pagina,
        limit: CURSOS_POR_PAGINA
    };

    const { datos, cargando, error, recargar } = usePeticion(obtenerCursos, parametros);

    const buscar = (e) => {
        e.preventDefault();
        setFiltros({ ...filtros, q: textoBusqueda.trim(), pagina: 1 });
    };

    const elegirCategoria = (categoria) => {
        setFiltros({ ...filtros, categoria, pagina: 1 });
    };

    const cambiarPagina = (pagina) => {
        setFiltros({ ...filtros, pagina });
    };

    const hayFiltros = Boolean(filtros.q || filtros.categoria);

    return (
        <section>
            <h1 className="text-2xl font-bold text-slate-800 mb-4">Cursos disponibles</h1>

            <form onSubmit={buscar} className="flex flex-col sm:flex-row gap-2 mb-4">
                <input
                    type="search"
                    value={textoBusqueda}
                    onChange={(e) => setTextoBusqueda(e.target.value)}
                    placeholder="Buscar cursos por titulo..."
                    aria-label="Buscar cursos por titulo"
                    className="flex-1 border border-slate-300 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg transition"
                >
                    Buscar
                </button>
            </form>

            <div className="flex flex-wrap gap-2 mb-6">
                <button
                    type="button"
                    onClick={() => elegirCategoria('')}
                    className={claseCategoria(filtros.categoria === '')}
                >
                    Todas
                </button>
                {CATEGORIAS.map((categoria) => (
                    <button
                        key={categoria}
                        type="button"
                        onClick={() => elegirCategoria(categoria)}
                        className={claseCategoria(filtros.categoria === categoria)}
                    >
                        {categoria}
                    </button>
                ))}
            </div>

            <EstadoVista
                cargando={cargando}
                error={error}
                vacio={Boolean(datos) && datos.datos.length === 0}
                mensajeVacio={
                    hayFiltros
                        ? 'No se encontraron cursos con esos filtros'
                        : 'Todavia no hay cursos publicados'
                }
                alReintentar={recargar}
            >
                {datos && (
                    <>
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {datos.datos.map((curso) => (
                                <TarjetaCurso key={curso.id} curso={curso} />
                            ))}
                        </div>

                        <Paginacion
                            pagina={datos.pagina}
                            totalPaginas={datos.totalPaginas}
                            alCambiar={cambiarPagina}
                        />
                    </>
                )}
            </EstadoVista>
        </section>
    );
}
