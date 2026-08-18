import { Link, useLocation } from 'react-router-dom';
import CronosLogo from './CronosLogo';

const links = [
  { to: '/',            label: 'Panel' },
  { to: '/cursos',      label: 'Cursos' },
  { to: '/estudiantes', label: 'Estudiantes' },
  { to: '/inscripciones', label: 'Inscripciones' },
];

export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <nav style={s.nav}>
      <div style={s.inner}>
        <Link to="/" style={{ textDecoration: 'none' }}>
          <CronosLogo size={38} variant="full" color="dark" />
        </Link>

        <div style={s.links}>
          {links.map(l => {
            const active = pathname === l.to;
            return (
              <Link key={l.to} to={l.to} style={{ textDecoration: 'none' }}>
                <span style={{ ...s.link, ...(active ? s.active : {}) }}>
                  {l.label}
                  {active && <span style={s.dot} />}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

const s: Record<string, React.CSSProperties> = {
  nav: {
    position: 'sticky',
    top: 0,
    zIndex: 100,
    backgroundColor: '#FFFFFF',
    borderBottom: '1px solid #E2E8F0',
  },
  inner: {
    maxWidth: 1200,
    margin: '0 auto',
    padding: '0 2rem',
    height: 68,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  links: {
    display: 'flex',
    gap: '0.25rem',
  },
  link: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '0.45rem 1rem',
    borderRadius: 8,
    fontSize: '0.875rem',
    fontWeight: 400,
    color: '#64748B',
    cursor: 'pointer',
    transition: 'color 0.15s, background 0.15s',
  },
  active: {
    color: '#1E2761',
    fontWeight: 500,
    backgroundColor: '#EEF2FF',
  },
  dot: {
    position: 'absolute',
    bottom: 4,
    width: 4,
    height: 4,
    borderRadius: '50%',
    backgroundColor: '#4A90D9',
  }
};
