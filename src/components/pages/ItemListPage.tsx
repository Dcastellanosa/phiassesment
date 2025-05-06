import React from 'react';
import { useQuery } from '@apollo/client';
import { GET_ITEMS } from '../../graphql/schema';
import DataListTemplate from '../templates/DataListTemplate';

// ItemListPage page component that fetches data and renders the DataListTemplate
const ItemListPage: React.FC = () => {
  // Use Apollo's useQuery hook to fetch data
  const { loading, error, data } = useQuery(GET_ITEMS);

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="py-10">
        <header className="mb-8">
          <div className="container mx-auto px-4">
            <h1 className="text-3xl font-bold text-gray-100">Item Management</h1>
          </div>
        </header>
        <main>
          <div className="container mx-auto px-4">
            <DataListTemplate
              items={data?.items || []}
              loading={loading}
              error={error}
            />
          </div>
        </main>
      </div>
    </div>
  );
};

export default ItemListPage; 