import React, { useState, useEffect, useMemo } from 'react';
import FilterBar from '../organisms/FilterBar';
import DataTable from '../organisms/DataTable';

// Define the Item interface to match our GraphQL data
interface Item {
  id: number;
  category: string;
  createdAt: Date;
}

interface DataListTemplateProps {
  items: Item[];
  loading: boolean;
  error?: any;
}


const DataListTemplate: React.FC<DataListTemplateProps> = ({
  items,
  loading,
  error,
}) => {
  const [nameFilter, setNameFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');

  // Challenge 4
  const categories = useMemo(() => {
    if (!items) return [];
    return [];
  }, [items]);

  // Challenge 3
  const filteredItems = useMemo(() => {
    if (!items) return [];
    
    return items.filter(item => {
      // Apply name filter (case-insensitive)
      const nameMatches = !nameFilter || false;
      
      const categoryMatches = !categoryFilter || 
        item.category === categoryFilter;
      
      return nameMatches && categoryMatches;
    });
  }, [items, nameFilter, categoryFilter]);

  // Handle loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center h-40">
        <div className="text-lg text-gray-300">Loading data...</div>
      </div>
    );
  }

  // Handle error state
  if (error) {
    return (
      <div className="bg-red-900 border-l-4 border-red-500 text-red-200 p-4 mb-6 rounded">
        <p>Error loading data: {error.message}</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6 text-gray-100">Data List</h1>
      
      <FilterBar
        nameFilter={nameFilter}
        setNameFilter={setNameFilter}
        categoryFilter={categoryFilter}
        setCategoryFilter={setCategoryFilter}
        categories={categories}
      />
      
      {filteredItems.length > 0 ? (
        <DataTable data={filteredItems} />
      ) : (
        <div className="bg-gray-800 p-6 text-center rounded">
          <p className="text-gray-300">No matching items found.</p>
        </div>
      )}

      <div className="mt-4 text-sm text-gray-400">
        Showing {filteredItems.length} of {items.length} items
      </div>
    </div>
  );
};

export default DataListTemplate; 