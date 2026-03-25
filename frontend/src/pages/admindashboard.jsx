import { useEffect, useState } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { useLeads } from '../hooks/useleads';
import { useAdmin } from '../hooks/useadmin';
import LeadCard from '../components/LeadCard'; // En el próximo paso refactorizamos este
import ColumnHeader from '../components/ColumnHeader';

const AdminDashboard = () => {
    const { leads, fetchLeads, updateLeadStatus } = useLeads();
    const { importData, importing } = useAdmin();
    const [selectedSetter, setSelectedSetter] = useState('all');

    useEffect(() => {
        fetchLeads();
    }, [fetchLeads]);

    // Extraemos setters únicos para el filtro
    const setters = [...new Set(leads.map(l => l.setter_name).filter(Boolean))];

    const onDragEnd = async (result) => {
        const { destination, source, draggableId } = result;
        if (!destination || (destination.droppableId === source.droppableId && destination.index === source.index)) return;
        
        await updateLeadStatus(draggableId, { status: destination.droppableId });
    };

    const handleFileImport = async (e) => {
        const file = e.target.files[0];
        if (file) {
            await importData(file);
            fetchLeads(); // Refrescamos tras importar
        }
    };

    // Filtrado: Muestra Backlog (Pool) + Leads del setter elegido
    const filteredLeads = selectedSetter === 'all' 
        ? leads 
        : leads.filter(l => l.setter_name === selectedSetter || (l.status === 'backlog' && !l.user_id));

    // Volamos los colores hardcodeados de acá, el glassmorphism se encarga abajo
    const columns = [
        { id: 'backlog', title: 'Backlog (Pool)' },
        { id: 'contacto', title: 'Contacto' },
        { id: 'desarrollo', title: 'Desarrollo' },
        { id: 'completa', title: 'Lead Completa' }
    ];

    return (
        <div className="flex flex-col h-full p-6 gap-6">
            
            {/* --- HEADER DE LA PÁGINA --- */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-2 shrink-0">
                <div>
                    <h2 className="text-2xl font-bold text-[#e6d3b1]">Panel de Supervisión</h2>
                    <p className="text-sm text-[#e6d3b1]/60">Monitoreo global y gestión de carga de leads.</p>
                </div>

                <div className="flex items-center gap-2">
                    {/* Selector de Filtro (Estilo Glass) */}
                    <select 
                        className="px-4 py-2 rounded-[5px] transition-all duration-300 bg-[#1f2430]/80 border border-white/10 text-[#e6d3b1] focus:outline-none focus:ring-1 focus:ring-[#b07a3a]/50 backdrop-blur-md cursor-pointer hover:bg-[#5a616e]/80 shadow-lg"
                        value={selectedSetter}
                        onChange={(e) => setSelectedSetter(e.target.value)}
                    >
                        <option value="all">Ver Todos</option>
                        {setters.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>

                    {/* Botón Importar (Hereda el estilo del átomo Button pero es un label) */}
                    <label className="px-4 py-2 rounded-md font-medium transition-all duration-300 bg-[#1f2430]/80 border border-white/10 text-[#e6d3b1] hover:bg-[#5a616e]/80 hover:border-white/20 hover:shadow-[0_0_15px_rgba(90,97,110,0.4)] backdrop-blur-md shadow-lg cursor-pointer flex items-center justify-center">
                        <input type="file" className="hidden" accept=".csv" onChange={handleFileImport} />
                        {importing ? (
                            <span className="flex items-center gap-2">
                                <div className="w-4 h-4 border-2 border-[#e6d3b1]/30 border-t-[#e6d3b1] rounded-full animate-spin" />
                                Subiendo...
                            </span>
                        ) : 'Importar Leads'}
                    </label>
                </div>
            </div>

            {/* --- TABLERO TIPO TRELLO --- */}
            <DragDropContext onDragEnd={onDragEnd}>
                {/* Contenedor con overflow horizontal para no aplastar las columnas */}
                <div className="flex-1 overflow-x-auto overflow-y-hidden">
                    <div className="flex gap-2 h-full pb-4 min-w-max">
                        {columns.map((col) => (
                            <Droppable key={col.id} droppableId={col.id}>
                                {(provided, snapshot) => (
                                    <div 
                                        {...provided.droppableProps}
                                        ref={provided.innerRef}
                                        className={`w-[320px] flex flex-col rounded-[5px] p-3 border transition-all duration-300
                                            /* Glassmorphism de las columnas */
                                            bg-white/[0.02] backdrop-blur-md
                                            ${snapshot.isDraggingOver ? 'border-[#b07a3a]/50 shadow-[0_0_15px_rgba(176,122,58,0.15)]' : 'border-white/5'}
                                        `}
                                    >
                                        <ColumnHeader 
                                            title={col.title} 
                                            count={filteredLeads.filter(l => l.status === col.id).length} 
                                        />
                                        
                                        {/* Zona de Cards */}
                                        <div className="mt-2 space-y-2 flex-1 overflow-y-auto pr-1">
                                            {filteredLeads
                                                .filter((lead) => lead.status === col.id)
                                                .map((lead, index) => (
                                                    <Draggable key={lead.id.toString()} draggableId={lead.id.toString()} index={index}>
                                                        {(p, s) => (
                                                            <div 
                                                                ref={p.innerRef} 
                                                                {...p.draggableProps} 
                                                                {...p.dragHandleProps}
                                                                className={`${s.isDragging ? 'z-50 shadow-2xl scale-[1.02] rotate-2' : ''} transition-transform`}
                                                            >
                                                                <LeadCard 
                                                                    {...lead} 
                                                                    setterName={lead.setter}
                                                                    onUpdate={updateLeadStatus}
                                                                />
                                                            </div>
                                                        )}
                                                    </Draggable>
                                                ))
                                            }
                                            {provided.placeholder}
                                        </div>
                                    </div>
                                )}
                            </Droppable>
                        ))}
                    </div>
                </div>
            </DragDropContext>
        </div>
    );
};

export default AdminDashboard;
