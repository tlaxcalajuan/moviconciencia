/**
 * Modal de contacto / Bottom Sheet en móvil
 *
 * Acción principal: "Pedir apoyo"
 * Alternativas (comentadas para la dueña):
 *   - "Necesito orientación"
 *   - "Cuéntame cómo ayudarte"
 *
 * El envío construye un mensaje y abre wa.me sin mencionar WhatsApp en pantalla.
 */
import { useEffect, useRef, useState } from 'react'
import { IconX, IconChevronDown } from './Icons'

interface ContactModalProps {
  open: boolean
  onClose: () => void
  preselectedSituation?: string
}

const SITUACIONES = [
  'Pensión alimenticia para mis hijos',
  'Divorcio o separación',
  'Custodia de mis hijos',
  'Miedo a mi pareja o ex pareja',
  'Medidas de protección',
  'Fallecimiento de un familiar',
  'Herencia o sucesión',
  'Despido injustificado',
  'Corrección de acta o documento',
  'Registro de un hijo o hija',
  'Búsqueda de persona desaparecida',
  'Otro',
]

const MUNICIPIOS = [
  'Orizaba',
  'Río Blanco',
  'Nogales',
  'Camerino Z. Mendoza',
  'Ixtaczoquitlán',
  'Mariano Escobedo',
  'Huiloapan de Cuauhtémoc',
  'Córdoba',
  'Veracruz (ciudad)',
  'Xalapa',
  'Otro',
]

const NUMERO_WA = '5212961042046'

function buildMessage(values: {
  nombre: string
  situacion: string
  municipio: string
  telefono: string
  detalle: string
}) {
  const lines = [
    'Hola, necesito orientación jurídica.',
    `Nombre: ${values.nombre}`,
    `Situación: ${values.situacion}`,
    `Municipio: ${values.municipio}`,
    values.telefono ? `Teléfono: ${values.telefono}` : '',
    values.detalle ? `Más detalles: ${values.detalle}` : '',
  ]
  return lines.filter(Boolean).join('\n')
}

export default function ContactModal({ open, onClose, preselectedSituation }: ContactModalProps) {
  const [nombre, setNombre] = useState('')
  const [situacion, setSituacion] = useState(preselectedSituation || '')
  const [municipio, setMunicipio] = useState('')
  const [telefono, setTelefono] = useState('')
  const [detalle, setDetalle] = useState('')
  const [privacidad, setPrivacidad] = useState(false)
  const [detalleOpen, setDetalleOpen] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)
  const firstFieldRef = useRef<HTMLInputElement>(null)

  // Actualizar situación si viene preseleccionada desde otra página
  useEffect(() => {
    if (preselectedSituation) setSituacion(preselectedSituation)
  }, [preselectedSituation])

  // Foco al abrir
  useEffect(() => {
    if (open) {
      setTimeout(() => firstFieldRef.current?.focus(), 80)
    } else {
      setSubmitted(false)
    }
  }, [open])

  // Bloquear scroll al abrir
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  // Cerrar con Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  function validate() {
    const e: Record<string, string> = {}
    if (!nombre.trim()) e.nombre = 'Escribe tu nombre, por favor.'
    if (!situacion) e.situacion = 'Elige la situación que más se parece a la tuya.'
    if (!municipio) e.municipio = 'Dinos en qué municipio estás.'
    if (!privacidad) e.privacidad = 'Acepta el aviso de privacidad para continuar.'
    return e
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length > 0) return

    const msg = buildMessage({ nombre, situacion, municipio, telefono, detalle })
    const url = `https://wa.me/${NUMERO_WA}?text=${encodeURIComponent(msg)}`
    window.open(url, '_blank', 'noopener,noreferrer')
    setSubmitted(true)
  }

  return (
    <div
      className={`modal-overlay${open ? ' open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Pedir apoyo"
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="modal-box">
        <div className="modal-handle" aria-hidden />
        <div className="modal-header">
          <div>
            <h2 style={{ fontSize: 'var(--text-xl)', marginBottom: '.25rem' }}>Pedir apoyo</h2>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>
              Te responderemos pronto. No compartimos tus datos con nadie.
            </p>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Cerrar">
            <IconX size={22} />
          </button>
        </div>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '2rem 0' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
            <h3 style={{ marginBottom: '.5rem' }}>¡Listo! Tu mensaje está listo para enviarse.</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
              Se abrió una ventana para que lo envíes. Te responderemos pronto.
            </p>
            <button className="btn btn-primary" onClick={onClose}>Cerrar</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            {/* Nombre */}
            <div className="form-group">
              <label htmlFor="mc-nombre">Tu nombre</label>
              <input
                id="mc-nombre"
                ref={firstFieldRef}
                className={`form-control${errors.nombre ? ' error' : ''}`}
                type="text"
                autoComplete="given-name"
                placeholder="Ej. María"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                aria-describedby={errors.nombre ? 'mc-nombre-err' : undefined}
              />
              {errors.nombre && <span id="mc-nombre-err" className="form-error" role="alert">{errors.nombre}</span>}
            </div>

            {/* Situación */}
            <div className="form-group">
              <label htmlFor="mc-situacion">¿Qué necesitas?</label>
              <select
                id="mc-situacion"
                className={`form-control${errors.situacion ? ' error' : ''}`}
                value={situacion}
                onChange={(e) => setSituacion(e.target.value)}
                aria-describedby={errors.situacion ? 'mc-sit-err' : undefined}
              >
                <option value="">Elige una situación…</option>
                {SITUACIONES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              {errors.situacion && <span id="mc-sit-err" className="form-error" role="alert">{errors.situacion}</span>}
            </div>

            {/* Municipio */}
            <div className="form-group">
              <label htmlFor="mc-municipio">¿En qué municipio estás?</label>
              <select
                id="mc-municipio"
                className={`form-control${errors.municipio ? ' error' : ''}`}
                value={municipio}
                onChange={(e) => setMunicipio(e.target.value)}
                aria-describedby={errors.municipio ? 'mc-mun-err' : undefined}
              >
                <option value="">Elige un municipio…</option>
                {MUNICIPIOS.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
              {errors.municipio && <span id="mc-mun-err" className="form-error" role="alert">{errors.municipio}</span>}
            </div>

            {/* Teléfono (opcional) */}
            <div className="form-group">
              <label htmlFor="mc-tel">
                Teléfono <span className="optional">(opcional)</span>
              </label>
              <input
                id="mc-tel"
                className="form-control"
                type="tel"
                autoComplete="tel"
                placeholder="10 dígitos"
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
              />
            </div>

            {/* Cuéntanos más (colapsado) */}
            <div className="form-group">
              <button
                type="button"
                className="details-toggle"
                onClick={() => setDetalleOpen((v) => !v)}
                aria-expanded={detalleOpen}
              >
                <IconChevronDown size={16} />
                {detalleOpen ? 'Ocultar detalles' : 'Cuéntanos más (opcional)'}
              </button>
              {detalleOpen && (
                <textarea
                  id="mc-detalle"
                  className="form-control"
                  rows={3}
                  placeholder="Escribe aquí lo que quieras contarnos. No es obligatorio."
                  value={detalle}
                  onChange={(e) => setDetalle(e.target.value)}
                  style={{ resize: 'vertical' }}
                />
              )}
            </div>

            {/* Privacidad */}
            <div className="form-group">
              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={privacidad}
                  onChange={(e) => setPrivacidad(e.target.checked)}
                  aria-describedby={errors.privacidad ? 'mc-priv-err' : undefined}
                />
                <span>
                  Acepto el{' '}
                  <a href="/aviso-de-privacidad" target="_blank" rel="noopener">
                    aviso de privacidad
                  </a>
                  . Mis datos solo se usarán para darme orientación.
                </span>
              </label>
              {errors.privacidad && <span id="mc-priv-err" className="form-error" role="alert">{errors.privacidad}</span>}
            </div>

            <button type="submit" className="btn btn-primary w-full" style={{ justifyContent: 'center' }}>
              Enviar mi solicitud
            </button>
            <p style={{ textAlign: 'center', marginTop: '.75rem', fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>
              Te responderemos pronto.
            </p>
          </form>
        )}
      </div>
    </div>
  )
}
