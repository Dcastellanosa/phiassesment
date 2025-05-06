import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, within, waitFor, fireEvent } from '../../test/test-utils';
import userEvent from '@testing-library/user-event';
import ItemListPage from './ItemListPage';
import { mockItems } from '../../graphql/mockData';
import { GET_ITEMS } from '../../graphql/schema';

// Mock the Apollo client hook
vi.mock('@apollo/client', async () => {
  const actual = await vi.importActual('@apollo/client');
  return {
    ...actual,
    useQuery: () => ({
      loading: false,
      error: undefined,
      data: { items: mockItems }
    })
  };
});

describe('ItemListPage Component', () => {
  beforeEach(() => {
    render(<ItemListPage />);
  });

  // Test 1: Verify that the table displays data
  it('should display data in the table', async () => {
    // Wait for data to be loaded and rendered
    await waitFor(() => {
      expect(screen.getByText('Project Alpha')).toBeInTheDocument();
    });

    // Check that we have 10 rows (for the mock data items)
    const rows = screen.getAllByRole('row');
    // +1 for the header row
    expect(rows.length).toBe(mockItems.length + 1);
  });

  // Test 2: Verify the columns displayed in the table
  it('should display the correct columns in the table', async () => {
    // Check for column headers
    await waitFor(() => {
      expect(screen.getByText('ID')).toBeInTheDocument();
      expect(screen.getByText('Name')).toBeInTheDocument();
      expect(screen.getByText('Category')).toBeInTheDocument();
      expect(screen.getByText('Status')).toBeInTheDocument();
      expect(screen.getByText('Created At')).toBeInTheDocument();
    });

    // Check that each row has content for each column
    const firstRow = screen.getAllByRole('row')[1]; // First data row (index 0 is the header)
    const cells = within(firstRow).getAllByRole('cell');
    
    expect(cells[0].textContent).toBe('1'); // ID
    expect(cells[1].textContent).toBe('Project Alpha'); // Name
    expect(cells[2].textContent).toBe('Development'); // Category
    expect(cells[3].textContent).toBe('Active'); // Status
    // Date will be formatted, so we just check it's not empty
    expect(cells[4].textContent).not.toBe('');
  });

  // Test 3: Test the name filter functionality
  it('should filter items by name', async () => {
    const user = userEvent.setup();
    
    // Verify all items are initially displayed
    expect(screen.getAllByRole('row').length).toBe(mockItems.length + 1);
    
    // Get the name filter input
    const nameFilter = screen.getByPlaceholderText('Search by name...');
    
    // Type a search term
    await user.clear(nameFilter);
    await user.type(nameFilter, 'Alpha');
    
    // Verify only matching items are displayed
    await waitFor(() => {
      const rows = screen.getAllByRole('row');
      // Header row + matching item (Project Alpha)
      expect(rows.length).toBe(2);
      expect(screen.getByText('Project Alpha')).toBeInTheDocument();
      expect(screen.queryByText('Marketing Campaign')).not.toBeInTheDocument();
    });
  });

  // Test 4: Test the category filter functionality
  it('should filter items by category', async () => {
    const user = userEvent.setup();
    
    // Get the category filter select
    const categoryFilter = screen.getByRole('combobox');
    
    // Select a category (Development)
    await user.selectOptions(categoryFilter, 'Development');
    
    // Verify only matching items are displayed
    await waitFor(() => {
      // We expect only items with Development category
      // Count how many items in mockData have category Development
      const developmentItems = mockItems.filter(item => item.category === 'Development');
      
      const rows = screen.getAllByRole('row');
      // Header row + matching items
      expect(rows.length).toBe(developmentItems.length + 1);
      
      // Check that all shown items have category Development
      developmentItems.forEach(item => {
        expect(screen.getByText(item.name)).toBeInTheDocument();
      });
      
      // Check that other categories are not displayed
      const marketingItem = mockItems.find(item => item.category === 'Marketing');
      expect(screen.queryByText(marketingItem?.name || '')).not.toBeInTheDocument();
    });
  });

  // Test 5: Test combined filtering (both name and category)
  it('should filter items by both name and category', async () => {
    const user = userEvent.setup();
    
    // Get the filters
    const nameFilter = screen.getByPlaceholderText('Search by name...');
    const categoryFilter = screen.getByRole('combobox');
    
    // Set filter values
    await user.clear(nameFilter);
    await user.type(nameFilter, 'System');
    await user.selectOptions(categoryFilter, 'Development');
    
    // Verify only matching items are displayed
    await waitFor(() => {
      const rows = screen.getAllByRole('row');
      // Header row + matching item (Content Management System)
      expect(rows.length).toBe(2);
      expect(screen.getByText('Content Management System')).toBeInTheDocument();
      expect(screen.queryByText('Project Alpha')).not.toBeInTheDocument();
    });
  });
}); 