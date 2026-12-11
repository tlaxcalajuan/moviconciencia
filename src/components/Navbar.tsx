import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { IconMessageCircle, IconEscape } from './Icons'

interface NavbarProps {
  onOpenContact: () => void
}

function QuickExit() {
  function exit() {
    // Reemplaza el historial y va a un sitio neutro
    window.location.replace('https://www.google.com')
  }
  return (
    <button className="quick-exit" onClick={exit} aria-label="Salida rápida: ir a Google">
      <IconEscape size={16} />
      Salida rápida
    </button>
  )
}

export default function Navbar({ onOpenContact }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  function closeMenu() { setMenuOpen(false) }

  const links = [
    { to: '/#quienes-somos', label: 'Quiénes somos' },
    { to: '/tramites', label: 'Trámites' },
    { to: '/#como-ayudamos', label: 'Servicios' },
    { to: '/#contacto', label: 'Contacto' },
  ]

  // Resalta el link activo
  function isActive(to: string) {
    if (to.startsWith('/#')) return location.pathname === '/'
    return location.pathname.startsWith(to)
  }

  return (
    <>
      <header className="navbar" role="banner">
        <div className="container">
          {/* Logo */}
          <Link to="/" className="nav-logo" aria-label="Movimiento con-Ciencia — Inicio" onClick={closeMenu}>
            <span className="nav-logo-mark" aria-hidden>M</span>
            <span>con-Ciencia</span>
          </Link>

          {/* Links escritorio */}
          <nav className="nav-links" aria-label="Navegación principal">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                style={isActive(l.to) ? { color: 'var(--brand)', fontWeight: 600 } : {}}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Acciones */}
          <div className="nav-actions">
            <button
              className="btn btn-primary nav-btn-desktop"
              onClick={onOpenContact}
              aria-label="Pedir apoyo"
            >
              <IconMessageCircle size={18} />
              Pedir apoyo
            </button>

            {/* Hamburguesa (móvil) */}
            <button
              className={`hamburger${menuOpen ? ' open' : ''}`}
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>

      {/* Menú móvil */}
      <nav
        id="mobile-menu"
        className={`mobile-menu${menuOpen ? ' open' : ''}`}
        aria-label="Menú móvil"
        aria-hidden={!menuOpen}
      >
        {links.map((l) => (
          <Link key={l.to} to={l.to} onClick={closeMenu}>
            {l.label}
          </Link>
        ))}

        <div className="mobile-menu-cta">
          <button
            className="btn btn-primary"
            onClick={() => { closeMenu(); onOpenContact() }}
          >
            <IconMessageCircle size={18} />
            Pedir apoyo
          </button>
          <QuickExit />
        </div>
      </nav>
    </>
  )
}
