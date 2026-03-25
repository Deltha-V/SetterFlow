import api from "./api";

const authService = {
    // 1. Iniciar sesión
    login: async (email, password) => {
        const response = await api.post("/auth/login", { email, password });
        
        if (response.data.access_token) {
            // Guardamos el token para que el interceptor de api.js lo lea
            localStorage.setItem("access_token", response.data.access_token);
            
            // Guardamos el rol para saber qué mostrar en la UI (Admin o Setter)
            // Asumiendo que tu backend devuelve el campo 'role'
            if (response.data.role) {
                localStorage.setItem("user_role", response.data.role);
            }
        }
        
        return response.data;
    },

    // 2. Cerrar sesión
    logout: () => {
        localStorage.removeItem("access_token");
        localStorage.removeItem("user_role");
        // Redirigir al login (esto se puede manejar en el componente)
        window.location.href = "/";
    },

    // 3. Helpers para verificar estado
    getToken: () => localStorage.getItem("access_token"),
    getRole: () => localStorage.getItem("user_role"),
    isAuthenticated: () => !!localStorage.getItem("access_token")
};

export default authService;