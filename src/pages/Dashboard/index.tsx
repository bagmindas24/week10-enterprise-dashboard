import { useWebSocket } from '../../hooks/useWebSocket';
export { default as Dashboard } from './Dashboard';
export { default as Login } from './Login';

const Dashboard = () => {
  useWebSocket(import.meta.env.VITE_WS_URL);

  return (
    <div>
      <h1>Enterprise Dashboard</h1>
    </div>
  );
};

export default Dashboard;