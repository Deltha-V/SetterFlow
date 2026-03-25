import { useState, useCallback } from 'react';
import leadService from '../services/leadservice';
import authService from '../services/authservice.js';

export const useLeads = () => {
    const [leads, setLeads] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchLeads = useCallback(async () => {
        setLoading(true);
        try {
            const role = authService.getRole();
            // Decidimos qué servicio llamar según el rol guardado
            const data = role === 'admin' 
                ? await leadService.getAdminLeads() 
                : await leadService.getSetterLeads();
            setLeads(data);
        } catch (err) {
            console.error("Error al traer leads", err);
        } finally {
            setLoading(false);
        }
    }, []);

    const updateLeadStatus = async (id, newData) => {
        try {
            await leadService.updateLead(id, newData);
            await fetchLeads(); // Refrescamos la lista automáticamente
        } catch (err) {
            console.error("Error al actualizar", err);
        }
    };

    return { leads, loading, fetchLeads, updateLeadStatus };
};