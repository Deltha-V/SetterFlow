import { useEffect } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { useLeads } from '../hooks/useleads';
import LeadCard from '../components/LeadCard';
import ColumnHeader from '../components/ColumnHeader';

const SetterDashboard = () => {
    const { leads, loading, fetchLeads, updateLeadStatus } = useLeads();

    useEffect(() => { 
        fetchLeads(); 
    }, [fetchLeads]);

    const onDragEnd = async (result) => {
        const { destination, source, draggableId } = result;
        if (!destination || (destination.droppableId === source.droppableId && destination.index === source.index)) return;

        await updateLeadStatus(draggableId, { status: destination.droppableId });
    };

    const columns = [
        { id: 'backlog', title: 'Backlog (Pool)' },
        { id: 'contacto', title: 'Contacto' },
        { id: 'desarrollo', title: 'Desarrollo' },
        { id: 'completa', title: 'Lead Completa' }
    ];

    if (loading && leads.length === 0) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="flex flex-col items-center gap-2">
                    <div className="w-10 h-10 border-4 border-[#b07a3a]/30 border-t-[#b07a3a] rounded-[5px] animate-spin" />
                    <p className="text-[#e6d3b1] font-medium animate-pulse">Preparando tu tablero...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full p-6 gap-6">
            
            {/* --- HEADER --- */}
            <div className="shrink-0">
                <h2 className="text-2xl font-bold text-[#e6d3b1]">Mi Espacio de Trabajo</h2>
                <p className="text-sm text-[#e6d3b1]/60">Gestioná tu flujo de ventas y reclamá leads del backlog.</p>
            </div>
            
            {/* --- TABLERO --- */}
            <DragDropContext onDragEnd={onDragEnd}>
                <div className="flex-1 overflow-x-auto overflow-y-hidden">
                    <div className="flex gap-5 h-full pb-4 min-w-max">
                        {columns.map((col) => (
                            <Droppable key={col.id} droppableId={col.id}>
                                {(provided, snapshot) => (
                                    <div 
                                        {...provided.droppableProps} 
                                        ref={provided.innerRef} 
                                        className={`w-[300px] flex flex-col rounded-xl p-3 border transition-all duration-300
                                            bg-white/[0.02] backdrop-blur-md
                                            ${snapshot.isDraggingOver ? 'border-[#b07a3a]/50 shadow-[0_0_15px_rgba(176,122,58,0.1)]' : 'border-white/5'}
                                        `}
                                    >
                                        <ColumnHeader 
                                            title={col.title} 
                                            count={leads.filter(l => l.status === col.id).length} 
                                        />
                                        
                                        <div className="mt-4 space-y-3 flex-1 overflow-y-auto pr-1">
                                            {leads
                                                .filter(l => l.status === col.id)
                                                .map((lead, index) => (
                                                    <Draggable 
                                                        key={lead.id} 
                                                        draggableId={lead.id.toString()} 
                                                        index={index}
                                                    >
                                                        {(p, s) => (
                                                            <div 
                                                                ref={p.innerRef} 
                                                                {...p.draggableProps} 
                                                                {...p.dragHandleProps}
                                                                className={`${s.isDragging ? 'z-50 shadow-2xl scale-[1.02] rotate-1' : ''} transition-transform`}
                                                            >
                                                                <LeadCard 
                                                                {...lead}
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

export default SetterDashboard;
