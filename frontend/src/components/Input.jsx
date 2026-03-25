// src/components/Input.jsx
const Input = ({ label, error, ...props }) => {
    return (
        <div className="flex flex-col gap-1.5 w-full text-left">
            {label && <label className="text-[10px] font-bold text-[#e6d3b1]/40 uppercase tracking-widest ml-1">{label}</label>}
            <input 
                {...props} // Solo pasan id, type, value, onChange, placeholder
                className="bg-white/[0.03] border border-white/10 rounded-xl p-3 text-[#e6d3b1] placeholder:text-gray-600 outline-none focus:border-[#b07a3a]/50 transition-colors"
            />
            {error && <span className="text-[10px] text-red-400 font-bold ml-1">{error}</span>}
        </div>
    );
};

export default Input;