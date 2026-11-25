import { useState } from 'react';
import { usePeticion } from '../hooks/usePeticion.js';
import { obtenerCursos } from '../servicios/cursos.servicio.js';
import EstadoVista from '../componentes/EstadoVista.jsx';
import TarjetaCurso from '../componentes/TarjetaCurso.jsx';
import Paginacion from '../componentes/Paginacion.jsx';
import { CATEGORIAS } from '../utilidades/categorias.js';

const CURSOS_POR_PAGINA = 6;

const claseCategoria = (activa) =>
    `px-4 py-2.5 rounded-md border text-sm font-medium transition ${
        activa
            ? 'bg-marca-petroleo border-marca-petroleo text-white'
            : 'bg-white border-marca-borde text-marca-secundario hover:border-marca-verde hover:text-marca-verde'
    }`;

function IlustracionBiblioteca() {
    return (
        <svg
            viewBox="0 0 280 190"
            className="w-full max-w-[280px] h-auto"
            fill="none"
            aria-hidden="true"
        >
            <circle cx="140" cy="90" r="80" fill="#ddd1e7" />
            <circle cx="229" cy="30" r="14" fill="#e1ad87" />

            <g stroke="#352748" strokeWidth="2.5" strokeLinejoin="round">
                <rect
                    x="46"
                    y="136"
                    width="184"
                    height="23"
                    rx="3"
                    fill="#654478"
                />

                <path d="M62 147H155" stroke="#f7f3ef" />

                <rect
                    x="63"
                    y="112"
                    width="175"
                    height="24"
                    rx="3"
                    fill="#eacdbb"
                />

                <path d="M78 121H223M78 127H223" strokeWidth="1" />

                <path
                    d="M45 50Q93 34 140 63Q187 34 235 50V119Q187 103 140 132Q93 103 45 119Z"
                    fill="#fcfaf8"
                />

                <path d="M140 63V132" stroke="#654478" />

                <path d="M60 66Q97 58 125 76" />
                <path d="M60 81Q97 73 125 91" />
                <path d="M60 96Q97 88 125 106" />

                <path d="M155 76Q183 58 220 66" />
                <path d="M155 91Q183 73 220 81" />
                <path d="M155 106Q183 88 220 96" />

                <path
                    d="M187 44V88L198 81L209 88V43"
                    fill="#e1ad87"
                />
            </g>

            <g stroke="#654478" strokeWidth="2" strokeLinecap="round">
                <path d="M26 30V46M18 38H34" />
                <path d="M247 77V89M241 83H253" />
            </g>

            <path
                d="M33 170H248"
                stroke="#352748"
                strokeWidth="2"
                strokeLinecap="round"
            />
        </svg>
    );
}

export default function PaginaCatalogo() {
    const [textoBusqueda, setTextoBusqueda] = useState('');
    const [filtros, setFiltros] = useState({
        q: '',
        categoria: '',
        pagina: 1
    });

    const parametros = {
        q: filtros.q || undefined,
        categoria: filtros.categoria || undefined,
        page: filtros.pagina,
        limit: CURSOS_POR_PAGINA
    };

    const { datos, cargando, error, recargar } = usePeticion(
        obtenerCursos,
        parametros
    );

    const buscar = (e) => {
        e.preventDefault();

        setFiltros({
            ...filtros,
            q: textoBusqueda.trim(),
            pagina: 1
        });
    };

    const elegirCategoria = (categoria) => {
        setFiltros({
            ...filtros,
            categoria,
            pagina: 1
        });
    };

    const cambiarPagina = (pagina) => {
        setFiltros({
            ...filtros,
            pagina
        });
    };

    const limpiarFiltros = () => {
        setTextoBusqueda('');

        setFiltros({
            q: '',
            categoria: '',
            pagina: 1
        });
    };

    const hayFiltros = Boolean(
        filtros.q || filtros.categoria
    );

    const cursos = datos?.datos || [];

    return (
        <section className="space-y-8">
            <header className="relative bg-[#eee7f0] border border-marca-borde rounded-xl overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-[1fr_300px] items-center gap-4 px-5 py-7 sm:p-8 lg:p-10">
                    <div className="min-w-0">
                        <div className="flex items-center gap-2 mb-4">
                            <span className="w-7 h-0.5 bg-marca-ocre" />

                            <p className="text-xs font-semibold uppercase tracking-widest text-marca-verde">
                                Biblioteca de cursos
                            </p>
                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-editorial text-marca-petroleo leading-tight max-w-2xl">
                            Siempre hay algo nuevo por aprender.
                        </h1>

                        <p className="text-sm sm:text-base text-marca-secundario leading-relaxed mt-4 max-w-lg">
                            Descubre cursos, desarrolla nuevas habilidades y
                            construye tu propio camino de aprendizaje.
                        </p>
                    </div>

                    <div className="hidden md:flex justify-center">
                        <IlustracionBiblioteca />
                    </div>
                </div>
            </header>

            <div className="space-y-4">
                <form
                    onSubmit={buscar}
                    className="flex flex-col sm:flex-row gap-3"
                >
                    <div className="relative flex-1">
                        <svg
                            viewBox="0 0 24 24"
                            width="20"
                            height="20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-marca-secundario pointer-events-none"
                            aria-hidden="true"
                        >
                            <circle cx="10.5" cy="10.5" r="6.5" />
                            <path d="M16 16L21 21" />
                        </svg>

                        <input
                            type="search"
                            value={textoBusqueda}
                            onChange={(e) => setTextoBusqueda(e.target.value)}
                            placeholder="Que quieres aprender?"
                            aria-label="Buscar cursos por titulo"
                            className="w-full bg-white border border-marca-borde rounded-lg pl-12 pr-4 py-3.5 focus:border-marca-verde focus:ring-1 focus:ring-marca-verde"
                        />
                    </div>

                    <button
                        type="submit"
                        className="bg-marca-verde hover:bg-marca-petroleo text-white font-semibold px-7 py-3.5 rounded-lg transition"
                    >
                        Buscar cursos
                    </button>
                </form>

                <div className="flex flex-wrap items-center gap-2">
                    <button
                        type="button"
                        onClick={() => elegirCategoria('')}
                        aria-pressed={filtros.categoria === ''}
                        className={claseCategoria(filtros.categoria === '')}
                    >
                        Todas
                    </button>

                    {CATEGORIAS.map((categoria) => (
                        <button
                            key={categoria}
                            type="button"
                            onClick={() => elegirCategoria(categoria)}
                            aria-pressed={filtros.categoria === categoria}
                            className={claseCategoria(
                                filtros.categoria === categoria
                            )}
                        >
                            {categoria}
                        </button>
                    ))}

                    {hayFiltros && (
                        <button
                            type="button"
                            onClick={limpiarFiltros}
                            className="text-sm font-medium text-marca-verde hover:underline px-3 py-2"
                        >
                            Limpiar filtros
                        </button>
                    )}
                </div>
            </div>

            <div className="border-t border-marca-borde pt-6">
                <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
                    <div>
                        <p className="text-xs uppercase tracking-widest text-marca-secundario mb-2">
                            Elige tu siguiente paso
                        </p>

                        <h2 className="text-3xl font-editorial text-marca-petroleo">
                            {hayFiltros
                                ? 'Resultados de busqueda'
                                : 'Explora la biblioteca'}
                        </h2>
                    </div>

                    {datos && (
                        <span className="text-sm text-marca-secundario">
                            {datos.total ?? cursos.length}{' '}
                            {(datos.total ?? cursos.length) === 1
                                ? 'curso disponible'
                                : 'cursos disponibles'}
                        </span>
                    )}
                </div>

                <EstadoVista
                    cargando={cargando}
                    error={error}
                    vacio={Boolean(datos) && cursos.length === 0}
                    mensajeVacio={
                        hayFiltros
                            ? 'No se encontraron cursos con esos filtros'
                            : 'Todavia no hay cursos publicados'
                    }
                    alReintentar={recargar}
                >
                    {datos && (
                        <>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                                {cursos.map((curso) => (
                                    <TarjetaCurso
                                        key={curso.id}
                                        curso={curso}
                                    />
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
            </div>
        </section>
    );
}