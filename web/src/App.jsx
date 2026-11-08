import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ProveedorAutenticacion from './contextos/AutenticacionContexto.jsx';
import RutaPublica from './componentes/RutaPublica.jsx';
import RutaProtegida from './componentes/RutaProtegida.jsx';
import DisenoPrincipal from './componentes/DisenoPrincipal.jsx';
import PaginaLogin from './paginas/PaginaLogin.jsx';
import PaginaRegistro from './paginas/PaginaRegistro.jsx';
import PaginaPerfil from './paginas/PaginaPerfil.jsx';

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
                        </Route>
                    </Route>

                    <Route path="*" element={<Navigate to="/perfil" replace />} />
                </Routes>
            </ProveedorAutenticacion>
        </BrowserRouter>
    );
}