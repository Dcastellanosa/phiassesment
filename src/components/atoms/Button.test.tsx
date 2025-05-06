import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Button from './Button';

describe('Button Component', () => {
  it('renders correctly with children', () => {
    render(<Button>Test Button</Button>);
    expect(screen.getByText('Test Button')).toBeInTheDocument();
  });

  it('applies the default styles', () => {
    render(<Button>Test Button</Button>);
    const button = screen.getByText('Test Button');
    expect(button.className).toContain('bg-blue-500');
    expect(button.className).toContain('text-white');
  });

  it('applies custom class names when provided', () => {
    render(<Button className="custom-class">Test Button</Button>);
    const button = screen.getByText('Test Button');
    expect(button.className).toContain('custom-class');
    expect(button.className).toContain('bg-blue-500'); // Still has default classes
  });

  it('calls onClick handler when clicked', () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Test Button</Button>);
    const button = screen.getByText('Test Button');
    fireEvent.click(button);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('renders with the correct button type', () => {
    render(<Button type="submit">Submit</Button>);
    const button = screen.getByText('Submit');
    expect(button).toHaveAttribute('type', 'submit');
  });
}); 