import { useState } from 'react';
import { CATEGORIAS } from '../utilidades/categorias.js';

const NIVELES = ['Basico', 'Intermedio', 'Avanzado'];

const CLASE_CAMPO = 'w-full border border-slate-300 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600';

const validar = (valores) => {
    const errores = {};
    const titulo = valores.titulo.trim();

    if (titulo.length < 3) {
        errores.titulo = 'El titulo debe tener al menos 3 caracteres';
    } else if (titulo.length > 150) {
        errores.titulo = 'El titulo no puede pasar de 150 caracteres';
    }
    if (!valores.categoria) {
        errores.categoria = 'Selecciona una categoria';
    }
    if (valores.descripcion.trim().length > 2000) {
        errores.descripcion = 'La descripcion no puede pasar de 2000 caracteres';
    }

    return errores;
};

function MensajeCampo({ texto }) {
    return texto ? <p className="text-xs text-red-600 mt-1">{texto}</p> : null;
}

export default function FormularioCurso({ valoresIniciales, textoBoton, guardando, alEnviar }) {
    const [valores, setValores] = useState(valoresIniciales);
    const [errores, setErrores] = useState({});

    const categorias = !valores.categoria || CATEGORIAS.includes(valores.categoria)
        ? CATEGORIAS
        : [...CATEGORIAS, valores.categoria];

    const manejarCambio = (e) => {
        setValores({ ...valores, [e.target.name]: e.target.value });
    };

    const manejarEnvio = (e) => {
        e.preventDefault();
        const nuevosErrores = validar(valores);
        setErrores(nuevosErrores);

        if (Object.keys(nuevosErrores).length > 0) {
            return;
        }

        alEnviar({
            titulo: valores.titulo.trim(),
            descripcion: valores.descripcion.trim(),
            categoria: valores.categoria,
            nivel: valores.nivel
        });
    };

    return (
        <form onSubmit={manejarEnvio} className="space-y-4" noValidate>
            <div>
                <label htmlFor="curso-titulo" className="block text-sm font-medium text-slate-700 mb-1">
                    Titulo
                </label>
                <input
                    id="curso-titulo"
                    type="text"
                    name="titulo"
                    value={valores.titulo}
                    onChange={manejarCambio}
                    className={CLASE_CAMPO}
                />
                <MensajeCampo texto={errores.titulo} />
            </div>

            <div>
                <label htmlFor="curso-descripcion" className="block text-sm font-medium text-slate-700 mb-1">
                    Descripcion
                </label>
                <textarea
                    id="curso-descripcion"
                    name="descripcion"
                    rows="4"
                    value={valores.descripcion}
                    onChange={manejarCambio}
                    className={CLASE_CAMPO}
                />
                <MensajeCampo texto={errores.descripcion} />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <div>
                    <label htmlFor="curso-categoria" className="block text-sm font-medium text-slate-700 mb-1">
                        Categoria
                    </label>
                    <select
                        id="curso-categoria"
                        name="categoria"
                        value={valores.categoria}
                        onChange={manejarCambio}
                        className={CLASE_CAMPO}
                    >
                        <option value="">Selecciona una categoria</option>
                        {categorias.map((categoria) => (
                            <option key={categoria} value={categoria}>
                                {categoria}
                            </option>
                        ))}
                    </select>
                    <MensajeCampo texto={errores.categoria} />
                </div>

                <div>
                    <label htmlFor="curso-nivel" className="block text-sm font-medium text-slate-700 mb-1">
                        Nivel
                    </label>
                    <select
                        id="curso-nivel"
                        name="nivel"
                        value={valores.nivel}
                        onChange={manejarCambio}
                        className={CLASE_CAMPO}
                    >
                        {NIVELES.map((nivel) => (
                            <option key={nivel} value={nivel}>
                                {nivel}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <button
                type="submit"
                disabled={guardando}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-2 rounded-lg transition"
            >
                {guardando ? 'Guardando...' : textoBoton}
            </button>
        </form>
    );
}