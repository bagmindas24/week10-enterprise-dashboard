import { createBrowserRouter } from 'react-router-dom';
import AuthGuard from './providers/AuthGuard';
import { DashboardRoute, LoginRoute } from './routes';

export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <AuthGuard>
        <DashboardRoute />
      </AuthGuard>
    )
  },
  {
    path: '/auth/login',
    element: <LoginRoute />
  }
]);