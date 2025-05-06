import React from 'react';

interface Option {
  value: string;
  label: string;
}

interface SelectProps {
  options: Option[];
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  className?: string;
  name?: string;
  id?: string;
  placeholder?: string;
}

// Select component that can be reused across the application
const Select: React.FC<SelectProps> = ({
  options,
  value,
  onChange,
  className = '',
  name,
  id,
  placeholder,
}) => {
  return (
    <select
      value={value}
      onChange={onChange}
      className={`px-3 py-2 bg-gray-800 text-gray-200 border border-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
      name={name}
      id={id}
    >
      {placeholder && (
        <option value="" className="bg-gray-800 text-gray-200">{placeholder}</option>
      )}
      {options.map((option) => (
        <option key={option.value} value={option.value} className="bg-gray-800 text-gray-200">
          {option.label}
        </option>
      ))}
    </select>
  );
};

export default Select; 