const ColumnHeader = ({ title, count }) => (
  <div className="flex justify-between items-center mb-4 px-2">
    <h3 className="font-bold text-gray-700 uppercase text-sm tracking-wider">{title}</h3>
    <span className="bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded-full">{count}</span>
  </div>
);

export default ColumnHeader;