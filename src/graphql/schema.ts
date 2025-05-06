import { gql } from '@apollo/client';

// Define GraphQL schema
export const typeDefs = gql`
  type Item {
    id: ID!
    name: String!
    category: String!
    status: String!
    createdAt: String!
  }

  type Query {
    items: [Item!]!
  }
`;

// Define GraphQL query to fetch items
export const GET_ITEMS = gql`
  query GetItems {
    items {
      id
      name
      category
      status
      createdAt
    }
  }
`; 