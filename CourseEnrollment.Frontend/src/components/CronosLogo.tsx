interface LogoProps {
  size?: number;
  variant?: 'full' | 'icon';
  color?: 'dark' | 'light';
}

export default function CronosLogo({ size = 36, variant = 'full', color = 'dark' }: LogoProps) {
  const navy = color === 'dark' ? '#1E2761' : '#FFFFFF';
  const blue = '#4A90D9';
  const ice  = color === 'dark' ? '#CADCFC' : 'rgba(255,255,255,0.5)';
  const textColor = color === 'dark' ? '#1E2761' : '#FFFFFF';

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      {/* Ícono SVG */}
      <svg width={size} height={size} viewBox="0 0 60 60" fill="none">
        <path d="M50 18 A28 28 0 1 0 50 42" stroke={navy} strokeWidth="11" strokeLinecap="round"/>
        <path d="M40 21 A18 18 0 1 0 40 39" stroke={blue} strokeWidth="7.5" strokeLinecap="round"/>
        <path d="M31 24 A10 10 0 1 0 31 36" stroke={ice} strokeWidth="5" strokeLinecap="round"/>
        <circle cx="22" cy="30" r="4" fill={navy}/>
      </svg>

      {/* Nombre de marca */}
      {variant === 'full' && (
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
          <span style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontWeight: 700,
            fontSize: size * 0.55,
            color: textColor,
            letterSpacing: '0.12em'
          }}>
            CRONOS
          </span>
          <span style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 400,
            fontSize: size * 0.22,
            color: color === 'dark' ? '#64748B' : 'rgba(255,255,255,0.65)',
            letterSpacing: '0.2em',
            marginTop: 2
          }}>
            GESTIÓN EDUCATIVA
          </span>
        </div>
      )}
    </div>
  );
}
