import { useEffect, useState } from 'react';
import { enrollmentService } from '../services/enrollmentService';
import { courseService } from '../services/courseService';
import { studentService } from '../services/studentService';
import { Enrollment, EnrollmentCreateDto, EnrollmentUpdateDto, Course, Student } from '../types';

const emptyCreateForm: EnrollmentCreateDto = { studentId: 0, courseId: 0, amountPaid: 0 };
const emptyUpdateForm: EnrollmentUpdateDto = { status: 'Pending', amountPaid: 0 };

export default function Enrollments() {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [createForm, setCreateForm] = useState<EnrollmentCreateDto>(emptyCreateForm);
  const [updateForm, setUpdateForm] = useState<EnrollmentUpdateDto>(emptyUpdateForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');

  const load = () => enrollmentService.getAll().then(setEnrollments);

  useEffect(() => {
    load();
    courseService.getAll().then(setCourses);
    studentService.getAll().then(setStudents);
  }, []);

  const handleCreate = async () => {
    try {
      await enrollmentService.create(createForm);
      setCreateForm(emptyCreateForm);
      setShowForm(false);
      setError('');
      load();
    } catch (e: any) {
      setError(e.response?.data || 'An error occurred.');
    }
  };

  const handleUpdate = async () => {
    if (editingId === null) return;
    try {
      await enrollmentService.update(editingId, updateForm);
      setEditingId(null);
      setUpdateForm(emptyUpdateForm);
      setError('');
      load();
    } catch (e: any) {
      setError(e.response?.data || 'An error occurred.');
    }
  };

  const handleEdit = (e: Enrollment) => {
    setEditingId(e.id);
    setUpdateForm({ status: e.status, amountPaid: e.amountPaid });
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this enrollment?')) return;
    try {
      await enrollmentService.delete(id);
      load();
    } catch (e: any) {
      setError(e.response?.data || 'Could not delete enrollment.');
    }
  };

  const statusColor = (status: string) => {
    if (status === 'Paid') return '#34d399';
    if (status === 'Cancelled') return '#f87171';
    return '#fbbf24';
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Enrollments</h1>
        <button style={styles.btnPrimary} onClick={() => { setShowForm(!showForm); setEditingId(null); }}>
          {showForm ? 'Cancel' : '+ New Enrollment'}
        </button>
      </div>

      {error && <p style={styles.error}>{error}</p>}

      {/* Create Form */}
      {showForm && (
        <div style={styles.formBox}>
          <h2 style={styles.formTitle}>New Enrollment</h2>
          <select style={styles.input} value={createForm.studentId} onChange={e => setCreateForm({ ...createForm, studentId: Number(e.target.value) })}>
            <option value={0}>Select a student...</option>
            {students.map(s => <option key={s.id} value={s.id}>{s.firstName} {s.lastName}</option>)}
          </select>
          <select style={styles.input} value={createForm.courseId} onChange={e => setCreateForm({ ...createForm, courseId: Number(e.target.value) })}>
            <option value={0}>Select a course...</option>
            {courses.map(c => <option key={c.id} value={c.id}>{c.name} ({c.availableSeats} seats left)</option>)}
          </select>
          <input style={styles.input} type="number" placeholder="Amount Paid" value={createForm.amountPaid} onChange={e => setCreateForm({ ...createForm, amountPaid: Number(e.target.value) })} />
          <button style={styles.btnPrimary} onClick={handleCreate}>Create Enrollment</button>
        </div>
      )}

      {/* Edit Form */}
      {editingId !== null && (
        <div style={styles.formBox}>
          <h2 style={styles.formTitle}>Update Enrollment #{editingId}</h2>
          <select style={styles.input} value={updateForm.status} onChange={e => setUpdateForm({ ...updateForm, status: e.target.value })}>
            <option value="Pending">Pending</option>
            <option value="Paid">Paid</option>
            <option value="Cancelled">Cancelled</option>
          </select>
          <input style={styles.input} type="number" placeholder="Amount Paid" value={updateForm.amountPaid} onChange={e => setUpdateForm({ ...updateForm, amountPaid: Number(e.target.value) })} />
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button style={styles.btnPrimary} onClick={handleUpdate}>Update</button>
            <button style={styles.btnDelete} onClick={() => setEditingId(null)}>Cancel</button>
          </div>
        </div>
      )}

      <table style={styles.table}>
        <thead>
          <tr>
            {['ID', 'Student', 'Course', 'Date', 'Status', 'Amount Paid', 'Actions'].map(h => (
              <th key={h} style={styles.th}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {enrollments.map(e => (
            <tr key={e.id} style={styles.tr}>
              <td style={styles.td}>{e.id}</td>
              <td style={styles.td}>{e.studentName}</td>
              <td style={styles.td}>{e.courseName}</td>
              <td style={styles.td}>{new Date(e.enrollmentDate).toLocaleDateString()}</td>
              <td style={styles.td}>
                <span style={{ color: statusColor(e.status), fontWeight: 'bold' }}>{e.status}</span>
              </td>
              <td style={styles.td}>${e.amountPaid.toFixed(2)}</td>
              <td style={styles.td}>
                <button style={styles.btnEdit} onClick={() => handleEdit(e)}>Edit</button>
                <button style={styles.btnDelete} onClick={() => handleDelete(e.id)}>Delete</button>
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
