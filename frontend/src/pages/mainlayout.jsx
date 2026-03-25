import { Outlet } from 'react-router-dom';
import Navbar from '../components/NavBar';

const MainLayout = () => {
    return (
        /* Contenedor Principal con el fondo #0b0c10 */
        <div className="flex flex-col h-screen w-full overflow-hidden bg-[#0b0c10] font-sans antialiased text-gray-200">
            
            {/* 1. Navbar Superior: Ahora maneja Menú, Logo y Logout */}
            <Navbar />

            {/* 2. Área de Contenido: Sin sidebars, full ancho para el tablero de Trello */}
            <main className="flex-1 overflow-hidden relative">
                {/* Usamos h-full para que el contenido ocupe todo el espacio 
                   y el scroll se maneje internamente en las páginas (como el dashboard)
                */}
                <div className="h-full w-full">
                    <Outlet />
                </div>
            </main>

        </div>
    );
};

export default MainLayout;
