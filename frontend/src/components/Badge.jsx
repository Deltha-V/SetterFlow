const Badge = ({ children, className = '' }) => (
  <span 
    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide
    bg-[#1f2430]/60 border border-white/10 text-[#e6d3b1] backdrop-blur-md ${className}`}
  >
    {children}
  </span>
);

export default Badge;