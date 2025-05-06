import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import FilterBar from './FilterBar';

describe('FilterBar Component', () => {
  const mockSetNameFilter = vi.fn();
  const mockSetCategoryFilter = vi.fn();
  const mockCategories = ['Development', 'Design', 'Marketing', 'Support'];
  
  const defaultProps = {
    nameFilter: '',
    setNameFilter: mockSetNameFilter,
    categoryFilter: '',
    setCategoryFilter: mockSetCategoryFilter,
    categories: mockCategories,
  };
  
  beforeEach(() => {
    vi.clearAllMocks();
  });
  
  it('should render with name and category filter inputs', () => {
    render(<FilterBar {...defaultProps} />);
    
    // Check that filter inputs are rendered
    expect(screen.getByPlaceholderText('Search by name...')).toBeInTheDocument();
    expect(screen.getByRole('combobox')).toBeInTheDocument();
    
    // Check labels
    expect(screen.getByText('Filter by Name')).toBeInTheDocument();
    expect(screen.getByText('Filter by Category')).toBeInTheDocument();
  });
  
  it('should call setNameFilter when name filter input changes', async () => {
    render(<FilterBar {...defaultProps} />);
    
    const nameFilterInput = screen.getByPlaceholderText('Search by name...');
    
    // Type directly using fireEvent instead of userEvent
    fireEvent.change(nameFilterInput, { target: { value: 'test' } });
    
    // Check if the setNameFilter was called correctly
    expect(mockSetNameFilter).toHaveBeenCalledTimes(1);
    expect(mockSetNameFilter).toHaveBeenLastCalledWith('test');
  });
  
  it('should call setCategoryFilter when category filter changes', async () => {
    render(<FilterBar {...defaultProps} />);
    
    const categoryFilterSelect = screen.getByRole('combobox');
    
    // Select a category
    fireEvent.change(categoryFilterSelect, { target: { value: 'Development' } });
    
    // Check if the setCategoryFilter was called correctly
    expect(mockSetCategoryFilter).toHaveBeenCalledTimes(1);
    expect(mockSetCategoryFilter).toHaveBeenCalledWith('Development');
  });
  
  it('should display all categories in the dropdown', () => {
    render(<FilterBar {...defaultProps} />);
    
    // Check that all categories are in the dropdown
    const categoryFilterSelect = screen.getByRole('combobox');
    
    // Check "All Categories" option is present
    expect(screen.getByText('All Categories')).toBeInTheDocument();
    
    // Check if each category is in the dropdown
    mockCategories.forEach(category => {
      expect(screen.getByText(category)).toBeInTheDocument();
    });
  });
  
  it('should initialize with provided filter values', () => {
    render(
      <FilterBar 
        nameFilter="Alpha" 
        setNameFilter={mockSetNameFilter}
        categoryFilter="Development"
        setCategoryFilter={mockSetCategoryFilter}
        categories={mockCategories}
      />
    );
    
    // Check that inputs have the correct initial values
    const nameFilterInput = screen.getByPlaceholderText('Search by name...');
    expect(nameFilterInput).toHaveValue('Alpha');
    
    const categoryFilterSelect = screen.getByRole('combobox');
    expect(categoryFilterSelect).toHaveValue('Development');
  });
}); 