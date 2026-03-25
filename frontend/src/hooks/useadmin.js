import { useState } from 'react';
import leadService from '../services/leadservice';

export const useAdmin = () => {
    const [stats, setStats] = useState(null);
    const [importing, setImporting] = useState(false);

    const getDashboardStats = async () => {
        const data = await leadService.getSummary();
        setStats(data);
    };

    const importData = async (file) => {
        setImporting(true);
        try {
            await leadService.importCSV(file);
            // Podríamos disparar una notificación de éxito aquí
        } finally {
            setImporting(false);
        }
    };

    return { stats, importing, getDashboardStats, importData };
};