import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>📋 TaskManager</h2>
      {user && (
        <div style={styles.right}>
          <span style={styles.name}>Hi, {user.name}</span>
          <button onClick={handleLogout} style={styles.btn}>Logout</button>
        </div>
      )}
    </nav>
  );
};

const styles = {
  nav: { display:'flex', justifyContent:'space-between', alignItems:'center',
    padding:'12px 24px', background:'#1e1e2e', color:'#fff' },
  logo: { margin:0, color:'#a78bfa' },
  right: { display:'flex', alignItems:'center', gap:'16px' },
  name: { fontSize:'14px', color:'#ccc' },
  btn: { padding:'8px 16px', background:'#7c3aed', color:'#fff',
    border:'none', borderRadius:'6px', cursor:'pointer' },
};

export default Navbar;