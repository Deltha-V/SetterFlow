import React, { useState } from 'react';

const LeadCard = ({ id, name, contact, priority, notes, setterName, onUpdate }) => {
    // Estado para controlar si la tarjeta está expandida
    const [isExpanded, setIsExpanded] = useState(false);
    const [isEditingNotes, setIsEditingNotes] = useState(false);
    const [tempNotes, setTempNotes] = useState(notes);

    // 🎨 Configuración de Prioridades (Colores y Brillo)
    const priorityConfig = {
        1: { label: "Alta", color: "bg-red-500", glow: "shadow-[0_0_8px_rgba(239,68,68,0.5)]" },
        2: { label: "Media", color: "bg-yellow-400", glow: "shadow-[0_0_8px_rgba(250,204,21,0.4)]" },
        3: { label: "Baja", color: "bg-green-500", glow: "shadow-[0_0_8px_rgba(34,197,94,0.4)]" }
    };

    const current = priorityConfig[priority] || priorityConfig[3];

    // Alternar expansión (prevemos que no sea clic en botones internos)
    const toggleExpand = (e) => {
        // Si estamos editando notas o haciendo clic en el enlace, no colapsar
        if (isEditingNotes || e.target.closest('button') || e.target.closest('a')) return;
        setIsExpanded(!isExpanded);
    };

    // Rotar prioridad (interactiva)
    const handlePriorityCycle = (e) => {
        e.stopPropagation(); // Evitar expandir/colapsar al tocar la barra
        let nextPriority = priority + 1;
        if (nextPriority > 3) nextPriority = 1; 
        onUpdate(id, { priority: nextPriority });
    };

    const handleSaveNotes = (e) => {
        e.stopPropagation();
        onUpdate(id, { notes: tempNotes });
        setIsEditingNotes(false);
    };

    return (
        <div 
            onClick={toggleExpand}
            className={`group relative bg-white/[0.02] backdrop-blur-sm border border-white/5 rounded-lg transition-all duration-300 ease-in-out cursor-pointer hover:bg-white/[0.05] hover:border-white/10 ${isExpanded ? 'p-4 pl-6 shadow-2xl' : 'p-2 pl-5 shadow-lg'}`}
        >
            
            {/* 1. BARRA LATERAL DE PRIORIDAD (Interactiva) */}
            <div 
                onClick={handlePriorityCycle}
                title={`Prioridad ${current.label} - Clic para cambiar`}
                className={`absolute left-0 rounded-r-full cursor-pointer transition-all duration-300 ${current.color} ${current.glow} ${isExpanded ? 'top-3 bottom-3 w-1.5 hover:w-2.5' : 'top-2 bottom-2 w-1 hover:w-2'}`}
            />

            {/* --- VISTA COMPACTA (Siempre visible) --- */}
            <div className="flex justify-between items-center gap-2">
                <h4 className={`font-bold text-[#e6d3b1] leading-tight pr-2 transition-all ${isExpanded ? 'text-sm tracking-tight' : 'text-xs truncate'}`} title={name}>
                    {name}
                </h4>
                
                {/* Indicador visual de expansión (flecha sutil) */}
                <span className={`text-[#e6d3b1]/20 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                </span>
            </div>

            {/* --- VISTA EXPANDIDA (Contenido colapsable) --- */}
            <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isExpanded ? 'max-h-[300px] opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
                
                {/* 2. CAMPO DE NOTAS EDITABLE */}
                <div className="relative mb-4 group/notes">
                    <h5 className="text-[10px] font-bold text-[#e6d3b1]/40 uppercase tracking-widest mb-1.5 ml-1">Notas</h5>
                    
                    {isEditingNotes ? (
                        <div className="flex flex-col gap-2">
                            <textarea 
                                className="w-full text-xs p-2.5 bg-black/30 border border-white/10 rounded-lg outline-none focus:border-[#b07a3a]/50 text-gray-200 placeholder-gray-600 shadow-inner"
                                value={tempNotes}
                                onChange={(e) => setTempNotes(e.target.value)}
                                rows="3"
                                autoFocus
                            />
                            <div className="flex justify-end gap-2">
                                <button onClick={(e) => { e.stopPropagation(); setIsEditingNotes(false); }} className="text-[10px] text-gray-500 hover:text-white uppercase font-bold tracking-widest px-2 py-1">Cancelar</button>
                                <button onClick={handleSaveNotes} className="text-[10px] bg-[#b07a3a] text-white px-3 py-1 rounded-md font-bold hover:bg-[#8e622e]">GUARDAR</button>
                            </div>
                        </div>
                    ) : (
                        <div className="relative p-2.5 bg-black/10 rounded-lg border border-white/5 shadow-inner hover:border-white/10 transition-colors">
                            <p className="text-[11px] text-[#e6d3b1]/60 leading-relaxed italic">
                                {notes || "Sin notas..."}
                            </p>
                            <button 
                                onClick={(e) => { e.stopPropagation(); setIsEditingNotes(true); }}
                                className="absolute -right-2 -top-2 p-1.5 bg-[#1f2430] border border-white/10 rounded-md opacity-0 group-hover/notes:opacity-100 text-[#b07a3a] hover:text-[#e6d3b1] transition-all shadow-xl"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>
                            </button>
                        </div>
                    )}
                </div>

                {/* FOOTER EXPANDIDO: Contacto y Setter */}
                <div className="flex items-center justify-between pt-3 border-t border-white/5 gap-2">
                    <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#1f2430] to-[#b07a3a]/20 flex items-center justify-center border border-white/10 shadow-inner">
                            <span className="text-[9px] font-bold text-[#e6d3b1]">{setterName?.charAt(0).toUpperCase() || '?'}</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[10px] text-[#e6d3b1]/30 font-semibold leading-tight">{setterName || 'Sin asignar'}</span>
                            <span className="text-[8px] text-[#e6d3b1]/20 uppercase tracking-wider">Setter</span>
                        </div>
                    </div>

                    {contact && (
                        <a 
                            href={contact} 
                            target="_blank" 
                            rel="noreferrer"
                            className="p-2 bg-blue-500/10 text-blue-400 rounded-lg hover:bg-blue-500/20 transition-colors shadow-lg border border-blue-500/10"
                            title="Ver Perfil de Contacto"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
};

export default LeadCard;