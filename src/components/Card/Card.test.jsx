import { render, screen } from '@testing-library/react';
import { Card } from './Card';

describe('Card Component - Level 1 Tests', () => {
  test('renders without crashing', () => {
    render(<Card />);
    const card = screen.getByTestId('card');
    expect(card).toBeInTheDocument();
  });

  test('displays title when provided', () => {
    const title = 'Test Card Title';
    render(<Card title={title} />);
    const titleElement = screen.getByTestId('card-title');
    expect(titleElement).toBeInTheDocument();
    expect(titleElement).toHaveTextContent(title);
  });

  test('displays description when provided', () => {
    const description = 'This is a test description for the card component.';
    render(<Card description={description} />);
    const descriptionElement = screen.getByTestId('card-description');
    expect(descriptionElement).toBeInTheDocument();
    expect(descriptionElement).toHaveTextContent(description);
  });

  test('renders children content', () => {
    render(
      <Card>
        <button>Child Button</button>
      </Card>
    );
    const childButton = screen.getByText('Child Button');
    expect(childButton).toBeInTheDocument();
  });

 
  test('renders footer content', () => {
    render(<Card footer={<span>Footer Text</span>} />);
    const footer = screen.getByTestId('card-footer');
    expect(footer).toBeInTheDocument();
    expect(screen.getByText('Footer Text')).toBeInTheDocument();
  });


  test('renders image when imageUrl is provided', () => {
    const imageUrl = 'https://example.com/image.jpg';
    render(<Card imageUrl={imageUrl} title="Test Card" />);
    const image = screen.getByTestId('card-image');
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute('src', imageUrl);
    expect(image).toHaveAttribute('alt', 'Test Card');
  });

  test('applies correct variant classes', () => {
    const { rerender } = render(<Card variant="primary">Content</Card>);
    let card = screen.getByTestId('card');
    expect(card).toHaveClass('bg-blue-50', 'border-blue-200');

    rerender(<Card variant="secondary">Content</Card>);
    card = screen.getByTestId('card');
    expect(card).toHaveClass('bg-gray-50', 'border-gray-200');
  });
});