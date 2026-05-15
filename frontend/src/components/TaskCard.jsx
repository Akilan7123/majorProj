import { FaTrash, FaEdit, FaCheck, FaClock } from 'react-icons/fa';

const priorityColor = { Low: '#10b981', Medium: '#f59e0b', High: '#ef4444' };

const TaskCard = ({ task, onToggle, onDelete, onEdit }) => {
  const isOverdue = task.dueDate && !task.completed && new Date(task.dueDate) < new Date();

  return (
    <div style={{ ...styles.card, opacity: task.completed ? 0.7 : 1 }}>
      <div style={styles.top}>
        <span style={{ ...styles.priority, background: priorityColor[task.priority] }}>
          {task.priority}
        </span>
        {isOverdue && <span style={styles.overdue}>Overdue</span>}
      </div>

      <h3 style={{ ...styles.title, textDecoration: task.completed ? 'line-through' : 'none' }}>
        {task.title}
      </h3>
      {task.description && <p style={styles.desc}>{task.description}</p>}
      {task.dueDate && (
        <p style={styles.date}>
          <FaClock size={12} /> {new Date(task.dueDate).toLocaleDateString()}
        </p>
      )}

      <div style={styles.actions}>
        <button onClick={() => onToggle(task._id)} style={styles.btnGreen} title="Toggle">
          <FaCheck />
        </button>
        <button onClick={() => onEdit(task)} style={styles.btnBlue} title="Edit">
          <FaEdit />
        </button>
        <button onClick={() => onDelete(task._id)} style={styles.btnRed} title="Delete">
          <FaTrash />
        </button>
      </div>
    </div>
  );
};

const styles = {
  card: { background:'#1e1e2e', borderRadius:'10px', padding:'16px',
    border:'1px solid #2d2d3f', display:'flex', flexDirection:'column', gap:'8px' },
  top: { display:'flex', gap:'8px', alignItems:'center' },
  priority: { padding:'2px 10px', borderRadius:'20px', fontSize:'11px',
    color:'#fff', fontWeight:'bold' },
  overdue: { padding:'2px 10px', borderRadius:'20px', fontSize:'11px',
    background:'#ef4444', color:'#fff' },
  title: { color:'#e5e7eb', margin:'4px 0', fontSize:'16px' },
  desc: { color:'#9ca3af', fontSize:'13px', margin:0 },
  date: { color:'#6b7280', fontSize:'12px', margin:0, display:'flex',
    alignItems:'center', gap:'4px' },
  actions: { display:'flex', gap:'8px', marginTop:'8px' },
  btnGreen: { padding:'6px 10px', background:'#10b981', border:'none',
    borderRadius:'6px', color:'#fff', cursor:'pointer' },
  btnBlue: { padding:'6px 10px', background:'#3b82f6', border:'none',
    borderRadius:'6px', color:'#fff', cursor:'pointer' },
  btnRed: { padding:'6px 10px', background:'#ef4444', border:'none',
    borderRadius:'6px', color:'#fff', cursor:'pointer' },
};

export default TaskCard;