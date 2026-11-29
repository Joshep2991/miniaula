import { Link } from 'react-router-dom';

const ESTILOS_CATEGORIA = {
    Programacion: {
        fondo: '#352748',
        dibujo: '#e1ad87',
        texto: '#f7f3ef'
    },
    Diseño: {
        fondo: '#eacdbb',
        dibujo: '#794b3b',
        texto: '#54382e'
    },
    Idiomas: {
        fondo: '#ddd1e7',
        dibujo: '#654478',
        texto: '#352748'
    }
};

const ESTILO_GENERAL = {
    fondo: '#e8dfe9',
    dibujo: '#654478',
    texto: '#352748'
};

const textoLecciones = (total) =>
    `${total} ${total === 1 ? 'leccion' : 'lecciones'}`;

function IlustracionCategoria({ categoria, color, fondo }) {
    return (
        <svg
            viewBox="0 0 160 120"
            className="w-36 sm:w-40 h-auto shrink-0"
            fill="none"
            stroke={color}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {categoria === 'Programacion' ? (
                <>
                    <rect x="18" y="22" width="124" height="80" rx="6" />
                    <path d="M18 37H142" />
                    <circle cx="28" cy="29" r="1" fill={color} />
                    <circle cx="35" cy="29" r="1" fill={color} />
                    <circle cx="42" cy="29" r="1" fill={color} />
                    <path d="M55 51L41 65L55 79" />
                    <path d="M105 51L119 65L105 79" />
                    <path d="M88 47L72 83" />
                </>
            ) : categoria === 'Diseño' ? (
                <>
                    <rect x="25" y="20" width="67" height="67" rx="3" />
                    <circle cx="96" cy="70" r="32" fill={fondo} />
                    <path d="M34 104L132 16" />
                    <rect x="20" y="15" width="10" height="10" fill={fondo} />
                    <rect x="87" y="15" width="10" height="10" fill={fondo} />
                    <rect x="127" y="11" width="10" height="10" fill={color} />
                    <path d="M25 43H42M33 35V51" />
                </>
            ) : categoria === 'Idiomas' ? (
                <>
                    <path d="M18 19H105V66H65L44 86V66H18Z" />
                    <path d="M117 43H145V96H128V108L114 96H82V79" />
                    <path d="M32 34H90M32 47H73" />
                    <path d="M104 58H132M104 72H132" />
                </>
            ) : (
                <>
                    <path d="M22 27Q52 17 80 37Q108 17 138 27V94Q108 84 80 104Q52 84 22 94Z" />
                    <path d="M80 37V104" />
                    <path d="M34 44Q54 39 67 49" />
                    <path d="M34 59Q54 54 67 64" />
                    <path d="M93 49Q106 39 126 44" />
                    <path d="M93 64Q106 54 126 59" />
                </>
            )}
        </svg>
    );
}

function PortadaCurso({ curso }) {
    const estilo = ESTILOS_CATEGORIA[curso.categoria] || ESTILO_GENERAL;

    return (
        <div
            className="relative min-h-[140px] p-4 flex items-center justify-between gap-2 overflow-hidden"
            style={{
                backgroundColor: estilo.fondo,
                color: estilo.texto
            }}
        >
            <div
                className="absolute right-3 top-0 bottom-0 w-20 opacity-10 pointer-events-none"
                style={{
                    backgroundImage: `repeating-linear-gradient(90deg, transparent, transparent 10px, ${estilo.dibujo} 10px, ${estilo.dibujo} 11px)`
                }}
            />

            <div className="relative min-w-0">
                <p
                    className="text-[10px] font-semibold uppercase tracking-widest mb-3"
                    style={{ color: estilo.dibujo }}
                >
                    MiniAula
                </p>

                <span className="block text-4xl font-editorial leading-none">
                    {String(curso.id).padStart(2, '0')}
                </span>

                <p className="text-xs mt-3 break-words">
                    {curso.categoria}
                </p>
            </div>

            <div className="relative shrink-0">
                <IlustracionCategoria
                    categoria={curso.categoria}
                    color={estilo.dibujo}
                    fondo={estilo.fondo}
                />
            </div>
        </div>
    );
}

export default function TarjetaCurso({ curso }) {
    return (
        <article className="group bg-white rounded-lg border border-marca-borde overflow-hidden flex flex-col hover:border-marca-verde hover:shadow-papel transition">
            <PortadaCurso curso={curso} />

            <div className="p-5 flex flex-col flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-semibold text-marca-verde">
                        {curso.categoria}
                    </span>

                    <span className="text-xs bg-marca-crema text-marca-secundario px-2 py-1 rounded">
                        {curso.nivel}
                    </span>
                </div>

                <h2 className="text-xl font-bold text-marca-tinta leading-snug break-words">
                    {curso.titulo}
                </h2>

                <p className="text-sm text-marca-secundario mt-2 break-words">
                    {curso.instructor?.nombre || 'Instructor'}
                </p>

                <div className="flex items-center gap-2 mt-4 mb-5 text-sm text-marca-secundario">
                    <svg
                        viewBox="0 0 24 24"
                        width="17"
                        height="17"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <path d="M4 4H18V20H4Z" />
                        <path d="M8 8H14M8 12H14M8 16H12" />
                    </svg>

                    {textoLecciones(curso.totalLecciones)}
                </div>

                <Link
                    to={`/cursos/${curso.id}`}
                    className="mt-auto flex items-center justify-between gap-3 border-t border-marca-borde pt-4 font-semibold text-sm text-marca-verde hover:text-marca-petroleo"
                >
                    Ver curso

                    <svg
                        viewBox="0 0 24 24"
                        width="20"
                        height="20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="group-hover:translate-x-1 transition-transform"
                        aria-hidden="true"
                    >
                        <path d="M4 12H20M14 6L20 12L14 18" />
                    </svg>
                </Link>
            </div>
        </article>
    );
}