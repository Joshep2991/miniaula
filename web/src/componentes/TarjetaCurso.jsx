import { Link } from 'react-router-dom';

const textoLecciones = (total) => `${total} ${total === 1 ? 'leccion' : 'lecciones'}`;

export default function TarjetaCurso({ curso }) {
    return (
        <article className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col">
            <div className="h-28 bg-slate-200 flex items-center justify-center text-sm text-slate-500">
                Portada
            </div>

            <div className="p-4 flex flex-col gap-2 flex-1">
                <h2 className="font-semibold text-slate-800">{curso.titulo}</h2>
                <p className="text-sm text-slate-500">
                    {curso.instructor?.nombre} - {textoLecciones(curso.totalLecciones)}
                </p>
                <span className="self-start text-xs border border-slate-300 rounded-full px-2 py-1 text-slate-600">
                    {curso.nivel}
                </span>

                <Link
                    to={`/cursos/${curso.id}`}
                    className="mt-auto text-center bg-blue-50 border border-blue-600 text-blue-700 font-medium py-2 rounded-lg hover:bg-blue-100 transition"
                >
                    Ver curso
                </Link>
            </div>
        </article>
    );
}