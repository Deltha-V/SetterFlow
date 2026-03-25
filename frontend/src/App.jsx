import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './hooks/useauth';
import Login from './pages/login';
import MainLayout from './pages/mainlayout';
import SetterDashboard from './pages/setterdashboard';
import AdminDashboard from './pages/admindashboard';
import AdminSummary from './pages/adminsummary';

// Componente para proteger rutas (si no hay token, al login)
const PrivateRoute = ({ children }) => {
    const { token } = useAuth();
    return token ? children : <Navigate to="/" />;
};

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    {/* Ruta Pública */}
                    <Route path="/" element={<Login />} />

                    {/* Rutas Privadas con Layout */}
                    <Route element={<PrivateRoute><MainLayout /></PrivateRoute>}>
                        
                        {/* Rutas de Setter */}
                        <Route path="/dashboard" element={<SetterDashboard />} />

                        {/* Rutas de Admin */}
                        <Route path="/admin/dashboard" element={<AdminDashboard />} />
                        <Route path="/admin/summary" element={<AdminSummary />} />
                    
                    </Route>

                    {/* Redirección por defecto */}
                    <Route path="*" element={<Navigate to="/" />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;