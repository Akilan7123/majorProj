import { useState, useEffect } from 'react';

const TaskModal = ({ task, onClose, onSave }) => {
  const [form, setForm] = useState({
    title: '', description: '', priority: 'Medium', dueDate: '',
  });

  useEffect(() => {
    if (task) {
      setForm({
        title: task.title || '',
        description: task.description || '',
        priority: task.priority || 'Medium',
        dueDate: task.dueDate ? task.dueDate.substring(0, 10) : '',
      });
    }
  }, [task]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <h2 style={styles.heading}>{task?._id ? 'Edit Task' : 'New Task'}</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          <input style={styles.input} placeholder="Title *" value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <textarea style={styles.textarea} placeholder="Description" value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <select style={styles.input} value={form.priority}
            onChange={(e) => setForm({ ...form, priority: e.target.value })}>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
          <input style={styles.input} type="date" value={form.dueDate}
            onChange={(e) => setForm({ ...form, dueDate: e.target.value })} />
          <div style={styles.buttons}>
            <button type="button" onClick={onClose} style={styles.cancel}>Cancel</button>
            <button type="submit" style={styles.save}>Save</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const styles = {
  overlay: { position:'fixed', inset:0, background:'rgba(0,0,0,0.7)',
    display:'flex', alignItems:'center', justifyContent:'center', zIndex:1000 },
  modal: { background:'#1e1e2e', padding:'28px', borderRadius:'12px',
    width:'400px', border:'1px solid #2d2d3f' },
  heading: { color:'#a78bfa', marginTop:0 },
  form: { display:'flex', flexDirection:'column', gap:'12px' },
  input: { padding:'10px', background:'#12121e', border:'1px solid #2d2d3f',
    borderRadius:'6px', color:'#e5e7eb', fontSize:'14px' },
  textarea: { padding:'10px', background:'#12121e', border:'1px solid #2d2d3f',
    borderRadius:'6px', color:'#e5e7eb', fontSize:'14px', resize:'vertical', minHeight:'80px' },
  buttons: { display:'flex', gap:'10px', justifyContent:'flex-end' },
  cancel: { padding:'8px 20px', background:'#374151', border:'none',
    borderRadius:'6px', color:'#fff', cursor:'pointer' },
  save: { padding:'8px 20px', background:'#7c3aed', border:'none',
    borderRadius:'6px', color:'#fff', cursor:'pointer' },
};

export default TaskModal;