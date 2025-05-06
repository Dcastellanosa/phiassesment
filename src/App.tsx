import React from 'react';
import './App.css';
import { ApolloClientProvider } from './graphql/apolloClient.tsx';
import ItemListPage from './components/pages/ItemListPage';

function App() {
  return (
    <ApolloClientProvider>
      <ItemListPage />
    </ApolloClientProvider>
  );
}

export default App;
