import { useMemo } from 'react';
import DashboardLayout from '../../components/templates/DashboardLayout/DashboardLayout';
import StatCard from '../../components/atoms/StatCard/StatCard';
import { useWebSocket } from '../../hooks/useWebSocket';
import { useAppSelector } from '../../app/hooks/useAppSelector';

const Dashboard = () => {
  useWebSocket(import.meta.env.VITE_WS_URL);

  const { data, lastUpdated } = useAppSelector(
    (state) => state.dashboard
  );

  // 🔹 Memoized derived value
  const eventCount = useMemo(() => data.length, [data]);

  return (
    <DashboardLayout>
      <h1>Enterprise Dashboard</h1>

      <div style={{ display: 'flex', gap: '16px', margin: '20px 0' }}>
        <StatCard title="Events Received" value={eventCount} />
        <StatCard title="Last Updated" value={lastUpdated ?? '—'} />
      </div>

      <section>
        <h3>Real-time Activity</h3>

        {data.length === 0 ? (
          <p>No real-time data yet.</p>
        ) : (
          <ul>
            {data.map((item, index) => (
              <li key={index}>
                <strong>{item.type}</strong> —{' '}
                {JSON.stringify(item.payload)}
              </li>
            ))}
          </ul>
        )}
      </section>
    </DashboardLayout>
  );
};

export default Dashboard;