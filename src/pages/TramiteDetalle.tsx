import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  IconArrowLeft, IconShield, IconMapPin, IconClock,
  IconExternalLink, IconMessageCircle, IconAlertTriangle,
  IconByName,
} from '../components/Icons'

interface Tramite {
  id: string
  titulo: string
  categoria: string
  icono: string
  ambito: string
  resumen: string
  paraQueSirve: string
  documentos: string[]
  pasos: { titulo: string; texto: string }[]
  donde: string
  costoTiempo: string
  enlaceOficial: string
  revisado: string
}

const VIOLENCIA_CATS = ['violencia', 'desaparecidos']

interface TramiteDetalleProps {
  onOpenContact: (situation?: string) => void
}

export default function TramiteDetalle({ onOpenContact }: TramiteDetalleProps) {
  const { id } = useParams<{ id: string }>()
  const [tramite, setTramite] = useState<Tramite | null>(null)
  const [loading, setLoading] = useState(true)
  const [checkedDocs, setCheckedDocs] = useState<Record<number, boolean>>({})

  useEffect(() => {
    fetch('/tramites.json')
      .then((r) => r.json())
      .then((data: Tramite[]) => {
        const found = data.find((t) => t.id === id)
        setTramite(found || null)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <main className="navbar-offset">
        <div className="container" style={{ padding: '4rem 1.25rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          Cargando…
        </div>
      </main>
    )
  }

  if (!tramite) {
    return (
      <main className="navbar-offset">
        <div className="not-found">
          <h1>No encontramos ese trámite</h1>
          <p>Puede que la dirección esté mal escrita o que el trámite ya no esté disponible.</p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link to="/tramites" className="btn btn-secondary">
              <IconArrowLeft size={18} />
              Ver todos los trámites
            </Link>
          </div>
        </div>
      </main>
    )
  }

  const isViolencia = VIOLENCIA_CATS.includes(tramite.categoria)

  return (
    <main className="navbar-offset">
      <div className="container" style={{ maxWidth: 760, paddingBlock: '2.5rem' }}>

        {/* Volver */}
        <Link
          to="/tramites"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '.4rem', color: 'var(--text-muted)', fontSize: 'var(--text-sm)', fontWeight: 500, marginBottom: '1.5rem' }}
        >
          <IconArrowLeft size={18} />
          Volver al catálogo
        </Link>

        {/* Alerta de peligro — solo para violencia/desaparecidos */}
        {isViolencia && (
          <div className="danger-banner" style={{ marginBottom: '1.5rem' }}>
            <IconAlertTriangle size={18} />
            ¿Estás en peligro ahora?{' '}
            <a href="tel:911">Llama al 911</a>. Tu seguridad es lo primero.
          </div>
        )}

        {/* Encabezado del trámite */}
        <div
          style={{
            display: 'flex', gap: '1rem', alignItems: 'flex-start',
            marginBottom: '2rem',
          }}
        >
          <div className="icon-box" style={{ width: 56, height: 56, borderRadius: 'var(--radius-md)' }}>
            <IconByName name={tramite.icono} size={28} />
          </div>
          <div>
            <h1 style={{ fontSize: 'var(--text-2xl)', marginBottom: '.25rem' }}>{tramite.titulo}</h1>
            <p style={{ color: 'var(--text-muted)' }}>{tramite.resumen}</p>
          </div>
        </div>

        {/* Para qué sirve */}
        <section style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: 'var(--text-lg)', marginBottom: '.6rem' }}>Para qué sirve</h2>
          <p style={{ color: 'var(--text)' }}>{tramite.paraQueSirve}</p>
        </section>

        {/* Documentos */}
        <section
          style={{
            marginBottom: '2rem',
            background: 'var(--bg-alt)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-md)',
            padding: '1.25rem',
          }}
        >
          <h2 style={{ fontSize: 'var(--text-lg)', marginBottom: '1rem' }}>Qué necesitas</h2>
          <div className="doc-checklist">
            {tramite.documentos.map((doc, i) => (
              <label key={i}>
                <input
                  type="checkbox"
                  checked={!!checkedDocs[i]}
                  onChange={(e) => setCheckedDocs((prev) => ({ ...prev, [i]: e.target.checked }))}
                  aria-label={doc}
                />
                <span style={{ textDecoration: checkedDocs[i] ? 'line-through' : 'none', color: checkedDocs[i] ? 'var(--text-muted)' : 'var(--text)' }}>
                  {doc}
                </span>
              </label>
            ))}
          </div>
        </section>

        {/* Pasos */}
        <section style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: 'var(--text-lg)', marginBottom: '1rem' }}>Pasos</h2>
          <div className="tramite-detail-steps">
            {tramite.pasos.map((p, i) => (
              <div key={i} className="tramite-step">
                <span
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    width: 32, height: 32, flexShrink: 0,
                    background: 'var(--brand-light)', color: 'var(--brand)',
                    borderRadius: 'var(--radius-full)',
                    fontWeight: 700, fontSize: 'var(--text-sm)',
                  }}
                >
                  {i + 1}
                </span>
                <div>
                  <strong style={{ color: 'var(--text)', display: 'block', marginBottom: '.2rem' }}>{p.titulo}</strong>
                  <p style={{ color: 'var(--text-muted)' }}>{p.texto}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Dónde y costo */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1rem',
            marginBottom: '2rem',
          }}
        >
          <div
            style={{
              background: 'var(--bg-alt)', border: '1px solid var(--border)',
              borderRadius: 'var(--radius-md)', padding: '1rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '.4rem', fontWeight: 600, marginBottom: '.4rem', color: 'var(--text)' }}>
              <IconMapPin size={16} style={{ color: 'var(--brand)' }} />
              Dónde se hace
            </div>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>{tramite.donde}</p>
          </div>
          <div
            style={{
              background: 'var(--bg-alt)', border: '1px solid var(--border)',
              borderRadius: 'var(--radius-md)', padding: '1rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '.4rem', fontWeight: 600, marginBottom: '.4rem', color: 'var(--text)' }}>
              <IconClock size={16} style={{ color: 'var(--brand)' }} />
              Costo y tiempo
            </div>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>{tramite.costoTiempo}</p>
          </div>
        </div>

        {/* Enlace oficial */}
        {tramite.enlaceOficial && (
          <div style={{ marginBottom: '2rem' }}>
            <a
              href={tramite.enlaceOficial}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              style={{ display: 'inline-flex' }}
            >
              Ir al portal oficial
              <IconExternalLink size={15} />
            </a>
          </div>
        )}

        {/* CTA */}
        <div
          style={{
            background: 'linear-gradient(135deg, var(--brand-light) 0%, var(--accent-light) 100%)',
            border: '1px solid rgba(112,32,130,.15)',
            borderRadius: 'var(--radius-md)',
            padding: '1.5rem',
            textAlign: 'center',
            marginBottom: '2rem',
          }}
        >
          <h3 style={{ marginBottom: '.5rem' }}>¿Necesitas ayuda con este trámite?</h3>
          <p style={{ marginBottom: '1.25rem' }}>Te orientamos paso a paso. Cuéntanos tu situación.</p>
          <button
            className="btn btn-primary"
            onClick={() => onOpenContact(tramite.titulo)}
          >
            <IconMessageCircle size={18} />
            Pedir apoyo con este trámite
          </button>
        </div>

        {/* Revisión */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '.4rem', fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>
          <IconShield size={14} />
          Última revisión: {tramite.revisado}
          {tramite.revisado.startsWith('BORRADOR') && (
            <span
              style={{
                background: '#fef9ec', color: '#92400e', border: '1px solid #fde68a',
                borderRadius: 'var(--radius-full)', padding: '.1rem .5rem', fontWeight: 600,
              }}
            >
              BORRADOR
            </span>
          )}
        </div>

      </div>
    </main>
  )
}
