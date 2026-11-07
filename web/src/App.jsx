import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import PaginaLogin from './paginas/PaginaLogin.jsx';
import PaginaRegistro from './paginas/PaginaRegistro.jsx';

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<PaginaLogin />} />
                <Route path="/registro" element={<PaginaRegistro />} />
                <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
        </BrowserRouter>
    );
}