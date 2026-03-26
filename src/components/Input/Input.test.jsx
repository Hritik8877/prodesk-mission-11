import { render, screen } from '@testing-library/react';
import { Input } from './Input';

describe('Input Component - Level 1 Tests', () => {
  test('renders without crashing', () => {
    render(<Input />);
    const input = screen.getByTestId('input');
    expect(input).toBeInTheDocument();
  });

  test('displays label when provided', () => {
    const label = 'Username';
    render(<Input label={label} />);
    expect(screen.getByText(label)).toBeInTheDocument();
  });

  test('shows required asterisk when required prop is true', () => {
    render(<Input label="Email" required />);
    const asterisk = screen.getByText('*');
    expect(asterisk).toBeInTheDocument();
    expect(asterisk).toHaveClass('text-red-500');
  });

  test('displays placeholder text', () => {
    const placeholder = 'Enter your name';
    render(<Input placeholder={placeholder} />);
    const input = screen.getByPlaceholderText(placeholder);
    expect(input).toBeInTheDocument();
  });

  test('displays error message when error prop is provided', () => {
    const errorMessage = 'This field is required';
    render(<Input error={errorMessage} />);
    const error = screen.getByTestId('error-message');
    expect(error).toBeInTheDocument();
    expect(error).toHaveTextContent(errorMessage);
  });

  test('displays helper text when provided and no error', () => {
    const helperText = 'Enter a valid email address';
    render(<Input helperText={helperText} />);
    const helper = screen.getByTestId('helper-text');
    expect(helper).toBeInTheDocument();
    expect(helper).toHaveTextContent(helperText);
  });

  test('is disabled when disabled prop is true', () => {
    render(<Input disabled />);
    const input = screen.getByTestId('input');
    expect(input).toBeDisabled();
    expect(input).toHaveClass('disabled:bg-gray-100');
  });

  test('applies error styling when error is present', () => {
    render(<Input error="Error message" />);
    const input = screen.getByTestId('input');
    expect(input).toHaveClass('border-red-500');
  });
});