import { Link } from 'react-router-dom'
import { IconAlertTriangle, IconMapPin } from './Icons'

export default function Footer() {
  return (
    <footer className="footer-dark" role="contentinfo">
      <div className="container">

        {/* Franja de emergencia */}
        <div
          style={{
            background: 'rgba(225,29,72,.12)',
            border: '1px solid rgba(225,29,72,.3)',
            borderRadius: 'var(--radius-md)',
            padding: '1rem 1.25rem',
            marginBottom: '2.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '.5rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem', color: '#fca5a5', fontWeight: 700, fontSize: 'var(--text-base)' }}>
            <IconAlertTriangle size={20} />
            ¿Estás en peligro ahora? <a href="tel:911" style={{ color: '#fca5a5', textDecoration: 'underline' }}>Llama al 911</a>
          </div>
          <div style={{ color: 'rgba(252,165,165,.8)', fontSize: 'var(--text-sm)', lineHeight: 1.5 }}>
            {/* PENDIENTE: Agregar líneas oficiales vigentes verificadas con la abogada */}
            Línea Mujer Veracruz: <strong>[PENDIENTE — agregar número oficial]</strong><br />
            Fiscalía para Delitos contra la Mujer: <strong>[PENDIENTE — agregar número oficial]</strong><br />
            Búsqueda de personas desaparecidas: <strong>[PENDIENTE — agregar número oficial]</strong>
          </div>
        </div>

        {/* Grid principal */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: '2rem',
            marginBottom: '2.5rem',
          }}
        >
          {/* Marca */}
          <div style={{ gridColumn: 'span 1' }}>
            <div style={{ fontWeight: 800, fontSize: 'var(--text-lg)', color: 'var(--text-on-dark)', marginBottom: '.5rem' }}>
              Movimiento con-Ciencia
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '.35rem', fontSize: 'var(--text-sm)', color: 'rgba(240,234,244,.55)', marginBottom: '.75rem' }}>
              <IconMapPin size={14} />
              Orizaba, Veracruz
            </div>
            <p style={{ fontSize: 'var(--text-sm)' }}>
              Proyecto de orientación jurídica comunitaria.<br />
              No somos una dependencia de gobierno.
            </p>
          </div>

          {/* Trámites */}
          <div>
            <div style={{ fontWeight: 600, color: 'var(--text-on-dark)', marginBottom: '.75rem', fontSize: 'var(--text-sm)', textTransform: 'uppercase', letterSpacing: '.05em' }}>
              Trámites
            </div>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '.4rem' }}>
              {[
                ['Familia y custodia', '/tramites?cat=familia'],
                ['Violencia y protección', '/tramites?cat=violencia'],
                ['Trabajo y despido', '/tramites?cat=trabajo'],
                ['Documentos', '/tramites?cat=documentos'],
                ['Ver todos', '/tramites'],
              ].map(([label, to]) => (
                <li key={to}><Link to={to}>{label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Sitio */}
          <div>
            <div style={{ fontWeight: 600, color: 'var(--text-on-dark)', marginBottom: '.75rem', fontSize: 'var(--text-sm)', textTransform: 'uppercase', letterSpacing: '.05em' }}>
              Sitio
            </div>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '.4rem' }}>
              {[
                ['Quiénes somos', '/#quienes-somos'],
                ['Cómo funciona', '/#como-ayudamos'],
                ['Aviso de privacidad', '/aviso-de-privacidad'],
              ].map(([label, to]) => (
                <li key={to}><Link to={to}>{label}</Link></li>
              ))}
            </ul>
          </div>
        </div>

        {/* Pie legal */}
        <div style={{ borderTop: '1px solid rgba(240,234,244,.1)', paddingTop: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '.75rem', justifyContent: 'space-between', alignItems: 'center' }}>
          <small>© {new Date().getFullYear()} Movimiento con-Ciencia. Todos los derechos reservados.</small>
          <small>
            {/* PENDIENTE: indicar si la orientación es gratuita o tiene costo */}
            <strong style={{ color: 'rgba(240,234,244,.7)' }}>[PENDIENTE: ¿La orientación es gratuita o tiene costo? Indicar aquí.]</strong>
          </small>
        </div>

      </div>
    </footer>
  )
}
