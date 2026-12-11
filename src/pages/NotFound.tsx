import { Link } from 'react-router-dom'
import { IconArrowLeft } from '../components/Icons'

export default function NotFound() {
  return (
    <main className="navbar-offset">
      <div className="not-found">
        <div style={{ fontSize: '4rem', lineHeight: 1 }}>🔍</div>
        <h1>Página no encontrada</h1>
        <p>No encontramos esa dirección. Puede que el enlace esté mal escrito.</p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link to="/" className="btn btn-primary">
            <IconArrowLeft size={18} />
            Ir al inicio
          </Link>
          <Link to="/tramites" className="btn btn-secondary">
            Ver trámites
          </Link>
        </div>
      </div>
    </main>
  )
}
