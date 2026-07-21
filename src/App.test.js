import { render, screen } from '@testing-library/react';
import App from './App';

test('renders report title', () => {
  render(<App />);
  const titleElement = screen.getByText(/15 Temmuz Anı Defteri/i);
  expect(titleElement).toBeInTheDocument();
});
