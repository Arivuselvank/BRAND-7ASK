function Input({
  type = "text",
  name,
  value,
  onChange,
  placeholder,
  required = false,
  className = "",
}) {
  return (
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      className={`w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition ${className}`}
    />
  );
}

export default Input;