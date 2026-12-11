import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  IconSearch, IconChevronRight, IconMessageCircle,
  IconByName,
} from '../components/Icons'

/* ─────────────────────────────────────────────
   Tipos
───────────────────────────────────────────── */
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

/* ─────────────────────────────────────────────
   Categorías disponibles
───────────────────────────────────────────── */
const CATS = [
  { id: 'todos', label: 'Todos' },
  { id: 'familia', label: 'Familia' },
  { id: 'violencia', label: 'Violencia y protección' },
  { id: 'trabajo', label: 'Trabajo' },
  { id: 'documentos', label: 'Documentos' },
  { id: 'registro', label: 'Registro de hijos' },
  { id: 'herencia', label: 'Fallecimiento y herencia' },
  { id: 'desaparecidos', label: 'Personas desaparecidas' },
  { id: 'otros', label: 'Otros' },
]

const AMBITOS = [
  { id: 'todos', label: 'Todos' },
  { id: 'veracruz', label: 'Veracruz' },
  { id: 'federal', label: 'Federal' },
]

/* ─────────────────────────────────────────────
   Normaliza texto para búsqueda tolerante a tildes
───────────────────────────────────────────── */
function normalize(s: string) {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

/* ─────────────────────────────────────────────
   COMPONENTE
───────────────────────────────────────────── */
interface TramitesProps {
  onOpenContact: (situation?: string) => void
}

export default function Tramites({ onOpenContact }: TramitesProps) {
  const [tramites, setTramites] = useState<Tramite[]>([])
  const [loading, setLoading] = useState(true)
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [ambito, setAmbito] = useState('todos')
  const searchRef = useRef<HTMLInputElement>(null)

  const catParam = searchParams.get('cat') || 'todos'

  // Cargar datos
  useEffect(() => {
    fetch('/tramites.json')
      .then((r) => r.json())
      .then((data: Tramite[]) => { setTramites(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  // Si viene parámetro de categoría, resetear búsqueda
  useEffect(() => {
    setQuery('')
    searchRef.current?.focus()
  }, [catParam])

  const q = normalize(query)

  const filtered = tramites.filter((t) => {
    const matchCat = catParam === 'todos' || t.categoria === catParam
    const matchAmb = ambito === 'todos' || t.ambito === ambito
    const matchQ =
      !q ||
      normalize(t.titulo).includes(q) ||
      normalize(t.resumen).includes(q) ||
      normalize(t.categoria).includes(q)
    return matchCat && matchAmb && matchQ
  })

  function setCat(id: string) {
    if (id === 'todos') {
      setSearchParams({})
    } else {
      setSearchParams({ cat: id })
    }
  }

  return (
    <main className="navbar-offset" style={{ minHeight: '80svh' }}>
      <section>
        <div className="container">

          {/* Encabezado */}
          <div className="section-header">
            <span className="eyebrow">Catálogo</span>
            <h1 style={{ fontSize: 'var(--text-3xl)' }}>Trámites y orientación</h1>
            <p>Busca por nombre o explora por categoría. Todos los pasos, en español claro.</p>
          </div>

          {/* Buscador */}
          <div className="search-wrap" style={{ maxWidth: 580, margin: '0 auto 1.5rem' }}>
            <IconSearch size={20} />
            <input
              ref={searchRef}
              type="search"
              className="search-input"
              placeholder="Busca por nombre o situación…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Buscar trámites"
              autoComplete="off"
            />
          </div>

          {/* Chips de categoría */}
          <div className="chips-scroll" role="list" aria-label="Filtrar por categoría" style={{ marginBottom: '1rem' }}>
            {CATS.map((c) => (
              <button
                key={c.id}
                role="listitem"
                className={`chip${catParam === c.id ? ' active' : ''}`}
                onClick={() => setCat(c.id)}
                aria-pressed={catParam === c.id}
              >
                {c.label}
              </button>
            ))}
          </div>

          {/* Filtro ámbito */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)', fontWeight: 500 }}>Ámbito:</span>
            {AMBITOS.map((a) => (
              <button
                key={a.id}
                className={`chip${ambito === a.id ? ' active' : ''}`}
                onClick={() => setAmbito(a.id)}
                aria-pressed={ambito === a.id}
                style={{ minHeight: 32 }}
              >
                {a.label}
              </button>
            ))}
          </div>

          {/* Resultados */}
          {loading ? (
            <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '3rem' }}>Cargando…</p>
          ) : filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
              <div style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="56" height="56" style={{ margin: '0 auto' }}>
                  <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                  <line x1="8" y1="8" x2="14" y2="14" /><line x1="14" y1="8" x2="8" y2="14" />
                </svg>
              </div>
              <p style={{ marginBottom: '.5rem', fontWeight: 600, color: 'var(--text)' }}>
                No encontramos ese trámite.
              </p>
              <p style={{ marginBottom: '1.5rem' }}>
                Pídenos apoyo y lo buscamos contigo.
              </p>
              <button className="btn btn-primary" onClick={() => onOpenContact(query || undefined)}>
                <IconMessageCircle size={18} />
                Pedir apoyo
              </button>
            </div>
          ) : (
            <div className="tramites-grid">
              {filtered.map((t) => (
                <Link
                  key={t.id}
                  to={`/tramites/${t.id}`}
                  className="tramite-card"
                  aria-label={`Ver trámite: ${t.titulo}`}
                >
                  <div className="icon-box" style={{ flexShrink: 0 }}>
                    <IconByName name={t.icono} size={22} />
                  </div>
                  <div className="tramite-card-body">
                    <h3>{t.titulo}</h3>
                    <p>{t.resumen}</p>
                    <div style={{ display: 'flex', gap: '.4rem', marginTop: '.5rem', flexWrap: 'wrap' }}>
                      <span className="badge">{CATS.find((c) => c.id === t.categoria)?.label || t.categoria}</span>
                      {t.ambito !== 'todos' && (
                        <span className="badge" style={{ background: '#eff6ff', color: '#2563eb', borderColor: 'rgba(37,99,235,.2)' }}>
                          {t.ambito === 'veracruz' ? 'Veracruz' : 'Federal'}
                        </span>
                      )}
                    </div>
                  </div>
                  <IconChevronRight size={18} style={{ color: 'var(--text-muted)', flexShrink: 0, alignSelf: 'center' }} />
                </Link>
              ))}
            </div>
          )}

        </div>
      </section>
    </main>
  )
}
