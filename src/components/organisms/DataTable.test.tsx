import { describe, it, expect } from 'vitest';
import { render, screen, within, fireEvent } from '@testing-library/react';
import DataTable from './DataTable';
import { mockItems } from '../../graphql/mockData';

describe('DataTable Component', () => {
  it('should render table with correct data', () => {
    render(<DataTable data={mockItems} />);
    
    // Check table headers
    expect(screen.getByText('ID')).toBeInTheDocument();
    expect(screen.getByText('Name')).toBeInTheDocument();
    expect(screen.getByText('Category')).toBeInTheDocument();
    expect(screen.getByText('Status')).toBeInTheDocument();
    expect(screen.getByText('Created At')).toBeInTheDocument();
    
    // Check that the rows are rendered correctly
    const rows = screen.getAllByRole('row');
    expect(rows.length).toBe(mockItems.length + 1); // +1 for header row
    
    // Check content of the first row
    const firstRow = rows[1]; // Skip header row
    const cells = within(firstRow).getAllByRole('cell');
    
    expect(cells[0].textContent).toBe('1');
    expect(cells[1].textContent).toBe('Project Alpha');
    expect(cells[2].textContent).toBe('Development');
    expect(cells[3].textContent).toBe('Active');
    // Date formatting check (just ensure it's not empty)
    expect(cells[4].textContent).not.toBe('');
  });
  
  it('should sort data when clicking on column headers', () => {
    render(<DataTable data={mockItems} />);
    
    // Get the Name column header
    const nameHeader = screen.getByText('Name');
    
    // Click to sort ascending
    fireEvent.click(nameHeader);
    
    // Get the rows after sorting
    let rows = screen.getAllByRole('row');
    
    // First row after header should now be "API Gateway Implementation" (alphabetically first)
    let firstRow = rows[1];
    let cells = within(firstRow).getAllByRole('cell');
    expect(cells[1].textContent).toBe('API Gateway Implementation');
    
    // Click again to sort descending
    fireEvent.click(nameHeader);
    
    // Get the rows after sorting in descending order
    rows = screen.getAllByRole('row');
    
    // First row after header should now be "User Onboarding Flow" (alphabetically last)
    firstRow = rows[1];
    cells = within(firstRow).getAllByRole('cell');
    expect(cells[1].textContent).toBe('User Onboarding Flow');
  });
  
  it('should properly display empty table', () => {
    render(<DataTable data={[]} />);
    
    // Check that headers are still displayed
    expect(screen.getByText('ID')).toBeInTheDocument();
    expect(screen.getByText('Name')).toBeInTheDocument();
    expect(screen.getByText('Category')).toBeInTheDocument();
    expect(screen.getByText('Status')).toBeInTheDocument();
    expect(screen.getByText('Created At')).toBeInTheDocument();
    
    // Check that there are no data rows
    const rows = screen.getAllByRole('row');
    expect(rows.length).toBe(1); // Only the header row
  });
}); 