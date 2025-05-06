import { gql } from '@apollo/client';

// Define GraphQL schema
export const typeDefs = gql`
  scalar DateTime

  type Item {
    id: Int!
    category: String!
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
      category
      createdAt
    }
  }
`; 