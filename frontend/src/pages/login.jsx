import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useauth';
import api from '../services/api'; // Necesario para la llamada de registro
import Button from '../components/Button';
import Input from '../components/Input';

const Login = () => {
    // Estado para alternar entre Login y Registro
    const [isRegister, setIsRegister] = useState(false);
    
    // Estados del formulario
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [username, setUsername] = useState(''); // Solo para registro
    
    const { login, loading: authLoading, error: authError, role } = useAuth();
    const [regLoading, setRegLoading] = useState(false);
    const [regError, setRegError] = useState(null);
    
    const navigate = useNavigate();

    // Redirección por rol (esto se mantiene igual)
    useEffect(() => {
        if (role) {
            navigate(role === 'admin' ? '/admin/dashboard' : '/dashboard');
        }
    }, [role, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (isRegister) {
            // LÓGICA DE REGISTRO
            setRegLoading(true);
            setRegError(null);
            try {
                await api.post('/auth/register', { 
                    username, 
                    email, 
                    password, 
                    role: 'setter' 
                });
                // Si sale bien, intentamos loguearlo automáticamente 
                // o simplemente pasamos al modo login
                await login(email, password);
            } catch (err) {
                setRegError(err.response?.data?.message || "Error al crear cuenta");
            } finally {
                setRegLoading(false);
            }
        } else {
            // LÓGICA DE LOGIN
            try {
                await login(email, password);
            } catch {
                console.error("Fallo en login");
            }
        }
    };

    return (
        <div className="min-h-screen bg-[#0b0c10] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden transition-colors duration-500">
            
            {/* Decoración (se mantiene) */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#b07a3a]/10 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="sm:mx-auto sm:w-full sm:max-w-md text-center relative z-10">
                <h2 className="text-5xl font-black text-[#e6d3b1] tracking-tighter">
                    Setter<span className="text-[#b07a3a]">Flow</span>
                </h2>
                <p className="mt-3 text-sm text-[#e6d3b1]/50 font-medium">
                    {isRegister ? 'Crea tu cuenta de Setter' : 'Gestión inteligente de leads'}
                </p>
            </div>

            <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
                <div className="bg-white/[0.03] backdrop-blur-xl py-10 px-8 shadow-2xl rounded-2xl border border-white/10 sm:px-12 transition-all">
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        
                        {/* Campo dinámico: Solo aparece en Registro */}
                        {isRegister && (
                            <div className="animate-in fade-in slide-in-from-left-4 duration-300">
                                <Input
                                    label="Nombre de Usuario"
                                    required
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    placeholder="tu_nombre"
                                    className="bg-white/5 border-white/10 text-white"
                                />
                            </div>
                        )}

                        <Input
                            label="Correo Electrónico"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="tu@ejemplo.com"
                            className="bg-white/5 border-white/10 text-white"
                        />

                        <Input
                            label="Contraseña"
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className="bg-white/5 border-white/10 text-white"
                        />

                        {/* Manejo de errores dinámico */}
                        {(authError || regError) && (
                            <div className="bg-red-500/10 text-red-400 p-4 rounded-xl text-xs font-bold border border-red-500/20">
                                ⚠️ {authError || regError}
                            </div>
                        )}

                        <div className="pt-2">
                            <Button
                                type="submit"
                                fullWidth
                                loading={authLoading || regLoading}
                                className="bg-[#b07a3a] hover:bg-[#8e622e] text-white border-none shadow-lg shadow-[#b07a3a]/20"
                            >
                                {isRegister ? 'Registrarme' : 'Ingresar al Panel'}
                            </Button>
                        </div>
                    </form>

                    {/* INTERRUPTOR DE MODO */}
                    <div className="mt-6 text-center">
                        <button 
                            onClick={() => setIsRegister(!isRegister)}
                            className="text-xs text-[#e6d3b1]/40 hover:text-[#e6d3b1] transition-colors"
                        >
                            {isRegister 
                                ? "¿Ya tienes cuenta? Inicia Sesión" 
                                : "¿No tienes cuenta? Regístrate aquí"}
                        </button>
                    </div>
                </div>
                
                <p className="mt-8 text-center text-[10px] text-[#e6d3b1]/30 uppercase tracking-[0.2em]">
                    &copy; 2026 SetterFlow CRM. Powered by Efficiency.
                </p>
            </div>
        </div>
    );
};

export default Login;
