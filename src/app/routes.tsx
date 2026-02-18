import { lazy, Suspense } from 'react';

const Dashboard = lazy(() =>
  import('../pages/Dashboard').then((m) => ({ default: m.Dashboard }))
);

const Login = lazy(() =>
  import('../pages/Dashboard').then((m) => ({ default: m.Login }))
);

const Loader = () => <p style={{ color: '#fff' }}>Loading...</p>;

export const DashboardRoute = () => (
  <Suspense fallback={<Loader />}>
    <Dashboard />
  </Suspense>
);

export const LoginRoute = () => (
  <Suspense fallback={<Loader />}>
    <Login />
  </Suspense>
);