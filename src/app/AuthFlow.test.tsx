import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';
import { store } from './store';

// Mock WebSocket hook (NO import.meta, NO env)
jest.mock('../hooks/useWebSocket', () => ({
  useWebSocket: () => ({
    sendMessage: jest.fn(),
    lastMessage: null,
    readyState: 1,
  }),
}));

describe('Auth flow', () => {
  it.skip('logs in and shows dashboard', async () => {
    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/login']}>
          <App />
        </MemoryRouter>
      </Provider>
    );

    // Wait for login form to appear
    const emailInput = await screen.findByPlaceholderText(/email/i);
    const passwordInput = await screen.findByPlaceholderText(/password/i);
    const loginButton = await screen.findByRole('button', { name: /login/i });

    await userEvent.type(emailInput, 'test@test.com');
    await userEvent.type(passwordInput, '123456');
    await userEvent.click(loginButton);

    // Dashboard rendered after login
    expect(
      await screen.findByText(/enterprise dashboard/i)
    ).toBeInTheDocument();
  });
});

