import { memo } from 'react';

interface Props {
  title: string;
  value: string | number;
}

const StatCard = ({ title, value }: Props) => {
  return (
    <div
      style={{
        background: '#1f1f1f',
        padding: '16px',
        borderRadius: '8px',
        minWidth: '150px'
      }}
    >
      <p style={{ color: '#aaa' }}>{title}</p>
      <h2>{value}</h2>
    </div>
  );
};

export default memo(StatCard);