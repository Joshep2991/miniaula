import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ProveedorAutenticacion from './contextos/AutenticacionContexto.jsx';
import RutaPublica from './componentes/RutaPublica.jsx';
import RutaProtegida from './componentes/RutaProtegida.jsx';
import DisenoPrincipal from './componentes/DisenoPrincipal.jsx';
import RedireccionInicio from './componentes/RedireccionInicio.jsx';
import PaginaLogin from './paginas/PaginaLogin.jsx';
import PaginaRegistro from './paginas/PaginaRegistro.jsx';
import PaginaPerfil from './paginas/PaginaPerfil.jsx';
import PaginaCatalogo from './paginas/PaginaCatalogo.jsx';
import PaginaDetalleCurso from './paginas/PaginaDetalleCurso.jsx';
import PaginaCursosInstructor from './paginas/PaginaCursosInstructor.jsx';
import PaginaEditorCurso from './paginas/PaginaEditorCurso.jsx';
import PaginaEditorPreguntas from './paginas/PaginaEditorPreguntas.jsx';
import PaginaPanelInstructor from './paginas/PaginaPanelInstructor.jsx';
import PaginaMisCursosEstudiante from './paginas/PaginaMisCursosEstudiante.jsx';
import PaginaAulaCurso from './paginas/PaginaAulaCurso.jsx';

export default function App() {
    return (
        <BrowserRouter>
            <ProveedorAutenticacion>
                <Routes>
                    <Route element={<RutaPublica />}>
                        <Route path="/login" element={<PaginaLogin />} />
                        <Route path="/registro" element={<PaginaRegistro />} />
                    </Route>

                    <Route element={<RutaProtegida />}>
                        <Route element={<DisenoPrincipal />}>
                            <Route path="/perfil" element={<PaginaPerfil />} />

                            <Route element={<RutaProtegida rolesPermitidos={['estudiante']} />}>
                                <Route path="/catalogo" element={<PaginaCatalogo />} />
                                <Route path="/cursos/:id" element={<PaginaDetalleCurso />} />
                                <Route path="/mis-cursos" element={<PaginaMisCursosEstudiante />} />
                                <Route path="/aula/:id" element={<PaginaAulaCurso />} />
                            </Route>

                            <Route element={<RutaProtegida rolesPermitidos={['instructor']} />}>
                                <Route path="/instructor/cursos" element={<PaginaCursosInstructor />} />
                                <Route path="/instructor/cursos/nuevo" element={<PaginaEditorCurso />} />
                                <Route path="/instructor/cursos/:id/editar" element={<PaginaEditorCurso />} />
                                <Route path="/instructor/cursos/:id/panel" element={<PaginaPanelInstructor />} />
                                <Route path="/instructor/cursos/:cursoId/lecciones/:leccionId/preguntas" element={<PaginaEditorPreguntas />} />
                            </Route>
                        </Route>
                    </Route>

                    <Route path="*" element={<RedireccionInicio />} />
                </Routes>
            </ProveedorAutenticacion>
        </BrowserRouter>
    );
}