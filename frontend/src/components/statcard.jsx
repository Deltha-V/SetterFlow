const StatCard = ({ label, value, icon }) => (
  <div className="bg-white p-6 rounded-[5px] shadow-sm border border-gray-100 flex items-center gap-4">
    <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
      {icon} {/* Aquí irá el componente de Lucide */}
    </div>
    <div>
      <p className="text-sm text-gray-500 font-medium">{label}</p>
      <p className="text-2xl font-bold text-gray-800">{value}</p>
    </div>
  </div>
);

export default StatCard;