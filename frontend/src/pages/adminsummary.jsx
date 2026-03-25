import { useEffect } from 'react';
import { useAdmin } from '../hooks/useadmin';
import DataTable from '../components/DataTable';

const AdminSummary = () => {
    const { stats, getDashboardStats, loading } = useAdmin();

    useEffect(() => {
        getDashboardStats();
    }, [getDashboardStats]);

    if (loading || !stats) {
        return (
            <div className="flex flex-col items-center justify-center h-full gap-4">
                <div className="w-12 h-12 border-4 border-[#b07a3a]/20 border-t-[#b07a3a] rounded-full animate-spin" />
                <p className="text-[#e6d3b1]/60 font-medium animate-pulse">Calculando métricas en tiempo real...</p>
            </div>
        );
    }

    const columns = [
        { key: 'name', label: 'Setter' },
        { key: 'in_progress', label: 'En Proceso' },
        { 
            key: 'completed', 
            label: 'Completados',
            render: (val) => <span className="font-bold text-[#e6d3b1]">{val}</span>
        },
        { 
            key: 'efficiency', 
            label: 'Efectividad',
            render: (val) => (
                <div className="flex items-center gap-4">
                    <div className="flex-1 bg-white/5 rounded-full h-1.5 min-w-[100px] overflow-hidden">
                        <div 
                            className="bg-gradient-to-r from-[#b07a3a] to-[#e6d3b1] h-full rounded-full transition-all duration-1000 shadow-[0_0_8px_rgba(176,122,58,0.4)]" 
                            style={{ width: `${val}%` }}
                        />
                    </div>
                    <span className="text-xs font-mono font-bold text-[#b07a3a]">{val}%</span>
                </div>
            )
        }
    ];

    return (
        <div className="flex flex-col h-full p-6 gap-8 overflow-y-auto">
            
            {/* --- HEADER --- */}
            <div className="shrink-0">
                <h2 className="text-2xl font-bold text-[#e6d3b1]">Análisis de Rendimiento</h2>
                <p className="text-sm text-[#e6d3b1]/60">Métricas de conversión y productividad del equipo.</p>
            </div>

            {/* --- GRID DE STATS (GLASSMorphism) --- */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 shrink-0">
                <StatCard 
                    label="Total Leads" 
                    value={stats.total_leads} 
                    subtext="Leads totales importados"
                    icon="📈"
                    accentColor="border-blue-500/20"
                />
                <StatCard 
                    label="Tasa de Cierre" 
                    value={`${stats.conversion_rate}%`} 
                    subtext="Eficiencia de conversión"
                    icon="🎯"
                    accentColor="border-[#b07a3a]/30"
                />
                <StatCard 
                    label="Pool Disponible" 
                    value={stats.backlog_count} 
                    subtext="Listos para asignar"
                    icon="🌊"
                    accentColor="border-emerald-500/20"
                />
            </div>

            {/* --- SECCIÓN DE TABLA --- */}
            <div className="flex flex-col flex-1 min-h-[400px]">
                <div className="mb-4 flex items-center justify-between px-2">
                    <h3 className="text-lg font-bold text-[#e6d3b1]">Rendimiento por Equipo</h3>
                    <span className="text-[10px] uppercase tracking-widest text-[#e6d3b1]/40 font-bold">Live Data</span>
                </div>
                
                <div className="bg-white/[0.02] backdrop-blur-md rounded-2xl border border-white/5 overflow-hidden shadow-2xl">
                    <DataTable 
                        columns={columns} 
                        data={stats.setters_performance} 
                        emptyMessage="No hay datos de rendimiento registrados todavía."
                    />
                </div>
            </div>
        </div>
    );
};

// Componente Interno StatCard con Estética Premium
const StatCard = ({ label, value, subtext, icon, accentColor }) => (
    <div className={`relative overflow-hidden bg-white/[0.03] backdrop-blur-xl p-6 rounded-2xl border ${accentColor} transition-all duration-300 hover:bg-white/[0.06] group`}>
        {/* Glow de fondo al hacer hover */}
        <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/5 rounded-full blur-2xl group-hover:bg-white/10 transition-colors" />
        
        <div className="flex justify-between items-start mb-4 relative z-10">
            <p className="text-[10px] font-bold text-[#e6d3b1]/40 uppercase tracking-[0.2em]">{label}</p>
            <span className="text-2xl grayscale group-hover:grayscale-0 transition-all">{icon}</span>
        </div>
        
        <div className="relative z-10">
            <p className="text-4xl font-black text-[#e6d3b1] tracking-tight">{value}</p>
            <p className="text-xs text-[#e6d3b1]/30 mt-2 font-medium tracking-wide">{subtext}</p>
        </div>
    </div>
);

export default AdminSummary;