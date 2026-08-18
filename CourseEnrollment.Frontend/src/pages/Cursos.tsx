import { useEffect, useState } from 'react';
import { courseService } from '../services';
import { Course, CourseCreateDto } from '../types';

const empty: CourseCreateDto = { name: '', description: '', totalSeats: 0 };

export default function Cursos() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [form, setForm] = useState<CourseCreateDto>(empty);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = () => courseService.getAll().then(d => { setCourses(d); setLoading(false); });
  useEffect(() => { load(); }, []);

  const openNew = () => { setForm(empty); setEditingId(null); setShowForm(true); setError(''); };
  const openEdit = (c: Course) => { setForm({ name: c.name, description: c.description, totalSeats: c.totalSeats }); setEditingId(c.id); setShowForm(true); setError(''); };
  const cancel = () => { setShowForm(false); setEditingId(null); setError(''); };

  const save = async () => {
    try {
      if (editingId !== null) {
        const cur = courses.find(c => c.id === editingId)!;
        await courseService.update(editingId, { ...form, availableSeats: cur.availableSeats });
      } else {
        await courseService.create(form);
      }
      cancel(); load();
    } catch (e: any) { setError(e.response?.data || 'Error al guardar.'); }
  };

  const remove = async (id: number) => {
    if (!confirm('¿Eliminar este curso?')) return;
    try { await courseService.delete(id); load(); }
    catch (e: any) { setError(e.response?.data || 'No se pudo eliminar.'); }
  };

  return (
    <div style={s.page}>
      <div style={s.header}>
        <div>
          <h1 style={s.title}>Cursos</h1>
          <p style={s.subtitle}>{courses.length} curso{courses.length !== 1 ? 's' : ''} registrado{courses.length !== 1 ? 's' : ''}</p>
        </div>
        <button style={s.btnPrimary} onClick={showForm ? cancel : openNew}>
          {showForm ? '✕ Cancelar' : '+ Nuevo curso'}
        </button>
      </div>

      {error && <div style={s.error}>{error}</div>}

      {showForm && (
        <div style={s.formCard}>
          <p style={s.formTitle}>{editingId ? 'Editar curso' : 'Nuevo curso'}</p>
          <div style={s.formGrid}>
            <div style={s.field}>
              <label style={s.fieldLabel}>Nombre</label>
              <input style={s.input} placeholder="Ej. Excel Avanzado" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
            <div style={s.field}>
              <label style={s.fieldLabel}>Cupos totales</label>
              <input style={s.input} type="number" placeholder="20" value={form.totalSeats || ''} onChange={e => setForm({ ...form, totalSeats: Number(e.target.value) })} />
            </div>
            <div style={{ ...s.field, gridColumn: '1 / -1' }}>
              <label style={s.fieldLabel}>Descripción</label>
              <input style={s.input} placeholder="Descripción del curso" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
            </div>
          </div>
          <div style={s.formActions}>
            <button style={s.btnSecondary} onClick={cancel}>Cancelar</button>
            <button style={s.btnPrimary} onClick={save}>{editingId ? 'Guardar cambios' : 'Crear curso'}</button>
          </div>
        </div>
      )}

      {loading ? <p style={s.loadText}>Cargando...</p> : (
        <div style={s.tableWrap}>
          <table style={s.table}>
            <thead>
              <tr>
                {['ID', 'Nombre', 'Descripción', 'Cupos totales', 'Disponibles', 'Acciones'].map(h => (
                  <th key={h} style={s.th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {courses.map((c, i) => (
                <tr key={c.id} style={{ ...s.tr, backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}>
                  <td style={s.td}><span style={s.idBadge}>#{c.id}</span></td>
                  <td style={{ ...s.td, fontWeight: 500, color: '#0F172A' }}>{c.name}</td>
                  <td style={{ ...s.td, color: '#64748B' }}>{c.description}</td>
                  <td style={s.td}>{c.totalSeats}</td>
                  <td style={s.td}>
                    <span style={{ ...s.badge, backgroundColor: c.availableSeats > 0 ? '#DCFCE7' : '#FEE2E2', color: c.availableSeats > 0 ? '#166534' : '#991B1B' }}>
                      {c.availableSeats} disponibles
                    </span>
                  </td>
                  <td style={s.td}>
                    <div style={s.actions}>
                      <button style={s.btnEdit} onClick={() => openEdit(c)}>Editar</button>
                      <button style={s.btnDelete} onClick={() => remove(c.id)}>Eliminar</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {courses.length === 0 && <p style={s.empty}>No hay cursos registrados.</p>}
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
  tr: { borderBottom: '1px solid #F1F5F9', transition: 'background 0.1s' },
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
