import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LoginForm } from './LoginForm';

describe('LoginForm Component - Tests', () => {

  const getFormElements = () => ({
    emailInput: screen.getByRole('textbox', { name: /email address/i }),
    passwordInput: screen.getByPlaceholderText(/enter your password/i),
    submitButton: screen.getByRole('button', { name: /login/i })
  });

  test('renders form fields correctly', () => {
    render(<LoginForm />);

    expect(screen.getByRole('textbox', { name: /email address/i })).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/enter your password/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument();
  });

  test('updates email input value when typing', async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    const { emailInput } = getFormElements();

    await user.type(emailInput, 'test@example.com');
    expect(emailInput).toHaveValue('test@example.com');
  });

  test('updates password input value when typing', async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    const { passwordInput } = getFormElements();

    await user.type(passwordInput, 'password123');
    expect(passwordInput).toHaveValue('password123');
  });

  test('shows validation errors for empty fields', async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    const { submitButton } = getFormElements();

    await user.click(submitButton);

    expect(await screen.findByText(/email is required/i)).toBeInTheDocument();
    expect(await screen.findByText(/password is required/i)).toBeInTheDocument();
  });

  test('short password error', async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    const { passwordInput, submitButton } = getFormElements();

    await user.type(passwordInput, '123');
    await user.click(submitButton);

    expect(await screen.findByText(/at least 6 characters/i)).toBeInTheDocument();
  });

  test('clears error when typing', async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    const { emailInput, submitButton } = getFormElements();

    await user.click(submitButton);
    expect(await screen.findByText(/email is required/i)).toBeInTheDocument();

    await user.type(emailInput, 'test');

    await waitFor(() => {
      expect(screen.queryByText(/email is required/i)).not.toBeInTheDocument();
    });
  });

  test('calls onSubmit when valid', async () => {
    const mockOnSubmit = jest.fn();
    const user = userEvent.setup();

    render(<LoginForm onSubmit={mockOnSubmit} />);

    const { emailInput, passwordInput, submitButton } = getFormElements();

    await user.type(emailInput, 'test@example.com');
    await user.type(passwordInput, 'password123');
    await user.click(submitButton);

    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalledWith({
        email: 'test@example.com',
        password: 'password123'
      });
    });
  });

  test('loading state works', async () => {
    const mockOnSubmit = jest.fn(() => new Promise(res => setTimeout(res, 1000)));
    const user = userEvent.setup();

    render(<LoginForm onSubmit={mockOnSubmit} />);

    const { emailInput, passwordInput, submitButton } = getFormElements();

    await user.type(emailInput, 'test@example.com');
    await user.type(passwordInput, 'password123');
    await user.click(submitButton);

    expect(submitButton).toHaveTextContent('Logging in...');
    expect(submitButton).toBeDisabled();

    await waitFor(() => {
      expect(submitButton).toHaveTextContent('Login');
    });
  });

  test('submit with enter key', async () => {
    const mockOnSubmit = jest.fn();
    const user = userEvent.setup();

    render(<LoginForm onSubmit={mockOnSubmit} />);

    const { emailInput, passwordInput } = getFormElements();

    await user.type(emailInput, 'test@example.com');
    await user.type(passwordInput, 'password123');

    await user.keyboard('{Enter}');

    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalled();
    });
  });

});