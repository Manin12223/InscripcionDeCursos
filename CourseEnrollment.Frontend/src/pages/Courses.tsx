import { useEffect, useState } from 'react';
import { courseService } from '../services/courseService';
import { Course, CourseCreateDto } from '../types';

const emptyForm: CourseCreateDto = { name: '', description: '', totalSeats: 0 };

export default function Courses() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [form, setForm] = useState<CourseCreateDto>(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');

  const load = () => courseService.getAll().then(setCourses);

  useEffect(() => { load(); }, []);

  const handleSubmit = async () => {
    try {
      if (editingId !== null) {
        const course = courses.find(c => c.id === editingId)!;
        await courseService.update(editingId, { ...form, availableSeats: course.availableSeats });
      } else {
        await courseService.create(form);
      }
      setForm(emptyForm);
      setEditingId(null);
      setShowForm(false);
      setError('');
      load();
    } catch (e: any) {
      setError(e.response?.data || 'An error occurred.');
    }
  };

  const handleEdit = (course: Course) => {
    setForm({ name: course.name, description: course.description, totalSeats: course.totalSeats });
    setEditingId(course.id);
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this course?')) return;
    try {
      await courseService.delete(id);
      load();
    } catch (e: any) {
      setError(e.response?.data || 'Could not delete course.');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Courses</h1>
        <button style={styles.btnPrimary} onClick={() => { setShowForm(!showForm); setEditingId(null); setForm(emptyForm); }}>
          {showForm ? 'Cancel' : '+ New Course'}
        </button>
      </div>

      {error && <p style={styles.error}>{error}</p>}

      {showForm && (
        <div style={styles.formBox}>
          <h2 style={styles.formTitle}>{editingId ? 'Edit Course' : 'New Course'}</h2>
          <input style={styles.input} placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          <input style={styles.input} placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
          <input style={styles.input} type="number" placeholder="Total Seats" value={form.totalSeats} onChange={e => setForm({ ...form, totalSeats: Number(e.target.value) })} />
          <button style={styles.btnPrimary} onClick={handleSubmit}>{editingId ? 'Update' : 'Create'}</button>
        </div>
      )}

      <table style={styles.table}>
        <thead>
          <tr>
            {['ID', 'Name', 'Description', 'Total Seats', 'Available Seats', 'Actions'].map(h => (
              <th key={h} style={styles.th}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {courses.map(c => (
            <tr key={c.id} style={styles.tr}>
              <td style={styles.td}>{c.id}</td>
              <td style={styles.td}>{c.name}</td>
              <td style={styles.td}>{c.description}</td>
              <td style={styles.td}>{c.totalSeats}</td>
              <td style={styles.td}>
                <span style={{ color: c.availableSeats > 0 ? '#34d399' : '#f87171' }}>{c.availableSeats}</span>
              </td>
              <td style={styles.td}>
                <button style={styles.btnEdit} onClick={() => handleEdit(c)}>Edit</button>
                <button style={styles.btnDelete} onClick={() => handleDelete(c.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: { padding: '2rem', color: '#e2e8f0' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' },
  title: { fontSize: '1.8rem', color: '#f1f5f9', margin: 0 },
  error: { color: '#f87171', backgroundColor: '#2d1b1b', padding: '0.8rem', borderRadius: '6px', marginBottom: '1rem' },
  formBox: { backgroundColor: '#1e293b', borderRadius: '10px', padding: '1.5rem', marginBottom: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.8rem', maxWidth: '500px' },
  formTitle: { color: '#f1f5f9', margin: '0 0 0.5rem 0', fontSize: '1.1rem' },
  input: { backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '6px', padding: '0.6rem 0.8rem', color: '#e2e8f0', fontSize: '0.95rem' },
  table: { width: '100%', borderCollapse: 'collapse', backgroundColor: '#1e293b', borderRadius: '10px', overflow: 'hidden' },
  th: { backgroundColor: '#0f172a', color: '#94a3b8', padding: '0.8rem 1rem', textAlign: 'left', fontSize: '0.85rem', textTransform: 'uppercase' },
  tr: { borderBottom: '1px solid #334155' },
  td: { padding: '0.8rem 1rem', fontSize: '0.95rem' },
  btnPrimary: { backgroundColor: '#3b82f6', color: '#fff', border: 'none', borderRadius: '6px', padding: '0.6rem 1.2rem', cursor: 'pointer', fontWeight: 'bold' },
  btnEdit: { backgroundColor: '#f59e0b', color: '#fff', border: 'none', borderRadius: '6px', padding: '0.4rem 0.8rem', cursor: 'pointer', marginRight: '0.4rem' },
  btnDelete: { backgroundColor: '#ef4444', color: '#fff', border: 'none', borderRadius: '6px', padding: '0.4rem 0.8rem', cursor: 'pointer' }
};
