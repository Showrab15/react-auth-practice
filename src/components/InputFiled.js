// src/components/TextInput.jsx
import { useState } from "react";

const InputField = ({
  label,
  type,
  value,
  onChange,
  error,
  showPasswordToggle,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const togglePassword = () => setShowPassword((prev) => !prev);

  return (
    <div className="mb-4">
      <label className="block mb-1 font-semibold">{label}</label>
      <div className="relative">
        <input
          type={
            showPasswordToggle ? (showPassword ? "text" : "password") : type
          }
          value={value}
          onChange={onChange}
          className="w-full p-2 border rounded focus:outline-none focus:ring focus:ring-blue-300"
        />
        {showPasswordToggle && (
          <button
            type="button"
            onClick={togglePassword}
            className="absolute right-2 top-2 text-gray-500"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        )}
      </div>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};

export default InputField;
