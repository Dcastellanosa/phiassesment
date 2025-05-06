# Testing Documentation

This project includes a comprehensive test suite to ensure all components and features work as expected. We use Vitest as our test runner along with React Testing Library for testing React components.

## Test Structure

Tests are organized alongside the components they test, following best practices for maintainability:

- `src/components/pages/ItemListPage.test.tsx` - Tests for the main page component
- `src/components/templates/DataListTemplate.test.tsx` - Tests for the template that contains filtering logic
- `src/components/organisms/DataTable.test.tsx` - Tests for the table display component
- `src/components/organisms/FilterBar.test.tsx` - Tests for the filtering UI component

## Tests Coverage

The test suite covers the following key features:

### 1. Table Data Display
- Verifies that the table displays data correctly
- Ensures all 10 mock items are shown initially
- Checks that the table rows and cells contain the correct content

### 2. Table Columns
- Confirms all expected columns are present (ID, Name, Category, Status, Created At)
- Validates the column headers show the correct text
- Checks that column data is displayed properly

### 3. Name Filter
- Tests that filtering by name works correctly
- Verifies that only matching items are shown when a filter is applied
- Confirms the item count updates properly when filtering

### 4. Category Filter
- Tests that filtering by category works correctly
- Verifies that only items of the selected category are shown
- Checks that the filter dropdown contains all available categories

### 5. Combined Filtering
- Tests that name and category filters can be used together
- Confirms that only items matching both filter criteria are displayed

### 6. Edge Cases
- Tests the loading state
- Tests error state display
- Tests empty results display when no items match filters

## Running Tests

To run the tests, use the following commands:

```bash
# Run all tests once
npm test

# Run tests in watch mode (reruns when files change)
npm run test:watch

# Run tests with coverage report
npm run test:coverage
```

## Mock Setup

Tests use mocked data from `src/graphql/mockData.ts` and a mocked Apollo Client to simulate GraphQL requests without requiring an actual server. This ensures tests are fast and deterministic. 