
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from './Button';

describe('Button Component - Level 1 Tests', () => {


  test('calls onClick when clicked', async () => {
    const handleClick = jest.fn();
    const user = userEvent.setup();
    
    render(<Button onClick={handleClick}>Click me</Button>);
    const button = screen.getByTestId('button');
    
    await user.click(button);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});