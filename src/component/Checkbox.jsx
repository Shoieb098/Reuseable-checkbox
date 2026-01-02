const Checkbox = ({ label, checked, onChange }) => {
  return (
    <label className="flex items-center gap-3 cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="w-4 h-4 accent-orange-500"
      />
      <span className="text-sm text-gray-800">{label}</span>
    </label>
  );
};

export default Checkbox;
