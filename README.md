# GraphQL Data Table App

A React application that demonstrates the use of Apollo Client with GraphQL, displaying data in an interactive table with filtering capabilities.

## Features

- Apollo Client setup with mocked GraphQL data
- GraphQL query to fetch list of items
- Interactive data table using @tanstack/react-table
- Filter data by name (text search) and category (dropdown)
- Frontend filtering with React hooks
- Organized using Atomic Design principles
- Styled with Tailwind CSS

## Project Structure

```
src/
  ├── components/
  │   ├── atoms/          # Basic building blocks
  │   │   ├── Button.tsx
  │   │   ├── Input.tsx
  │   │   └── Select.tsx
  │   ├── molecules/      # Combinations of atoms
  │   │   ├── SearchField.tsx
  │   │   └── FilterSelect.tsx
  │   ├── organisms/      # Complex UI components
  │   │   ├── DataTable.tsx
  │   │   └── FilterBar.tsx
  │   ├── templates/      # Page layouts
  │   │   └── DataListTemplate.tsx
  │   └── pages/          # Full pages
  │       └── ItemListPage.tsx
  ├── graphql/
  │   ├── apolloClient.ts  # Apollo Client setup
  │   ├── mockData.ts      # Mock data for GraphQL
  │   └── schema.ts        # GraphQL schema and queries
  ├── App.tsx
  └── main.tsx
```

## Getting Started

### Prerequisites

- Node.js (version 16+)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:

```
npm install
```

### Running the Application

Start the development server:

```
npm run dev
```

The application will be available at `http://localhost:5173/`

### Building for Production

```
npm run build
```

## Technologies Used

- React
- TypeScript
- Apollo Client
- GraphQL
- @tanstack/react-table
- Tailwind CSS
- Vite
