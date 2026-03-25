import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useauth';

const Navbar = () => {
  const { logout, role } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="h-16 w-full shrink-0 relative z-50 bg-[#0b0c10]/70 backdrop-blur-xl border-b border-white/10 flex items-center justify-between px-6">
      
      {/* IZQUIERDA: Dropdown Menu */}
      <div className="relative flex-1">
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="flex items-center gap-2 px-3 py-2 rounded-md bg-[#1f2430]/50 border border-white/5 text-[#e6d3b1] hover:bg-[#5a616e]/70 transition-all backdrop-blur-sm"
        >
          <span className="text-lg">☰</span>
          <span className="text-sm font-medium hidden sm:block">Menú</span>
        </button>

        {/* Menú Desplegable Glassmorphism */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 mt-3 w-56 rounded-xl bg-[#0b0c10]/90 backdrop-blur-2xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)] overflow-hidden">
            <div className="p-2 flex flex-col gap-1">
              <Link 
                to="/dashboard" 
                onClick={() => setIsMenuOpen(false)}
                className="px-4 py-2.5 rounded-md text-sm font-medium text-[#e6d3b1] hover:bg-[#5a616e]/50 transition-colors flex items-center gap-2"
              >
                🎯 Mi Tablero
              </Link>
              
              {role === 'admin' && (
                <Link 
                  to="/admin/summary" 
                  onClick={() => setIsMenuOpen(false)}
                  className="px-4 py-2.5 rounded-md text-sm font-medium text-[#e6d3b1] hover:bg-[#5a616e]/50 transition-colors flex items-center gap-2"
                >
                  📊 Estadísticas
                </Link>
              )}
            </div>
          </div>
        )}
      </div>

      {/* CENTRO: Nombre de la App */}
      <div className="flex-1 flex justify-center items-center">
        <h1 className="text-2xl font-black tracking-tighter select-none">
          <span className="text-[#e6d3b1]">Setter</span>
          <span className="text-[#b07a3a]">Flow</span>
        </h1>
      </div>

      {/* DERECHA: Usuario y Logout */}
      <div className="flex-1 flex justify-end items-center gap-4">
        <div className="text-right hidden md:block">
          <p className="text-sm font-bold text-[#e6d3b1] capitalize">{role}</p>
          <p className="text-[10px] text-[#b07a3a] tracking-wider uppercase">Operativo</p>
        </div>
        
        {/* Avatar interactivo para cerrar sesión */}
        <button
          onClick={handleLogout}
          title="Cerrar sesión"
          className="w-10 h-10 rounded-full bg-[#1f2430]/80 border border-white/10 flex items-center justify-center text-[#e6d3b1] font-bold shadow-lg hover:bg-[#5a616e]/80 hover:border-white/30 transition-all relative group overflow-hidden"
        >
          {/* Inicial del usuario */}
          <span className="group-hover:opacity-0 transition-opacity duration-200">
            {role?.charAt(0).toUpperCase()}
          </span>
          {/* Icono de logout al hacer hover (usando un emoji o icono simple) */}
          <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#b07a3a]">
            🚪
          </span>
        </button>
      </div>

    </header>
  );
};

export default Navbar;