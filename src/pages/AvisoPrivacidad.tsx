/**
 * AVISO DE PRIVACIDAD
 * Plantilla en texto sencillo conforme a la Ley Federal de Protección de Datos
 * Personales en Posesión de los Particulares (LFPDPPP), México.
 *
 * ⚠️ BORRADOR — Revisar con la abogada o un especialista en datos antes de publicar.
 */
import { Link } from 'react-router-dom'
import { IconArrowLeft, IconAlertTriangle } from '../components/Icons'

export default function AvisoPrivacidad() {
  return (
    <main className="navbar-offset">
      <div className="container" style={{ maxWidth: 760, paddingBlock: '2.5rem' }}>

        <Link
          to="/"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '.4rem', color: 'var(--text-muted)', fontSize: 'var(--text-sm)', fontWeight: 500, marginBottom: '1.5rem' }}
        >
          <IconArrowLeft size={18} />
          Volver al inicio
        </Link>

        {/* Aviso BORRADOR */}
        <div
          style={{
            background: '#fef9ec', border: '1px solid #fde68a',
            borderRadius: 'var(--radius-md)', padding: '1rem 1.25rem',
            marginBottom: '2rem', display: 'flex', gap: '.6rem', alignItems: 'flex-start',
          }}
        >
          <IconAlertTriangle size={20} style={{ color: '#92400e', flexShrink: 0 }} />
          <div style={{ color: '#92400e', fontSize: 'var(--text-sm)' }}>
            <strong>BORRADOR — Revisar con la abogada antes de publicar.</strong><br />
            Este texto es una plantilla de referencia conforme a la LFPDPPP. Los campos marcados
            con [PENDIENTE] deben completarse con la información real del proyecto.
          </div>
        </div>

        <h1 style={{ marginBottom: '1.5rem' }}>Aviso de privacidad</h1>

        <article style={{ lineHeight: 1.75, color: 'var(--text)' }}>

          <p style={{ marginBottom: '1rem' }}>
            Fecha de última actualización: <strong>[PENDIENTE — agregar fecha]</strong>
          </p>

          <h2 style={{ fontSize: 'var(--text-xl)', marginTop: '1.5rem', marginBottom: '.6rem' }}>
            ¿Quién cuida tus datos?
          </h2>
          <p style={{ marginBottom: '1rem' }}>
            <strong>Movimiento con-Ciencia</strong>, proyecto encabezado por{' '}
            <strong>[PENDIENTE — nombre completo de la responsable]</strong>, con domicilio en{' '}
            <strong>[PENDIENTE — dirección en Orizaba, Veracruz]</strong>, es el responsable del
            tratamiento de tus datos personales.
          </p>
          <p style={{ marginBottom: '1rem' }}>
            Puedes contactarnos en:{' '}
            <strong>[PENDIENTE — correo electrónico de contacto]</strong>.
          </p>

          <h2 style={{ fontSize: 'var(--text-xl)', marginTop: '1.5rem', marginBottom: '.6rem' }}>
            ¿Qué datos recopilamos?
          </h2>
          <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem', listStyle: 'disc', display: 'flex', flexDirection: 'column', gap: '.4rem' }}>
            <li>Nombre</li>
            <li>Municipio de residencia</li>
            <li>Teléfono (solo si lo proporcionas voluntariamente)</li>
            <li>Descripción de tu situación jurídica (lo que nos escribas en el formulario)</li>
          </ul>
          <p style={{ marginBottom: '1rem' }}>
            <strong>No recopilamos</strong> datos sensibles como información médica, origen étnico
            ni datos financieros.
          </p>

          <h2 style={{ fontSize: 'var(--text-xl)', marginTop: '1.5rem', marginBottom: '.6rem' }}>
            ¿Para qué usamos tus datos?
          </h2>
          <p style={{ marginBottom: '1rem' }}>
            Usamos tus datos únicamente para responderte y orientarte sobre tu situación jurídica.
            No los vendemos ni los compartimos con terceros, salvo que la ley lo exija.
          </p>

          <h2 style={{ fontSize: 'var(--text-xl)', marginTop: '1.5rem', marginBottom: '.6rem' }}>
            ¿Cómo protegemos tus datos?
          </h2>
          <p style={{ marginBottom: '1rem' }}>
            Este sitio web no guarda tus datos en ningún servidor propio. La información que
            nos envías llega directamente a nuestro canal de mensajes. No usamos cookies de
            rastreo ni servicios de analítica de terceros.
          </p>

          <h2 style={{ fontSize: 'var(--text-xl)', marginTop: '1.5rem', marginBottom: '.6rem' }}>
            ¿Cuáles son tus derechos?
          </h2>
          <p style={{ marginBottom: '.5rem' }}>
            Tienes derecho a Acceder, Rectificar, Cancelar y Oponerte al uso de tus datos
            (derechos ARCO). Para ejercerlos, escríbenos a:
          </p>
          <p style={{ marginBottom: '1rem' }}>
            <strong>[PENDIENTE — correo electrónico para derechos ARCO]</strong>
          </p>
          <p style={{ marginBottom: '1rem' }}>
            Responderemos en un plazo máximo de 20 días hábiles, conforme a la{' '}
            <strong>Ley Federal de Protección de Datos Personales en Posesión de los Particulares</strong>.
          </p>

          <h2 style={{ fontSize: 'var(--text-xl)', marginTop: '1.5rem', marginBottom: '.6rem' }}>
            Cambios a este aviso
          </h2>
          <p style={{ marginBottom: '1rem' }}>
            Si hacemos cambios importantes a este aviso, lo publicaremos en esta misma página con
            una nueva fecha de actualización.
          </p>

          <h2 style={{ fontSize: 'var(--text-xl)', marginTop: '1.5rem', marginBottom: '.6rem' }}>
            ¿Tienes dudas?
          </h2>
          <p>
            Escríbenos a <strong>[PENDIENTE — correo de contacto]</strong> o usa el botón
            "Pedir apoyo" en el sitio.
          </p>

        </article>

      </div>
    </main>
  )
}
