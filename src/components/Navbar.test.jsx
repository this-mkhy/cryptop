import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Navbar from './Navbar';

beforeAll(() => {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (media) => ({
      matches: false,
      media,
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    }),
  });
});

const renderNavbar = (props = {}) => render(
  <MemoryRouter>
    <Navbar theme="light" onToggleTheme={jest.fn()} {...props} />
  </MemoryRouter>
);

test('mobile navigation button opens and closes the menu', () => {
  renderNavbar();

  const openButton = screen.getByRole('button', { name: 'Open navigation menu' });
  expect(openButton.getAttribute('aria-expanded')).toBe('false');

  fireEvent.click(openButton);
  const closeButton = screen.getByRole('button', { name: 'Close navigation menu' });
  expect(closeButton.getAttribute('aria-expanded')).toBe('true');

  fireEvent.click(closeButton);
  expect(screen.getByRole('button', { name: 'Open navigation menu' })
    .getAttribute('aria-expanded')).toBe('false');
});

test('theme button calls the provided toggle handler', () => {
  const onToggleTheme = jest.fn();
  renderNavbar({ onToggleTheme });

  fireEvent.click(screen.getByRole('button', { name: 'Switch to dark theme' }));

  expect(onToggleTheme).toHaveBeenCalledTimes(1);
});
