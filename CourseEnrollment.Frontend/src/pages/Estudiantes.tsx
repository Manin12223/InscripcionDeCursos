import { useEffect, useState } from 'react';
import { studentService } from '../services';
import { Student, StudentCreateDto } from '../types';

const empty: StudentCreateDto = { firstName: '', lastName: '', identificationNumber: '', email: '', phone: '' };

export default function Estudiantes() {
  const [students, setStudents] = useState<Student[]>([]);
  const [form, setForm] = useState<StudentCreateDto>(empty);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = () => studentService.getAll().then(d => { setStudents(d); setLoading(false); });
  useEffect(() => { load(); }, []);

  const openNew = () => { setForm(empty); setEditingId(null); setShowForm(true); setError(''); };
  const openEdit = (s: Student) => { setForm({ firstName: s.firstName, lastName: s.lastName, identificationNumber: s.identificationNumber, email: s.email, phone: s.phone }); setEditingId(s.id); setShowForm(true); setError(''); };
  const cancel = () => { setShowForm(false); setEditingId(null); setError(''); };

  const save = async () => {
    try {
      if (editingId !== null) await studentService.update(editingId, form);
      else await studentService.create(form);
      cancel(); load();
    } catch (e: any) { setError(e.response?.data || 'Error al guardar.'); }
  };

  const remove = async (id: number) => {
    if (!confirm('¿Eliminar este estudiante?')) return;
    try { await studentService.delete(id); load(); }
    catch (e: any) { setError(e.response?.data || 'No se pudo eliminar.'); }
  };

  const initials = (s: Student) => `${s.firstName[0] ?? ''}${s.lastName[0] ?? ''}`.toUpperCase();

  return (
    <div style={s.page}>
      <div style={s.header}>
        <div>
          <h1 style={s.title}>Estudiantes</h1>
          <p style={s.subtitle}>{students.length} estudiante{students.length !== 1 ? 's' : ''} registrado{students.length !== 1 ? 's' : ''}</p>
        </div>
        <button style={s.btnPrimary} onClick={showForm ? cancel : openNew}>
          {showForm ? '✕ Cancelar' : '+ Nuevo estudiante'}
        </button>
      </div>

      {error && <div style={s.error}>{error}</div>}

      {showForm && (
        <div style={s.formCard}>
          <p style={s.formTitle}>{editingId ? 'Editar estudiante' : 'Nuevo estudiante'}</p>
          <div style={s.formGrid}>
            <div style={s.field}>
              <label style={s.fieldLabel}>Nombre</label>
              <input style={s.input} placeholder="Juan" value={form.firstName} onChange={e => setForm({ ...form, firstName: e.target.value })} />
            </div>
            <div style={s.field}>
              <label style={s.fieldLabel}>Apellido</label>
              <input style={s.input} placeholder="Pérez" value={form.lastName} onChange={e => setForm({ ...form, lastName: e.target.value })} />
            </div>
            <div style={s.field}>
              <label style={s.fieldLabel}>Cédula / ID</label>
              <input style={s.input} placeholder="001-0000000-0" value={form.identificationNumber} onChange={e => setForm({ ...form, identificationNumber: e.target.value })} />
            </div>
            <div style={s.field}>
              <label style={s.fieldLabel}>Teléfono</label>
              <input style={s.input} placeholder="809-000-0000" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
            </div>
            <div style={{ ...s.field, gridColumn: '1 / -1' }}>
              <label style={s.fieldLabel}>Correo electrónico</label>
              <input style={s.input} placeholder="juan@correo.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
            </div>
          </div>
          <div style={s.formActions}>
            <button style={s.btnSecondary} onClick={cancel}>Cancelar</button>
            <button style={s.btnPrimary} onClick={save}>{editingId ? 'Guardar cambios' : 'Crear estudiante'}</button>
          </div>
        </div>
      )}

      {loading ? <p style={s.loadText}>Cargando...</p> : (
        <div style={s.tableWrap}>
          <table style={s.table}>
            <thead>
              <tr>
                {['', 'Nombre completo', 'Cédula / ID', 'Correo', 'Teléfono', 'Acciones'].map(h => (
                  <th key={h} style={s.th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {students.map((st, i) => (
                <tr key={st.id} style={{ ...s.tr, backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}>
                  <td style={s.td}>
                    <div style={s.avatar}>{initials(st)}</div>
                  </td>
                  <td style={{ ...s.td, fontWeight: 500, color: '#0F172A' }}>{st.firstName} {st.lastName}</td>
                  <td style={{ ...s.td, fontFamily: 'monospace', fontSize: '0.8rem', color: '#64748B' }}>{st.identificationNumber}</td>
                  <td style={{ ...s.td, color: '#64748B' }}>{st.email}</td>
                  <td style={s.td}>{st.phone}</td>
                  <td style={s.td}>
                    <div style={s.actions}>
                      <button style={s.btnEdit} onClick={() => openEdit(st)}>Editar</button>
                      <button style={s.btnDelete} onClick={() => remove(st.id)}>Eliminar</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {students.length === 0 && <p style={s.empty}>No hay estudiantes registrados.</p>}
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
  avatar: { width: 34, height: 34, borderRadius: '50%', backgroundColor: '#EEF2FF', color: '#1E2761', fontWeight: 600, fontSize: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  actions: { display: 'flex', gap: 6 },
  btnPrimary: { backgroundColor: '#1E2761', color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '0.55rem 1.2rem', fontSize: '0.875rem', fontWeight: 500, cursor: 'pointer' },
  btnSecondary: { backgroundColor: 'transparent', color: '#64748B', border: '1px solid #E2E8F0', borderRadius: 8, padding: '0.55rem 1.2rem', fontSize: '0.875rem', cursor: 'pointer' },
  btnEdit: { backgroundColor: '#EEF2FF', color: '#1E2761', border: 'none', borderRadius: 6, padding: '0.35rem 0.8rem', fontSize: '0.8rem', fontWeight: 500, cursor: 'pointer' },
  btnDelete: { backgroundColor: '#FEF2F2', color: '#DC2626', border: 'none', borderRadius: 6, padding: '0.35rem 0.8rem', fontSize: '0.8rem', fontWeight: 500, cursor: 'pointer' },
  loadText: { color: '#94A3B8', padding: '2rem', textAlign: 'center', fontSize: '0.875rem' },
  empty: { color: '#94A3B8', padding: '2rem', textAlign: 'center', fontSize: '0.875rem' },
};
