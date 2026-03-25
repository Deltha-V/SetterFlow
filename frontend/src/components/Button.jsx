// src/components/Button.jsx
const Button = ({ children, variant, fullWidth, loading, ...props }) => {
    // Definimos las clases según la variante
    const baseStyles = "transition-all duration-200 font-bold rounded-xl flex items-center justify-center gap-2";
    const variants = {
        primary: "bg-[#b07a3a] text-white hover:bg-[#8e622e] shadow-lg shadow-[#b07a3a]/20",
        secondary: "bg-white/5 text-[#e6d3b1] border border-white/10 hover:bg-white/10"
    };
    
    const widthStyle = fullWidth ? "w-full" : "";

    return (
        <button 
            {...props} // Aquí van type, onClick, etc.
            disabled={loading || props.disabled}
            className={`${baseStyles} ${variants[variant] || variants.primary} ${widthStyle} p-3 disabled:opacity-50`}
        >
            {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : children}
        </button>
    );
};

export default Button; // ¡Asegúrate de tener el export default!