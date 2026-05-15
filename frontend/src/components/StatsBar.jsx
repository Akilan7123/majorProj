const StatsBar = ({ stats }) => {
  const cards = [
    { label: 'Total', value: stats.total, color: '#7c3aed' },
    { label: 'Completed', value: stats.completed, color: '#10b981' },
    { label: 'Pending', value: stats.pending, color: '#f59e0b' },
    { label: 'Overdue', value: stats.overdue, color: '#ef4444' },
  ];

  return (
    <div style={styles.grid}>
      {cards.map((c) => (
        <div key={c.label} style={{ ...styles.card, borderTop: `4px solid ${c.color}` }}>
          <p style={styles.value}>{c.value}</p>
          <p style={styles.label}>{c.label}</p>
        </div>
      ))}
    </div>
  );
};

const styles = {
  grid: { display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'12px', margin:'20px 0' },
  card: { background:'#1e1e2e', padding:'16px', borderRadius:'8px', textAlign:'center' },
  value: { fontSize:'28px', fontWeight:'bold', color:'#fff', margin:'0 0 4px' },
  label: { color:'#9ca3af', margin:0, fontSize:'13px' },
};

export default StatsBar;