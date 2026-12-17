import { render, screen } from '@testing-library/react';
import App from './App';

test('identifies the workshop and the sketch', () => {
  render(<App />);
  expect(screen.getByRole('heading', {name: 'STEM for FEM'})).toBeInTheDocument();
  expect(screen.getByRole('heading', {name: /DoodleNet/})).toBeInTheDocument();
});
