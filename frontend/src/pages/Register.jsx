import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      toast.success('Registered successfully!');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>Create Account</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          <input style={styles.input} placeholder="Full Name" value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <input style={styles.input} type="email" placeholder="Email" value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <input style={styles.input} type="password" placeholder="Password (min 6)" value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })} required />
          <button style={styles.btn} type="submit" disabled={loading}>
            {loading ? 'Creating...' : 'Register'}
          </button>
        </form>
        <p style={styles.link}>Already have an account? <Link to="/login">Login</Link></p>
      </div>
    </div>
  );
};

const styles = {
  container: { minHeight:'100vh', display:'flex', alignItems:'center',
    justifyContent:'center', background:'#12121e' },
  card: { background:'#1e1e2e', padding:'36px', borderRadius:'12px',
    width:'360px', border:'1px solid #2d2d3f' },
  heading: { color:'#a78bfa', textAlign:'center', marginTop:0 },
  form: { display:'flex', flexDirection:'column', gap:'14px' },
  input: { padding:'12px', background:'#12121e', border:'1px solid #2d2d3f',
    borderRadius:'6px', color:'#e5e7eb', fontSize:'14px' },
  btn: { padding:'12px', background:'#7c3aed', border:'none', borderRadius:'6px',
    color:'#fff', fontSize:'15px', cursor:'pointer' },
  link: { color:'#9ca3af', textAlign:'center', marginTop:'16px', fontSize:'13px' },
};

export default Register;