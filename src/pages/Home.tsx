import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../App.css'
import {
  IconShield, IconListChecks, IconMapPin, IconMessageCircle,
  IconBaby, IconScale, IconAlertTriangle, IconBriefcase,
  IconFilePen, IconHeart, IconUserPlus, IconSearchX,
  IconUsers, IconBookOpen, IconChevronDown, IconChevronRight,
} from '../components/Icons'

interface HomeProps {
  onOpenContact: (situation?: string) => void
}

/* ───────── Tarjetas ilustrativas del hero ───────── */
const heroCards = [
  {
    icon: <IconBaby size={22} />,
    title: 'Pensión alimenticia',
    steps: '5 pasos',
    color: '#f3e8f8',
    iconColor: '#702082',
  },
  {
    icon: <IconShield size={22} />,
    title: 'Medidas de protección',
    steps: '4 pasos',
    color: '#fef3e8',
    iconColor: '#e07b2a',
  },
  {
    icon: <IconFilePen size={22} />,
    title: 'Corregir mi acta',
    steps: '4 pasos',
    color: '#ecfdf5',
    iconColor: '#059669',
  },
]

/* ───────── Categorías principales ───────── */
const categories = [
  {
    id: 'divorcio',
    cat: 'familia',
    icon: <IconScale size={24} />,
    title: 'Divorcio o separación',
    desc: 'Sepárate de tu pareja con orden legal.',
    color: '#f3e8f8',
    iconColor: '#702082',
    alert: false,
  },
  {
    id: 'pension-alimenticia',
    cat: 'familia',
    icon: <IconBaby size={24} />,
    title: 'Pensión para mis hijos',
    desc: 'Exige apoyo económico para tus hijos.',
    color: '#f3e8f8',
    iconColor: '#702082',
    alert: false,
  },
  {
    id: 'fallecimiento',
    cat: 'herencia',
    icon: <IconHeart size={24} />,
    title: 'Falleció mi pareja',
    desc: 'Trámites de herencia y bienes comunes.',
    color: '#fff1f2',
    iconColor: '#e11d48',
    alert: false,
  },
  {
    id: 'despido',
    cat: 'trabajo',
    icon: <IconBriefcase size={24} />,
    title: 'Me despidieron',
    desc: 'Reclama lo que te corresponde por ley.',
    color: '#fef3e8',
    iconColor: '#e07b2a',
    alert: false,
  },
  {
    id: 'correccion-acta',
    cat: 'documentos',
    icon: <IconFilePen size={24} />,
    title: 'Corregir mis documentos',
    desc: 'Errores en acta de nacimiento, CURP y más.',
    color: '#f0fdf4',
    iconColor: '#16a34a',
    alert: false,
  },
  {
    id: 'medidas-de-proteccion',
    cat: 'violencia',
    icon: <IconShield size={24} />,
    title: 'Tengo miedo de mi pareja',
    desc: 'Pide una orden de protección urgente.',
    color: '#fff1f2',
    iconColor: '#e11d48',
    alert: true,
  },
  {
    id: 'registro-hijos',
    cat: 'registro',
    icon: <IconUserPlus size={24} />,
    title: 'Registrar a mi hijo o hija',
    desc: 'Inscribe a tu hijo en el Registro Civil.',
    color: '#eff6ff',
    iconColor: '#2563eb',
    alert: false,
  },
  {
    id: 'desaparecidos',
    cat: 'desaparecidos',
    icon: <IconSearchX size={24} />,
    title: 'Persona desaparecida',
    desc: 'Denuncia y da seguimiento al caso.',
    color: '#fafafa',
    iconColor: '#374151',
    alert: true,
  },
]

/* ───────── Pasos "cómo te ayudamos" ───────── */
const steps = [
  {
    num: 1,
    icon: <IconMessageCircle size={24} />,
    title: 'Cuéntanos',
    desc: 'Dinos qué está pasando. No necesitas saber de leyes.',
  },
  {
    num: 2,
    icon: <IconBookOpen size={24} />,
    title: 'Te orientamos',
    desc: 'Te explicamos qué opciones tienes y cuál es el siguiente paso.',
  },
  {
    num: 3,
    icon: <IconListChecks size={24} />,
    title: 'Resuelves con guía',
    desc: 'Te acompañamos en cada trámite hasta que esté listo.',
  },
]

/* ───────── Trámites destacados (sample) ───────── */
const tramitesDestacados = [
  { id: 'pension-alimenticia', icon: <IconBaby size={22} />, cat: 'Familia', title: 'Pedir pensión para mis hijos', desc: 'Exige que el otro padre o madre aporte dinero para tus hijos.' },
  { id: 'medidas-de-proteccion', icon: <IconShield size={22} />, cat: 'Violencia', title: 'Protegerme de alguien violento', desc: 'Pide al juez que prohíba a una persona acercarse a ti.' },
  { id: 'correccion-acta', icon: <IconFilePen size={22} />, cat: 'Documentos', title: 'Corregir mi acta de nacimiento', desc: 'Arregla errores de nombre, fecha o datos en tu acta.' },
  { id: 'despido', icon: <IconBriefcase size={22} />, cat: 'Trabajo', title: 'Me despidieron sin justificación', desc: 'Reclama tu liquidación y los derechos que te corresponden.' },
]

/* ───────── FAQ ───────── */
const faqs = [
  {
    q: '¿La orientación es gratuita?',
    a: '[PENDIENTE — confirmar con la abogada si el servicio es gratuito, de bajo costo o mixto. Dejar aquí la respuesta final antes de publicar.]',
  },
  {
    q: '¿Son una dependencia de gobierno?',
    a: 'No. Movimiento con-Ciencia es un proyecto independiente de orientación jurídica comunitaria. No somos el DIF, la Fiscalía ni ninguna institución pública.',
  },
  {
    q: '¿Puedo pedir orientación si no soy de Orizaba?',
    a: 'Sí. Atendemos a personas de Orizaba y la región. También orientamos sobre trámites federales que aplican en todo México.',
  },
  {
    q: '¿Mis datos están seguros?',
    a: 'Sí. No guardamos tus datos en ningún servidor. Solo se usan para responderte. Lee nuestro aviso de privacidad para más detalles.',
  },
]

/* ═══════════════════════════════════════════════════
   COMPONENTE PRINCIPAL
══════════════════════════════════════════════════════ */
export default function Home({ onOpenContact }: HomeProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  const filteredTramites = tramitesDestacados.filter((t) =>
    t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.cat.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <main>

      {/* ══════════════════════════════════
          1. HERO
      ══════════════════════════════════ */}
      <section
        className="hero-gradient navbar-offset"
        style={{ paddingTop: 'calc(64px + 3.5rem)', paddingBottom: '3.5rem' }}
        aria-label="Presentación"
      >
        <div className="container">
          <div
            className="hero-two-col"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr',
              gap: '2.5rem',
              alignItems: 'center',
            }}
          >
            {/* Texto hero */}
            <div>
              {/* Insignias de confianza */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.5rem', marginBottom: '1.5rem' }}>
                <span className="badge"><IconShield size={14} />Confidencial</span>
                <span className="badge"><IconListChecks size={14} />Paso a paso</span>
                <span className="badge"><IconMapPin size={14} />Orizaba y región</span>
              </div>

              <h1 style={{ marginBottom: '1rem', maxWidth: '14ch' }}>
                Te acompañamos a resolver tu problema legal
              </h1>
              <p style={{ fontSize: 'var(--text-lg)', maxWidth: '44ch', marginBottom: '1.75rem' }}>
                Orientación jurídica clara y cercana para mujeres y familias en Orizaba, Veracruz.
                {/* PENDIENTE: confirmar si es gratuita — si es así, agregar "Sin costo" aquí */}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.75rem' }}>
                <button className="btn btn-primary" onClick={() => onOpenContact()}>
                  <IconMessageCircle size={18} />
                  Pedir apoyo
                </button>
                <Link to="/tramites" className="btn btn-secondary">
                  Ver trámites
                  <IconChevronRight size={16} />
                </Link>
              </div>
            </div>

            {/* Tarjetas flotantes */}
            <div className="hero-float-cards">
              {heroCards.map((c) => (
                <div key={c.title} className="hero-float-card">
                  <div
                    style={{
                      width: 44, height: 44,
                      borderRadius: 'var(--radius-sm)',
                      background: c.color,
                      color: c.iconColor,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {c.icon}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 'var(--text-base)', color: 'var(--text)' }}>{c.title}</div>
                    <span className="steps-pill">{c.steps}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════
          2. ¿QUÉ NECESITAS HOY?
      ══════════════════════════════════ */}
      <section id="categorias" style={{ background: 'var(--bg-alt)' }}>
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Tu situación</span>
            <h2>¿Qué necesitas hoy?</h2>
            <p>Elige la situación que más se parece a la tuya y te explicamos qué hacer.</p>
          </div>

          <div className="category-grid">
            {categories.map((cat) => (
              <div key={cat.id} style={{ position: 'relative' }}>
                {cat.alert && (
                  <div
                    style={{
                      position: 'absolute',
                      top: -8, right: -8,
                      zIndex: 1,
                      background: '#e11d48',
                      color: '#fff',
                      fontSize: '.7rem',
                      fontWeight: 700,
                      padding: '.15rem .5rem',
                      borderRadius: 'var(--radius-full)',
                    }}
                  >
                    911 si hay peligro
                  </div>
                )}
                <Link
                  to={`/tramites?cat=${cat.cat}`}
                  className="category-card"
                  aria-label={cat.title}
                >
                  <div
                    className="icon-box"
                    style={{ background: cat.color, color: cat.iconColor }}
                  >
                    {cat.icon}
                  </div>
                  <h3>{cat.title}</h3>
                  <p>{cat.desc}</p>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════
          3. CÓMO TE AYUDAMOS + FAQ
      ══════════════════════════════════ */}
      <section id="como-ayudamos">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">El proceso</span>
            <h2>Cómo te ayudamos</h2>
            <p>Tres pasos sencillos. No necesitas saber de leyes para empezar.</p>
          </div>

          <div className="steps-grid">
            {steps.map((s) => (
              <div key={s.num} className="step-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '.75rem' }}>
                  <span className="step-number">{s.num}</span>
                  <div className="icon-box">{s.icon}</div>
                </div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>

          {/* FAQ colapsado */}
          <div style={{ maxWidth: 680, margin: '3rem auto 0' }}>
            <h3 style={{ marginBottom: '1.25rem', textAlign: 'center' }}>Preguntas frecuentes</h3>
            {faqs.map((f, i) => (
              <div key={i} className="faq-item">
                <button
                  className="faq-btn"
                  aria-expanded={openFaq === i}
                  aria-controls={`faq-${i}`}
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  {f.q}
                  <IconChevronDown size={18} />
                </button>
                <div
                  id={`faq-${i}`}
                  className={`faq-answer${openFaq === i ? ' open' : ''}`}
                  role="region"
                  aria-labelledby={`faq-btn-${i}`}
                >
                  <p>{f.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════
          4. TRÁMITES DESTACADOS
      ══════════════════════════════════ */}
      <section id="tramites-destacados" style={{ background: 'var(--bg-alt)' }}>
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Catálogo</span>
            <h2>Trámites más solicitados</h2>
            <p>Busca por nombre o explora por categoría.</p>
          </div>

          {/* Buscador */}
          <div className="search-wrap" style={{ maxWidth: 520, margin: '0 auto 1.5rem' }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', width: 20, height: 20, color: 'var(--text-muted)', pointerEvents: 'none' }}>
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="search"
              className="search-input"
              placeholder="Busca un trámite…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Buscar trámites"
            />
          </div>

          {/* Resultados */}
          {filteredTramites.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
              <div style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="48" height="48" style={{ margin: '0 auto' }}>
                  <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                  <line x1="8" y1="8" x2="14" y2="14" /><line x1="14" y1="8" x2="8" y2="14" />
                </svg>
              </div>
              <p style={{ marginBottom: '1rem', fontWeight: 500 }}>
                No encontramos ese trámite. Pídenos apoyo y lo buscamos contigo.
              </p>
              <button className="btn btn-primary" onClick={() => onOpenContact()}>
                <IconMessageCircle size={18} />
                Pedir apoyo
              </button>
            </div>
          ) : (
            <div className="tramites-grid">
              {filteredTramites.map((t) => (
                <Link
                  key={t.id}
                  to={`/tramites/${t.id}`}
                  className="tramite-card"
                  aria-label={`Ver trámite: ${t.title}`}
                >
                  <div
                    className="icon-box"
                    style={{ flexShrink: 0 }}
                  >
                    {t.icon}
                  </div>
                  <div className="tramite-card-body">
                    <h3>{t.title}</h3>
                    <p>{t.desc}</p>
                    <span className="badge" style={{ marginTop: '.5rem' }}>{t.cat}</span>
                  </div>
                  <IconChevronRight size={18} style={{ color: 'var(--text-muted)', flexShrink: 0, alignSelf: 'center' }} />
                </Link>
              ))}
            </div>
          )}

          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <Link to="/tramites" className="btn btn-secondary">
              Ver todos los trámites
              <IconChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════
          5. QUIÉNES SOMOS
      ══════════════════════════════════ */}
      <section id="quienes-somos">
        <div className="container">
          <div className="about-grid">
            {/* Foto placeholder */}
            <div>
              <div
                className="about-photo"
                role="img"
                aria-label="Foto de Lupita Pérez — PENDIENTE: reemplazar con foto real"
              >
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '.5rem' }}>
                  <IconUsers size={48} />
                  <span style={{ fontSize: 'var(--text-sm)' }}>
                    [PENDIENTE: foto de Lupita Pérez]
                  </span>
                </div>
              </div>
            </div>

            {/* Texto */}
            <div>
              <span className="eyebrow">Quiénes somos</span>
              <h2 style={{ marginBottom: '1rem' }}>Lupita Pérez, abogada</h2>

              <p style={{ marginBottom: '1rem', color: 'var(--text)' }}>
                Soy abogada con vocación de servicio comunitario. Creé Movimiento con-Ciencia para
                que nadie en Orizaba y la región se quede sin orientación jurídica por no saber
                a dónde acudir.
              </p>
              <p style={{ marginBottom: '1.5rem' }}>
                Me especializo en derecho familiar y atención a mujeres en situación de vulnerabilidad.
                {/* PENDIENTE: agregar especialidad real, años de experiencia */}
              </p>

              {/* Cédula */}
              <div
                style={{
                  background: 'var(--bg-alt)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '.75rem 1rem',
                  fontSize: 'var(--text-sm)',
                  color: 'var(--text-muted)',
                  marginBottom: '1.25rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '.5rem',
                }}
              >
                <IconListChecks size={16} />
                Cédula profesional:{' '}
                <strong style={{ color: 'var(--text)' }}>
                  [PENDIENTE — agregar número de cédula]
                </strong>
              </div>

              {/* Aclaración */}
              <div
                style={{
                  background: '#fef9ec',
                  border: '1px solid #fde68a',
                  borderRadius: 'var(--radius-sm)',
                  padding: '.75rem 1rem',
                  fontSize: 'var(--text-sm)',
                  color: '#92400e',
                  display: 'flex',
                  gap: '.5rem',
                  alignItems: 'flex-start',
                }}
              >
                <IconAlertTriangle size={16} style={{ flexShrink: 0, marginTop: '.1rem' }} />
                <span>
                  <strong>Aviso importante:</strong> Movimiento con-Ciencia es un proyecto privado de orientación jurídica.
                  No somos el DIF, la Fiscalía ni ninguna dependencia del gobierno.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════
          6. BANDA CTA FINAL
      ══════════════════════════════════ */}
      <div id="contacto" className="cta-band">
        <div className="container">
          <h2 style={{ maxWidth: '16ch', marginInline: 'auto', marginBottom: '1rem' }}>
            ¿Tienes una duda o situación legal?
          </h2>
          <p style={{ maxWidth: '42ch', marginInline: 'auto', marginBottom: '2rem' }}>
            No tienes que enfrentarlo solo. Cuéntanos qué está pasando y te orientamos.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
            <button className="btn" style={{ background: '#fff', color: 'var(--brand)', fontWeight: 700, minHeight: 52, padding: '.75rem 1.75rem', borderRadius: 'var(--radius-full)' }} onClick={() => onOpenContact()}>
              <IconMessageCircle size={20} />
              Pedir apoyo
            </button>
            <Link to="/tramites" className="btn btn-ghost" style={{ minHeight: 52 }}>
              Ver trámites
              <IconChevronRight size={16} />
            </Link>
          </div>
        </div>
      </div>

    </main>
  )
}
 
