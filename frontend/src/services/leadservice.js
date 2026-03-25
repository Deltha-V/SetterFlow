import api from "./api";

const leadService = {
  // --- RUTAS PARA EL SETTER ---
  
  // Trae la lista combinada: Leads Propios + Leads en la Pool (user_id = null)
  getSetterLeads: async () => {
    const response = await api.get("/setter/leads");
    return response.data.leads || [];
  },

  // Actualiza un lead. 
  // Si el lead estaba en la pool, el backend se lo asigna automáticamente al setter.
  updateLead: async (id, data) => {
    return await api.put(`/setter/lead/${id}/`, data);
  },


  // --- RUTAS PARA EL ADMIN ---

  // El Admin ve ABSOLUTAMENTE TODO
  getAdminLeads: async () => {
    const response = await api.get("/admin/leads");
    return response.data.leads || [];
  },

  // El Admin puede ver los leads de un setter específico (para la pestaña de Setters)
  getLeadsBySetter: async (userId) => {
    const response = await api.get(`/admin/leads/by-setter/${userId}`);
    return response.data.leads || [];
  },

  // Importación masiva de CSV
  importCSV: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return await api.post("/admin/import-leads", formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },

  // Estadísticas generales (Total leads, estados, etc.)
  getSummary: async () => {
    const response = await api.get("/admin/summary");
    return response.data.stats;
  },

  // Borrado físico de un lead (Solo Admin)
  deleteLead: async (id) => {
    return await api.delete(`/admin/lead/${id}/`);
  }
};

export default leadService;