import React from 'react';
import SearchField from '../molecules/SearchField';
import FilterSelect from '../molecules/FilterSelect';

interface FilterBarProps {
  nameFilter: string;
  setNameFilter: (value: string) => void;
  categoryFilter: string;
  setCategoryFilter: (value: string) => void;
  categories: string[];
}

// FilterBar organism component that combines search field and category filter
const FilterBar: React.FC<FilterBarProps> = ({
  nameFilter,
  setNameFilter,
  categoryFilter,
  setCategoryFilter,
  categories,
}) => {
  // Map categories to options format required by FilterSelect
  const categoryOptions = [
    { value: '', label: 'All Categories' },
    ...categories.map(category => ({ value: category, label: category })),
  ];

  return (
    <div className="bg-gray-800 p-4 mb-6 rounded-lg border border-gray-700">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <SearchField
            label="Filter by Name"
            placeholder="Search by name..."
            value={nameFilter}
            onChange={(e) => setNameFilter(e.target.value)}
          />
        </div>
        <div className="flex-1">
          <FilterSelect
            label="Filter by Category"
            options={categoryOptions}
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            placeholder="Select category"
          />
        </div>
      </div>
    </div>
  );
};

export default FilterBar; 