import { useEffect, useState } from 'react';
import { studentService } from '../services/studentService';
import { Student, StudentCreateDto } from '../types';

const emptyForm: StudentCreateDto = { firstName: '', lastName: '', identificationNumber: '', email: '', phone: '' };

export default function Students() {
  const [students, setStudents] = useState<Student[]>([]);
  const [form, setForm] = useState<StudentCreateDto>(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');

  const load = () => studentService.getAll().then(setStudents);

  useEffect(() => { load(); }, []);

  const handleSubmit = async () => {
    try {
      if (editingId !== null) {
        await studentService.update(editingId, form);
      } else {
        await studentService.create(form);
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

  const handleEdit = (s: Student) => {
    setForm({ firstName: s.firstName, lastName: s.lastName, identificationNumber: s.identificationNumber, email: s.email, phone: s.phone });
    setEditingId(s.id);
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this student?')) return;
    try {
      await studentService.delete(id);
      load();
    } catch (e: any) {
      setError(e.response?.data || 'Could not delete student.');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Students</h1>
        <button style={styles.btnPrimary} onClick={() => { setShowForm(!showForm); setEditingId(null); setForm(emptyForm); }}>
          {showForm ? 'Cancel' : '+ New Student'}
        </button>
      </div>

      {error && <p style={styles.error}>{error}</p>}

      {showForm && (
        <div style={styles.formBox}>
          <h2 style={styles.formTitle}>{editingId ? 'Edit Student' : 'New Student'}</h2>
          <input style={styles.input} placeholder="First Name" value={form.firstName} onChange={e => setForm({ ...form, firstName: e.target.value })} />
          <input style={styles.input} placeholder="Last Name" value={form.lastName} onChange={e => setForm({ ...form, lastName: e.target.value })} />
          <input style={styles.input} placeholder="Identification Number" value={form.identificationNumber} onChange={e => setForm({ ...form, identificationNumber: e.target.value })} />
          <input style={styles.input} placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          <input style={styles.input} placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
          <button style={styles.btnPrimary} onClick={handleSubmit}>{editingId ? 'Update' : 'Create'}</button>
        </div>
      )}

      <table style={styles.table}>
        <thead>
          <tr>
            {['ID', 'First Name', 'Last Name', 'ID Number', 'Email', 'Phone', 'Actions'].map(h => (
              <th key={h} style={styles.th}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s.id} style={styles.tr}>
              <td style={styles.td}>{s.id}</td>
              <td style={styles.td}>{s.firstName}</td>
              <td style={styles.td}>{s.lastName}</td>
              <td style={styles.td}>{s.identificationNumber}</td>
              <td style={styles.td}>{s.email}</td>
              <td style={styles.td}>{s.phone}</td>
              <td style={styles.td}>
                <button style={styles.btnEdit} onClick={() => handleEdit(s)}>Edit</button>
                <button style={styles.btnDelete} onClick={() => handleDelete(s.id)}>Delete</button>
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
