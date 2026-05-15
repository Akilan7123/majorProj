import { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';
import toast from 'react-hot-toast';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';
import StatsBar from '../components/StatsBar';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ total:0, completed:0, pending:0, overdue:0 });
  const [modalOpen, setModalOpen] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [filters, setFilters] = useState({ status:'', search:'', sort:'newest' });
  const [loading, setLoading] = useState(false);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.status) params.status = filters.status;
      if (filters.search) params.search = filters.search;
      if (filters.sort) params.sort = filters.sort;
      const { data } = await api.get('/tasks', { params });
      setTasks(data);
    } catch {
      toast.error('Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const fetchStats = async () => {
    try {
      const { data } = await api.get('/tasks/stats');
      setStats(data);
    } catch {}
  };

  useEffect(() => { fetchTasks(); fetchStats(); }, [fetchTasks]);

  const handleSave = async (form) => {
    try {
      if (editTask?._id) {
        await api.put(`/tasks/${editTask._id}`, form);
        toast.success('Task updated!');
      } else {
        await api.post('/tasks', form);
        toast.success('Task created!');
      }
      setModalOpen(false);
      setEditTask(null);
      fetchTasks();
      fetchStats();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error saving task');
    }
  };

  const handleToggle = async (id) => {
    try {
      await api.patch(`/tasks/${id}/toggle`);
      fetchTasks();
      fetchStats();
    } catch { toast.error('Error'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await api.delete(`/tasks/${id}`);
      toast.success('Deleted!');
      fetchTasks();
      fetchStats();
    } catch { toast.error('Error'); }
  };

  const handleDeleteCompleted = async () => {
    if (!window.confirm('Delete ALL completed tasks?')) return;
    try {
      await api.delete('/tasks/completed');
      toast.success('Completed tasks cleared!');
      fetchTasks();
      fetchStats();
    } catch { toast.error('Error'); }
  };

  return (
    <div style={styles.container}>
      <StatsBar stats={stats} />

      {/* Controls */}
      <div style={styles.controls}>
        <input style={styles.search} placeholder="Search tasks..."
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })} />
        <select style={styles.select} value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}>
          <option value="">All</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
        <select style={styles.select} value={filters.sort}
          onChange={(e) => setFilters({ ...filters, sort: e.target.value })}>
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="priority">Priority</option>
          <option value="dueDate">Due Date</option>
        </select>
        <button onClick={() => { setEditTask(null); setModalOpen(true); }} style={styles.addBtn}>
          + New Task
        </button>
        <button onClick={handleDeleteCompleted} style={styles.clearBtn}>
          Clear Completed
        </button>
      </div>

      {/* Task Grid */}
      {loading ? (
        <p style={{ color:'#9ca3af', textAlign:'center' }}>Loading...</p>
      ) : tasks.length === 0 ? (
        <p style={{ color:'#9ca3af', textAlign:'center', marginTop:'40px' }}>
          No tasks found. Create one!
        </p>
      ) : (
        <div style={styles.grid}>
          {tasks.map((task) => (
            <TaskCard key={task._id} task={task}
              onToggle={handleToggle}
              onDelete={handleDelete}
              onEdit={(t) => { setEditTask(t); setModalOpen(true); }} />
          ))}
        </div>
      )}

      {modalOpen && (
        <TaskModal task={editTask}
          onClose={() => { setModalOpen(false); setEditTask(null); }}
          onSave={handleSave} />
      )}
    </div>
  );
};

const styles = {
  container: { maxWidth:'1100px', margin:'0 auto', padding:'24px' },
  controls: { display:'flex', gap:'10px', flexWrap:'wrap', marginBottom:'20px' },
  search: { flex:1, minWidth:'180px', padding:'10px', background:'#1e1e2e',
    border:'1px solid #2d2d3f', borderRadius:'6px', color:'#e5e7eb' },
  select: { padding:'10px', background:'#1e1e2e', border:'1px solid #2d2d3f',
    borderRadius:'6px', color:'#e5e7eb' },
  addBtn: { padding:'10px 18px', background:'#7c3aed', border:'none',
    borderRadius:'6px', color:'#fff', cursor:'pointer' },
  clearBtn: { padding:'10px 18px', background:'#374151', border:'none',
    borderRadius:'6px', color:'#fff', cursor:'pointer' },
  grid: { display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(280px,1fr))', gap:'16px' },
};

export default Dashboard;