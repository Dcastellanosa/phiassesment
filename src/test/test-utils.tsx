import React, { ReactElement } from 'react';
import { render, RenderOptions } from '@testing-library/react';
import { ApolloClientProvider } from '../graphql/apolloClient.tsx';

// Custom render function that includes Apollo provider
const customRender = (
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) => render(ui, { wrapper: ApolloClientProvider, ...options });

// Re-export everything from testing-library
export * from '@testing-library/react';

// Override render method
export { customRender as render }; 