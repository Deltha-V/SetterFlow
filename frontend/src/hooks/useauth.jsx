import { createContext, useContext, useMemo, useState } from 'react';
import authService from '../services/authservice';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [role, setRole] = useState(localStorage.getItem('role'));
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const login = async (email, password) => {
        setLoading(true);
        setError(null);

        try {
            const data = await authService.login(email, password);
            setToken(data.access_token);
            setRole(data.role);
            localStorage.setItem('token', data.access_token);
            localStorage.setItem('role', data.role);
        } catch (err) {
            setError(err.response?.data?.msg || 'Error al iniciar sesion');
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        setToken(null);
        setRole(null);
        localStorage.removeItem('token');
        localStorage.removeItem('role');
    };

    const value = useMemo(() => ({
        token,
        role,
        loading,
        error,
        login,
        logout
    }), [token, role, loading, error]);

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth debe usarse dentro de un AuthProvider');
    }
    return context;
};