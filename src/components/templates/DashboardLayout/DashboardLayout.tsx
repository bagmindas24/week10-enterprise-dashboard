import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

const DashboardLayout = ({ children }: Props) => {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <aside
        style={{
          width: '220px',
          background: '#1e1e1e',
          color: '#fff',
          padding: '20px'
        }}
      >
        <h2>Enterprise</h2>
        <p>Dashboard</p>
      </aside>

      {/* Main Content */}
      <main
        style={{
          flex: 1,
          padding: '20px',
          background: '#121212',
          color: '#fff'
        }}
      >
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;