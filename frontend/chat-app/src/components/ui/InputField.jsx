

import React, { useContext } from "react";

// Theme context is used to apply light/dark mode styles
import { ThemeContext } from "../../context/ThemeContext";

const InputField = ({
  label,
  type,
  name,
  value,
  min,
  max,
  handleChange,
  placeholder,
  className = "",
  disabled,
}) => {
  // Get current theme
  const { theme } = useContext(ThemeContext);

  // Check dark mode
  const isDark = theme === "Dark Mode";

  return (
    <div className="flex flex-col gap-1 w-full min-w-0">
      {/* Label */}
      {label && (
        <label
          className={`
            text-[10px]
            sm:text-[11px]
            font-medium
            leading-none
            ${
              isDark
                ? "text-gray-300"
                : "text-gray-600"
            }
          `}
        >
          {label}
        </label>
      )}

      {/* Input */}
      <input
        type={type}
        name={name}
        value={value}
        min={min}
        max={max}
        onChange={handleChange}
        placeholder={placeholder || `Enter ${label || ""}`}
        disabled={disabled}
        className={`
          w-full
          min-w-0

          !h-[30px]
          !min-h-[30px]

          !px-2
          !py-0

          text-[11px]
          leading-none

          rounded-md
          border
          outline-none

          transition-colors
          duration-200

          ${
            isDark
                  ? `
                   bg-[#24231F]
                    text-white
                    border-gray-700
                    placeholder:text-gray-400
                    focus:ring-gray-500
                  `
                  : `
                    bg-white
                    text-black
                    border-gray-300
                    placeholder:text-gray-400
                    focus:ring-gray-400
                  `
          }

          ${className}
        `}
      />
    </div>
  );
};

export default InputField;