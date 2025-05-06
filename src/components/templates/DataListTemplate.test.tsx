import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import DataListTemplate from './DataListTemplate';
import { mockItems } from '../../graphql/mockData';

describe('DataListTemplate Component', () => {
  const defaultProps = {
    items: mockItems,
    loading: false,
    error: undefined,
  };
  
  it('should render the table with all items initially', () => {
    render(<DataListTemplate {...defaultProps} />);
    
    // Check that the title is rendered
    expect(screen.getByText('Data List')).toBeInTheDocument();
    
    // Check that filter components are rendered
    expect(screen.getByPlaceholderText('Search by name...')).toBeInTheDocument();
    expect(screen.getByRole('combobox')).toBeInTheDocument();
    
    // Check that the table is rendered with all items
    const rows = screen.getAllByRole('row');
    expect(rows.length).toBe(mockItems.length + 1); // +1 for header row
    
    // Check that the item count is correct
    expect(screen.getByText(`Showing ${mockItems.length} of ${mockItems.length} items`)).toBeInTheDocument();
  });
  
  it('should filter items by name', async () => {
    render(<DataListTemplate {...defaultProps} />);
    
    const user = userEvent.setup();
    const nameFilterInput = screen.getByPlaceholderText('Search by name...');
    
    // Type in the name filter
    await user.type(nameFilterInput, 'Alpha');
    
    // Check that only matching items are shown
    const rows = screen.getAllByRole('row');
    expect(rows.length).toBe(2); // Header row + 1 matching item
    
    // Check that the correct item is shown
    expect(screen.getByText('Project Alpha')).toBeInTheDocument();
    
    // Check that non-matching items are not shown
    expect(screen.queryByText('Marketing Campaign')).not.toBeInTheDocument();
    
    // Check that the item count is updated
    expect(screen.getByText('Showing 1 of 10 items')).toBeInTheDocument();
  });
  
  it('should filter items by category', async () => {
    render(<DataListTemplate {...defaultProps} />);
    
    const categoryFilterSelect = screen.getByRole('combobox');
    
    // Select a category
    fireEvent.change(categoryFilterSelect, { target: { value: 'Design' } });
    
    // Count design category items in mock data
    const designItems = mockItems.filter(item => item.category === 'Design');
    
    // Check that only matching items are shown
    const rows = screen.getAllByRole('row');
    expect(rows.length).toBe(designItems.length + 1); // Header row + matching items
    
    // Check that a design category item is shown
    expect(screen.getByText('Mobile App Redesign')).toBeInTheDocument();
    
    // Check that non-design items are not shown
    expect(screen.queryByText('Marketing Campaign')).not.toBeInTheDocument();
    
    // Check that the item count is updated
    expect(screen.getByText(`Showing ${designItems.length} of 10 items`)).toBeInTheDocument();
  });
  
  it('should combine name and category filters', async () => {
    render(<DataListTemplate {...defaultProps} />);
    
    const user = userEvent.setup();
    const nameFilterInput = screen.getByPlaceholderText('Search by name...');
    const categoryFilterSelect = screen.getByRole('combobox');
    
    // Set both filters
    await user.type(nameFilterInput, 'System');
    fireEvent.change(categoryFilterSelect, { target: { value: 'Development' } });
    
    // Check that only matching items are shown
    const rows = screen.getAllByRole('row');
    expect(rows.length).toBe(2); // Header row + 1 matching item
    
    // Check that the correct item is shown
    expect(screen.getByText('Content Management System')).toBeInTheDocument();
    
    // Check that non-matching items are not shown
    expect(screen.queryByText('Project Alpha')).not.toBeInTheDocument();
    expect(screen.queryByText('Mobile App Redesign')).not.toBeInTheDocument();
    
    // Check that the item count is updated
    expect(screen.getByText('Showing 1 of 10 items')).toBeInTheDocument();
  });
  
  it('should show loading state when loading prop is true', () => {
    render(<DataListTemplate {...defaultProps} loading={true} />);
    
    // Check that loading message is shown
    expect(screen.getByText('Loading data...')).toBeInTheDocument();
    
    // Check that table is not rendered
    expect(screen.queryByRole('table')).not.toBeInTheDocument();
  });
  
  it('should show error message when error prop is provided', () => {
    const errorMessage = 'Error fetching data';
    render(<DataListTemplate {...defaultProps} error={{ message: errorMessage }} />);
    
    // Check that error message is shown
    expect(screen.getByText(`Error loading data: ${errorMessage}`)).toBeInTheDocument();
    
    // Check that table is not rendered
    expect(screen.queryByRole('table')).not.toBeInTheDocument();
  });
  
  it('should show "no matching items" message when filters match no items', async () => {
    render(<DataListTemplate {...defaultProps} />);
    
    const user = userEvent.setup();
    const nameFilterInput = screen.getByPlaceholderText('Search by name...');
    
    // Type in a filter that won't match any items
    await user.type(nameFilterInput, 'NonExistentItem');
    
    // Check that "no matching items" message is shown
    expect(screen.getByText('No matching items found.')).toBeInTheDocument();
    
    // Check that table is not rendered
    expect(screen.queryByRole('table')).not.toBeInTheDocument();
    
    // Check that the item count is updated
    expect(screen.getByText('Showing 0 of 10 items')).toBeInTheDocument();
  });
}); 