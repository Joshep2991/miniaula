import { useState } from 'react';

const CLASE_CAMPO = 'w-full border border-slate-300 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 disabled:bg-slate-100';

const esEnlaceValido = (texto) => {
    if (!/^https?:\/\//i.test(texto)) {
        return false;
    }
    try {
        return Boolean(new URL(texto));
    } catch {
        return false;
    }
};

const validar = (valores, tipo) => {
    const errores = {};
    const titulo = valores.titulo.trim();

    if (titulo.length < 3) {
        errores.titulo = 'El titulo debe tener al menos 3 caracteres';
    } else if (titulo.length > 150) {
        errores.titulo = 'El titulo no puede pasar de 150 caracteres';
    }

    if (tipo === 'contenido') {
        const contenido = valores.contenido.trim();
        const videoUrl = valores.videoUrl.trim();

        if (!contenido && !videoUrl) {
            errores.contenido = 'Escribe el contenido o agrega un enlace de video';
        }
        if (videoUrl && !esEnlaceValido(videoUrl)) {
            errores.videoUrl = 'El enlace debe empezar con http:// o https://';
        }
    } else {
        const nota = Number(valores.notaMinima);

        if (valores.notaMinima === '' || !Number.isInteger(nota) || nota < 0 || nota > 100) {
            errores.notaMinima = 'La nota minima debe ser un numero entero entre 0 y 100';
        }
    }

    return errores;
};

const construirDatos = (valores, tipo, editando) => {
    const titulo = valores.titulo.trim();

    if (tipo === 'cuestionario') {
        const notaMinima = Number(valores.notaMinima);
        return editando ? { titulo, notaMinima } : { titulo, tipo, notaMinima };
    }

    const contenido = valores.contenido.trim();
    const videoUrl = valores.videoUrl.trim();

    if (editando) {
        return { titulo, contenido: contenido || null, videoUrl: videoUrl || null };
    }

    return {
        titulo,
        tipo,
        ...(contenido && { contenido }),
        ...(videoUrl && { videoUrl })
    };
};

function MensajeCampo({ texto }) {
    return texto ? <p className="text-xs text-red-600 mt-1">{texto}</p> : null;
}

export default function FormularioLeccion({ leccion, guardando, alEnviar, alCancelar }) {
    const editando = Boolean(leccion);
    const [tipo, setTipo] = useState(leccion?.tipo ?? 'contenido');
    const [valores, setValores] = useState({
        titulo: leccion?.titulo ?? '',
        contenido: leccion?.contenido ?? '',
        videoUrl: leccion?.videoUrl ?? '',
        notaMinima: String(leccion?.notaMinima ?? 70)
    });
    const [errores, setErrores] = useState({});

    const manejarCambio = (e) => {
        setValores({ ...valores, [e.target.name]: e.target.value });
    };

    const manejarEnvio = (e) => {
        e.preventDefault();
        const nuevosErrores = validar(valores, tipo);
        setErrores(nuevosErrores);

        if (Object.keys(nuevosErrores).length > 0) {
            return;
        }

        alEnviar(construirDatos(valores, tipo, editando));
    };

    return (
        <form
            onSubmit={manejarEnvio}
            className="border border-blue-200 bg-blue-50 rounded-lg p-4 mb-4 space-y-3"
            noValidate
        >
            <h3 className="font-semibold text-slate-800">
                {editando ? 'Editar leccion' : 'Nueva leccion'}
            </h3>

            <div>
                <label htmlFor="leccion-tipo" className="block text-sm font-medium text-slate-700 mb-1">
                    Tipo
                </label>
                <select
                    id="leccion-tipo"
                    value={tipo}
                    onChange={(e) => setTipo(e.target.value)}
                    disabled={editando}
                    className={CLASE_CAMPO}
                >
                    <option value="contenido">Contenido (texto y video)</option>
                    <option value="cuestionario">Cuestionario</option>
                </select>
                {editando && (
                    <p className="text-xs text-slate-500 mt-1">El tipo de una leccion no se puede cambiar</p>
                )}
            </div>

            <div>
                <label htmlFor="leccion-titulo" className="block text-sm font-medium text-slate-700 mb-1">
                    Titulo
                </label>
                <input
                    id="leccion-titulo"
                    type="text"
                    name="titulo"
                    value={valores.titulo}
                    onChange={manejarCambio}
                    className={CLASE_CAMPO}
                />
                <MensajeCampo texto={errores.titulo} />
            </div>

            {tipo === 'contenido' ? (
                <>
                    <div>
                        <label htmlFor="leccion-contenido" className="block text-sm font-medium text-slate-700 mb-1">
                            Contenido de texto
                        </label>
                        <textarea
                            id="leccion-contenido"
                            name="contenido"
                            rows="4"
                            value={valores.contenido}
                            onChange={manejarCambio}
                            className={CLASE_CAMPO}
                        />
                        <MensajeCampo texto={errores.contenido} />
                    </div>

                    <div>
                        <label htmlFor="leccion-video" className="block text-sm font-medium text-slate-700 mb-1">
                            Enlace de video (opcional)
                        </label>
                        <input
                            id="leccion-video"
                            type="text"
                            name="videoUrl"
                            value={valores.videoUrl}
                            onChange={manejarCambio}
                            placeholder="https://www.youtube.com/watch?v=..."
                            className={CLASE_CAMPO}
                        />
                        <MensajeCampo texto={errores.videoUrl} />
                    </div>
                </>
            ) : (
                <div>
                    <label htmlFor="leccion-nota" className="block text-sm font-medium text-slate-700 mb-1">
                        Nota minima de aprobacion (0 a 100)
                    </label>
                    <input
                        id="leccion-nota"
                        type="number"
                        name="notaMinima"
                        min="0"
                        max="100"
                        value={valores.notaMinima}
                        onChange={manejarCambio}
                        className={CLASE_CAMPO}
                    />
                    <MensajeCampo texto={errores.notaMinima} />
                </div>
            )}

            <div className="flex flex-wrap gap-2">
                <button
                    type="submit"
                    disabled={guardando}
                    className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold px-4 py-2 rounded-lg transition"
                >
                    {guardando ? 'Guardando...' : 'Guardar leccion'}
                </button>
                <button
                    type="button"
                    onClick={alCancelar}
                    className="bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 font-medium px-4 py-2 rounded-lg transition"
                >
                    Cancelar
                </button>
            </div>
        </form>
    );
}