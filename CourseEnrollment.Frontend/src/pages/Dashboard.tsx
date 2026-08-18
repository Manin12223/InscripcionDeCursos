import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { dashboardService } from '../services';
import { DashboardSummary, EnrollmentByCourse } from '../types';

const COLORS = ['#1E2761', '#4A90D9', '#CADCFC', '#94A3B8'];

const StatCard = ({ label, value, sub }: { label: string; value: string | number; sub?: string }) => (
  <div style={s.card}>
    <p style={s.cardLabel}>{label}</p>
    <p style={s.cardValue}>{value}</p>
    {sub && <p style={s.cardSub}>{sub}</p>}
  </div>
);

export default function Dashboard() {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [byCourse, setByCourse] = useState<EnrollmentByCourse[]>([]);
  const [byStatus, setByStatus] = useState<{ status: string; count: number }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      dashboardService.getSummary(),
      dashboardService.getEnrollmentsByCourse(),
      dashboardService.getEnrollmentsByStatus()
    ]).then(([sum, course, status]) => {
      setSummary(sum);
      setByCourse(course);
      setByStatus(status);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return (
    <div style={s.loadWrap}>
      <div style={s.loadDot} />
      <p style={s.loadText}>Cargando datos...</p>
    </div>
  );

  const statusLabels: Record<string, string> = {
    Pending: 'Pendiente',
    Paid: 'Pagado',
    Cancelled: 'Cancelado'
  };

  const statusData = byStatus.map(b => ({ ...b, status: statusLabels[b.status] ?? b.status }));

  return (
    <div style={s.page}>
      {/* Header */}
      <div style={s.header}>
        <div>
          <h1 style={s.title}>Panel de control</h1>
          <p style={s.subtitle}>Resumen general del sistema</p>
        </div>
      </div>

      {/* Stat cards */}
      <div style={s.grid4}>
        <StatCard label="Cursos activos" value={summary?.totalCourses ?? 0} />
        <StatCard label="Estudiantes registrados" value={summary?.totalStudents ?? 0} />
        <StatCard label="Inscripciones totales" value={summary?.totalEnrollments ?? 0} />
        <StatCard label="Ingresos cobrados" value={`$${(summary?.totalRevenue ?? 0).toFixed(2)}`} />
      </div>

      {/* Status cards */}
      <div style={s.grid3}>
        <div style={{ ...s.card, borderTop: '3px solid #F59E0B' }}>
          <p style={s.cardLabel}>Pendientes</p>
          <p style={{ ...s.cardValue, color: '#F59E0B' }}>{summary?.pendingEnrollments ?? 0}</p>
        </div>
        <div style={{ ...s.card, borderTop: '3px solid #22C55E' }}>
          <p style={s.cardLabel}>Pagadas</p>
          <p style={{ ...s.cardValue, color: '#22C55E' }}>{summary?.paidEnrollments ?? 0}</p>
        </div>
        <div style={{ ...s.card, borderTop: '3px solid #EF4444' }}>
          <p style={s.cardLabel}>Canceladas</p>
          <p style={{ ...s.cardValue, color: '#EF4444' }}>{summary?.cancelledEnrollments ?? 0}</p>
        </div>
      </div>

      {/* Charts */}
      <div style={s.charts}>
        <div style={s.chartBox}>
          <p style={s.chartTitle}>Inscripciones por curso</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={byCourse} barSize={28}>
              <XAxis dataKey="courseName" tick={{ fontSize: 12, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #E2E8F0', borderRadius: 8, fontSize: 13 }}
                cursor={{ fill: '#F1F5F9' }}
              />
              <Bar dataKey="totalEnrollments" fill="#1E2761" radius={[4, 4, 0, 0]} name="Inscripciones" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={s.chartBox}>
          <p style={s.chartTitle}>Estado de inscripciones</p>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={statusData}
                dataKey="count"
                nameKey="status"
                cx="50%"
                cy="50%"
                outerRadius={80}
                innerRadius={40}
                paddingAngle={3}
              >
                {statusData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #E2E8F0', borderRadius: 8, fontSize: 13 }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div style={s.legend}>
            {statusData.map((d, i) => (
              <div key={d.status} style={s.legendItem}>
                <span style={{ ...s.legendDot, backgroundColor: COLORS[i % COLORS.length] }} />
                <span style={s.legendLabel}>{d.status} — {d.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  page: { maxWidth: 1200, margin: '0 auto', padding: '2.5rem 2rem' },
  header: { marginBottom: '2rem' },
  title: { fontSize: '1.6rem', fontWeight: 600, color: '#0F172A', letterSpacing: '-0.02em' },
  subtitle: { fontSize: '0.875rem', color: '#94A3B8', marginTop: 4 },
  grid4: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 16 },
  grid3: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 32 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: '1.25rem 1.5rem',
    border: '1px solid #E2E8F0',
  },
  cardLabel: { fontSize: '0.8rem', color: '#94A3B8', marginBottom: 8, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.06em' },
  cardValue: { fontSize: '1.9rem', fontWeight: 600, color: '#0F172A', letterSpacing: '-0.02em' },
  cardSub: { fontSize: '0.75rem', color: '#CBD5E1', marginTop: 4 },
  charts: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 },
  chartBox: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: '1.5rem', border: '1px solid #E2E8F0' },
  chartTitle: { fontSize: '0.85rem', fontWeight: 500, color: '#64748B', marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.06em' },
  legend: { display: 'flex', flexDirection: 'column', gap: 6, marginTop: 12 },
  legendItem: { display: 'flex', alignItems: 'center', gap: 8 },
  legendDot: { width: 10, height: 10, borderRadius: '50%', flexShrink: 0 },
  legendLabel: { fontSize: '0.8rem', color: '#64748B' },
  loadWrap: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '60vh', gap: 16 },
  loadDot: { width: 12, height: 12, borderRadius: '50%', backgroundColor: '#1E2761', animation: 'pulse 1s infinite' },
  loadText: { fontSize: '0.875rem', color: '#94A3B8' },
};
