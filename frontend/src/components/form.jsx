const FormCard = ({ title, children, footer }) => (
  <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
    <div className="p-6 border-b border-gray-50">
      <h3 className="text-lg font-bold text-gray-800">{title}</h3>
    </div>
    <div className="p-6 flex flex-col gap-4">
      {children}
    </div>
    {footer && (
      <div className="p-4 bg-gray-50 flex justify-end gap-2">
        {footer}
      </div>
    )}
  </div>
);

export default FormCard;