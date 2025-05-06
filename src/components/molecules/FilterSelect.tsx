import React from 'react';
import Select from '../atoms/Select';

interface Option {
  value: string;
  label: string;
}

interface FilterSelectProps {
  options: Option[];
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  label?: string;
  placeholder?: string;
}

// FilterSelect molecule component that combines a label and a select
const FilterSelect: React.FC<FilterSelectProps> = ({
  options,
  value,
  onChange,
  label,
  placeholder = 'Select option...',
}) => {
  return (
    <div className="mb-4">
      {label && (
        <label className="block text-sm font-medium text-gray-300 mb-1">
          {label}
        </label>
      )}
      <Select
        options={options}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full"
      />
    </div>
  );
};

export default FilterSelect; 