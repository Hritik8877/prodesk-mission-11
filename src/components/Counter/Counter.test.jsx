
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Counter } from './Counter';

describe('Counter Component - Level 2 Interaction Tests', () => {
  test('displays initial value correctly', () => {
    render(<Counter initialValue={5} />);
    const countDisplay = screen.getByTestId('count-display');
    expect(countDisplay).toHaveTextContent('5');
  });

  test('increments count when increment button is clicked', async () => {
    const user = userEvent.setup();
    render(<Counter />);
    
    const countDisplay = screen.getByTestId('count-display');
    const incrementButton = screen.getByRole('button', { name: /increment/i });
    
    expect(countDisplay).toHaveTextContent('0');
    
    await user.click(incrementButton);
    expect(countDisplay).toHaveTextContent('1');
    
    await user.click(incrementButton);
    expect(countDisplay).toHaveTextContent('2');
  });

  test('decrements count when decrement button is clicked', async () => {
    const user = userEvent.setup();
    render(<Counter initialValue={5} />);
    
    const countDisplay = screen.getByTestId('count-display');
    const decrementButton = screen.getByRole('button', { name: /decrement/i });
    
    expect(countDisplay).toHaveTextContent('5');
    
    await user.click(decrementButton);
    expect(countDisplay).toHaveTextContent('4');
  });

  test('resets count when reset button is clicked', async () => {
    const user = userEvent.setup();
    render(<Counter initialValue={10} />);
    
    const countDisplay = screen.getByTestId('count-display');
    const incrementButton = screen.getByRole('button', { name: /increment/i });
    const resetButton = screen.getByRole('button', { name: /reset/i });
    
    await user.click(incrementButton);
    expect(countDisplay).toHaveTextContent('11');
    
    await user.click(resetButton);
    expect(countDisplay).toHaveTextContent('10');
  });

  test('respects max limit', async () => {
    const user = userEvent.setup();
    render(<Counter initialValue={8} max={10} />);
    
    const countDisplay = screen.getByTestId('count-display');
    const incrementButton = screen.getByRole('button', { name: /increment/i });
    
    await user.click(incrementButton);
    expect(countDisplay).toHaveTextContent('9');
    
    await user.click(incrementButton);
    expect(countDisplay).toHaveTextContent('10');
    
    await user.click(incrementButton);
    expect(countDisplay).toHaveTextContent('10');
    expect(incrementButton).toBeDisabled();
  });

  test('respects min limit', async () => {
    const user = userEvent.setup();
    render(<Counter initialValue={2} min={0} />);
    
    const countDisplay = screen.getByTestId('count-display');
    const decrementButton = screen.getByRole('button', { name: /decrement/i });
    
    await user.click(decrementButton);
    expect(countDisplay).toHaveTextContent('1');
    
    await user.click(decrementButton);
    expect(countDisplay).toHaveTextContent('0');
    
    await user.click(decrementButton);
    expect(countDisplay).toHaveTextContent('0');
    expect(decrementButton).toBeDisabled();
  });
});