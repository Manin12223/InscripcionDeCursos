import { useEffect, useState } from 'react';
import { enrollmentService, courseService, studentService } from '../services';
import { Enrollment, EnrollmentCreateDto, EnrollmentUpdateDto, Course, Student } from '../types';

const emptyCreate: EnrollmentCreateDto = { studentId: 0, courseId: 0, amountPaid: 0 };
const emptyUpdate: EnrollmentUpdateDto = { status: 'Pending', amountPaid: 0 };

const STATUS_LABELS: Record<string, string> = {
  Pending: 'Pendiente',
  Paid: 'Pagado',
  Cancelled: 'Cancelado'
};

const STATUS_STYLES: Record<string, React.CSSProperties> = {
  Pending:   { backgroundColor: '#FEF9C3', color: '#854D0E' },
  Paid:      { backgroundColor: '#DCFCE7', color: '#166534' },
  Cancelled: { backgroundColor: '#FEE2E2', color: '#991B1B' },
};

export default function Inscripciones() {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [courses, setCourses]         = useState<Course[]>([]);
  const [students, setStudents]       = useState<Student[]>([]);
  const [createForm, setCreateForm]   = useState<EnrollmentCreateDto>(emptyCreate);
  const [updateForm, setUpdateForm]   = useState<EnrollmentUpdateDto>(emptyUpdate);
  const [editingId, setEditingId]     = useState<number | null>(null);
  const [showCreate, setShowCreate]   = useState(false);
  const [error, setError]             = useState('');
  const [loading, setLoading]         = useState(true);

  const load = () => enrollmentService.getAll().then(d => { setEnrollments(d); setLoading(false); });

  useEffect(() => {
    load();
    courseService.getAll().then(setCourses);
    studentService.getAll().then(setStudents);
  }, []);

  const openCreate = () => { setCreateForm(emptyCreate); setShowCreate(true); setEditingId(null); setError(''); };
  const cancelCreate = () => { setShowCreate(false); setError(''); };

  const handleCreate = async () => {
    try {
      await enrollmentService.create(createForm);
      cancelCreate(); load();
    } catch (e: any) { setError(e.response?.data || 'Error al crear la inscripción.'); }
  };

  const openEdit = (e: Enrollment) => {
    setEditingId(e.id);
    setUpdateForm({ status: e.status, amountPaid: e.amountPaid });
    setShowCreate(false);
    setError('');
  };

  const handleUpdate = async () => {
    if (editingId === null) return;
    try {
      await enrollmentService.update(editingId, updateForm);
      setEditingId(null); load();
    } catch (e: any) { setError(e.response?.data || 'Error al actualizar.'); }
  };

  const remove = async (id: number) => {
    if (!confirm('¿Eliminar esta inscripción?')) return;
    try { await enrollmentService.delete(id); load(); }
    catch (e: any) { setError(e.response?.data || 'No se pudo eliminar.'); }
  };

  return (
    <div style={s.page}>
      <div style={s.header}>
        <div>
          <h1 style={s.title}>Inscripciones</h1>
          <p style={s.subtitle}>{enrollments.length} inscripción{enrollments.length !== 1 ? 'es' : ''} registrada{enrollments.length !== 1 ? 's' : ''}</p>
        </div>
        <button style={s.btnPrimary} onClick={showCreate ? cancelCreate : openCreate}>
          {showCreate ? '✕ Cancelar' : '+ Nueva inscripción'}
        </button>
      </div>

      {error && <div style={s.error}>{error}</div>}

      {/* Formulario de creación */}
      {showCreate && (
        <div style={s.formCard}>
          <p style={s.formTitle}>Nueva inscripción</p>
          <div style={s.formGrid}>
            <div style={s.field}>
              <label style={s.fieldLabel}>Estudiante</label>
              <select style={s.input} value={createForm.studentId} onChange={e => setCreateForm({ ...createForm, studentId: Number(e.target.value) })}>
                <option value={0}>Seleccionar estudiante...</option>
                {students.map(st => (
                  <option key={st.id} value={st.id}>{st.firstName} {st.lastName}</option>
                ))}
              </select>
            </div>
            <div style={s.field}>
              <label style={s.fieldLabel}>Curso</label>
              <select style={s.input} value={createForm.courseId} onChange={e => setCreateForm({ ...createForm, courseId: Number(e.target.value) })}>
                <option value={0}>Seleccionar curso...</option>
                {courses.map(c => (
                  <option key={c.id} value={c.id}>{c.name} — {c.availableSeats} cupos</option>
                ))}
              </select>
            </div>
            <div style={s.field}>
              <label style={s.fieldLabel}>Monto pagado (RD$)</label>
              <input style={s.input} type="number" placeholder="0.00" value={createForm.amountPaid || ''} onChange={e => setCreateForm({ ...createForm, amountPaid: Number(e.target.value) })} />
            </div>
          </div>
          <div style={s.formActions}>
            <button style={s.btnSecondary} onClick={cancelCreate}>Cancelar</button>
            <button style={s.btnPrimary} onClick={handleCreate}>Crear inscripción</button>
          </div>
        </div>
      )}

      {/* Formulario de edición inline */}
      {editingId !== null && (
        <div style={{ ...s.formCard, borderLeft: '3px solid #4A90D9' }}>
          <p style={s.formTitle}>Actualizar inscripción #{editingId}</p>
          <div style={s.formGrid}>
            <div style={s.field}>
              <label style={s.fieldLabel}>Estado</label>
              <select style={s.input} value={updateForm.status} onChange={e => setUpdateForm({ ...updateForm, status: e.target.value })}>
                <option value="Pending">Pendiente</option>
                <option value="Paid">Pagado</option>
                <option value="Cancelled">Cancelado</option>
              </select>
            </div>
            <div style={s.field}>
              <label style={s.fieldLabel}>Monto pagado (RD$)</label>
              <input style={s.input} type="number" value={updateForm.amountPaid || ''} onChange={e => setUpdateForm({ ...updateForm, amountPaid: Number(e.target.value) })} />
            </div>
          </div>
          <div style={s.formActions}>
            <button style={s.btnSecondary} onClick={() => setEditingId(null)}>Cancelar</button>
            <button style={s.btnPrimary} onClick={handleUpdate}>Guardar cambios</button>
          </div>
        </div>
      )}

      {loading ? <p style={s.loadText}>Cargando...</p> : (
        <div style={s.tableWrap}>
          <table style={s.table}>
            <thead>
              <tr>
                {['ID', 'Estudiante', 'Curso', 'Fecha', 'Estado', 'Monto', 'Acciones'].map(h => (
                  <th key={h} style={s.th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {enrollments.map((e, i) => (
                <tr key={e.id} style={{ ...s.tr, backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}>
                  <td style={s.td}><span style={s.idBadge}>#{e.id}</span></td>
                  <td style={{ ...s.td, fontWeight: 500, color: '#0F172A' }}>{e.studentName}</td>
                  <td style={{ ...s.td, color: '#64748B' }}>{e.courseName}</td>
                  <td style={{ ...s.td, color: '#94A3B8', fontSize: '0.8rem' }}>
                    {new Date(e.enrollmentDate).toLocaleDateString('es-DO', { day: '2-digit', month: 'short', year: 'numeric' })}
                  </td>
                  <td style={s.td}>
                    <span style={{ ...s.badge, ...(STATUS_STYLES[e.status] ?? {}) }}>
                      {STATUS_LABELS[e.status] ?? e.status}
                    </span>
                  </td>
                  <td style={{ ...s.td, fontWeight: 500 }}>${e.amountPaid.toFixed(2)}</td>
                  <td style={s.td}>
                    <div style={s.actions}>
                      <button style={s.btnEdit} onClick={() => openEdit(e)}>Editar</button>
                      <button style={s.btnDelete} onClick={() => remove(e.id)}>Eliminar</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {enrollments.length === 0 && <p style={s.empty}>No hay inscripciones registradas.</p>}
        </div>
      )}
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  page: { maxWidth: 1200, margin: '0 auto', padding: '2.5rem 2rem' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' },
  title: { fontSize: '1.6rem', fontWeight: 600, color: '#0F172A', letterSpacing: '-0.02em' },
  subtitle: { fontSize: '0.875rem', color: '#94A3B8', marginTop: 4 },
  error: { backgroundColor: '#FEF2F2', border: '1px solid #FECACA', color: '#DC2626', padding: '0.75rem 1rem', borderRadius: 8, marginBottom: 16, fontSize: '0.875rem' },
  formCard: { backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 12, padding: '1.5rem', marginBottom: '1.5rem' },
  formTitle: { fontSize: '1rem', fontWeight: 600, color: '#0F172A', marginBottom: 16 },
  formGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 },
  field: { display: 'flex', flexDirection: 'column', gap: 6 },
  fieldLabel: { fontSize: '0.8rem', fontWeight: 500, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em' },
  input: { height: 40, padding: '0 12px', border: '1px solid #E2E8F0', borderRadius: 8, fontSize: '0.875rem', color: '#0F172A', outline: 'none', backgroundColor: '#F8FAFC' },
  formActions: { display: 'flex', justifyContent: 'flex-end', gap: 10 },
  tableWrap: { backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 12, overflow: 'hidden' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { padding: '0.75rem 1rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 500, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.06em', backgroundColor: '#F8FAFC', borderBottom: '1px solid #E2E8F0' },
  tr: { borderBottom: '1px solid #F1F5F9' },
  td: { padding: '0.875rem 1rem', fontSize: '0.875rem', color: '#374151' },
  idBadge: { fontSize: '0.75rem', color: '#94A3B8', fontFamily: 'monospace' },
  badge: { display: 'inline-block', padding: '3px 10px', borderRadius: 20, fontSize: '0.75rem', fontWeight: 500 },
  actions: { display: 'flex', gap: 6 },
  btnPrimary: { backgroundColor: '#1E2761', color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '0.55rem 1.2rem', fontSize: '0.875rem', fontWeight: 500, cursor: 'pointer' },
  btnSecondary: { backgroundColor: 'transparent', color: '#64748B', border: '1px solid #E2E8F0', borderRadius: 8, padding: '0.55rem 1.2rem', fontSize: '0.875rem', cursor: 'pointer' },
  btnEdit: { backgroundColor: '#EEF2FF', color: '#1E2761', border: 'none', borderRadius: 6, padding: '0.35rem 0.8rem', fontSize: '0.8rem', fontWeight: 500, cursor: 'pointer' },
  btnDelete: { backgroundColor: '#FEF2F2', color: '#DC2626', border: 'none', borderRadius: 6, padding: '0.35rem 0.8rem', fontSize: '0.8rem', fontWeight: 500, cursor: 'pointer' },
  loadText: { color: '#94A3B8', padding: '2rem', textAlign: 'center', fontSize: '0.875rem' },
  empty: { color: '#94A3B8', padding: '2rem', textAlign: 'center', fontSize: '0.875rem' },
};
