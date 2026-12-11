/**
 * Iconos SVG inline — estilo Lucide (línea, 24×24, stroke)
 * Todos comparten los mismos atributos base para consistencia.
 */
import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement> & { size?: number }

function icon(size: number | undefined, rest: SVGProps<SVGSVGElement>) {
  return {
    width: size ?? 24,
    height: size ?? 24,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
    ...rest,
  }
}

export function IconMenu({ size, ...rest }: IconProps) {
  return (
    <svg {...icon(size, rest)}>
      <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  )
}
export function IconX({ size, ...rest }: IconProps) {
  return (
    <svg {...icon(size, rest)}>
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}
export function IconChevronDown({ size, ...rest }: IconProps) {
  return (
    <svg {...icon(size, rest)}>
      <polyline points="6 9 12 15 18 9" />
    </svg>
  )
}
export function IconChevronRight({ size, ...rest }: IconProps) {
  return (
    <svg {...icon(size, rest)}>
      <polyline points="9 18 15 12 9 6" />
    </svg>
  )
}
export function IconSearch({ size, ...rest }: IconProps) {
  return (
    <svg {...icon(size, rest)}>
      <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  )
}
export function IconMessageCircle({ size, ...rest }: IconProps) {
  return (
    <svg {...icon(size, rest)}>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  )
}
export function IconShield({ size, ...rest }: IconProps) {
  return (
    <svg {...icon(size, rest)}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  )
}
export function IconMapPin({ size, ...rest }: IconProps) {
  return (
    <svg {...icon(size, rest)}>
      <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0z" /><circle cx="12" cy="10" r="3" />
    </svg>
  )
}
export function IconListChecks({ size, ...rest }: IconProps) {
  return (
    <svg {...icon(size, rest)}>
      <path d="M10 6H21M10 12H21M10 18H21M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2" />
    </svg>
  )
}
export function IconScale({ size, ...rest }: IconProps) {
  return (
    <svg {...icon(size, rest)}>
      <line x1="12" y1="3" x2="12" y2="21" />
      <path d="M5 21h14" />
      <path d="M5 3l7 2 7-2" />
      <path d="M5 3L2 9c0 1.5 1.5 3 3 3s3-1.5 3-3L5 3z" />
      <path d="M19 3l-3 6c0 1.5 1.5 3 3 3s3-1.5 3-3L19 3z" />
    </svg>
  )
}
export function IconHeart({ size, ...rest }: IconProps) {
  return (
    <svg {...icon(size, rest)}>
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  )
}
export function IconBaby({ size, ...rest }: IconProps) {
  return (
    <svg {...icon(size, rest)}>
      <circle cx="12" cy="6" r="3" /><path d="M5 12a7 7 0 0 1 14 0v5a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-5z" />
    </svg>
  )
}
export function IconUserX({ size, ...rest }: IconProps) {
  return (
    <svg {...icon(size, rest)}>
      <path d="M16 11c1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3 1.34 3 3 3z" />
      <path d="M2 21v-1a7 7 0 0 1 10.1-6.3" />
      <line x1="17" y1="17" x2="22" y2="22" /><line x1="22" y1="17" x2="17" y2="22" />
    </svg>
  )
}
export function IconFileText({ size, ...rest }: IconProps) {
  return (
    <svg {...icon(size, rest)}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" /><line x1="10" y1="9" x2="8" y2="9" />
    </svg>
  )
}
export function IconFilePen({ size, ...rest }: IconProps) {
  return (
    <svg {...icon(size, rest)}>
      <path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
      <path d="M14 2H6a2 2 0 0 0-2 2v16" />
    </svg>
  )
}
export function IconBriefcase({ size, ...rest }: IconProps) {
  return (
    <svg {...icon(size, rest)}>
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  )
}
export function IconUserPlus({ size, ...rest }: IconProps) {
  return (
    <svg {...icon(size, rest)}>
      <path d="M16 11c1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3 1.34 3 3 3z" />
      <path d="M2 21v-1a7 7 0 0 1 11-5.6" />
      <line x1="19" y1="16" x2="19" y2="22" /><line x1="16" y1="19" x2="22" y2="19" />
    </svg>
  )
}
export function IconSearchX({ size, ...rest }: IconProps) {
  return (
    <svg {...icon(size, rest)}>
      <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
      <line x1="8" y1="8" x2="14" y2="14" /><line x1="14" y1="8" x2="8" y2="14" />
    </svg>
  )
}
export function IconAlertTriangle({ size, ...rest }: IconProps) {
  return (
    <svg {...icon(size, rest)}>
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  )
}
export function IconArrowLeft({ size, ...rest }: IconProps) {
  return (
    <svg {...icon(size, rest)}>
      <line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" />
    </svg>
  )
}
export function IconExternalLink({ size, ...rest }: IconProps) {
  return (
    <svg {...icon(size, rest)}>
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  )
}
export function IconClock({ size, ...rest }: IconProps) {
  return (
    <svg {...icon(size, rest)}>
      <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
    </svg>
  )
}
export function IconBookOpen({ size, ...rest }: IconProps) {
  return (
    <svg {...icon(size, rest)}>
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  )
}
export function IconEscape({ size, ...rest }: IconProps) {
  return (
    <svg {...icon(size, rest)}>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  )
}
export function IconStar({ size, ...rest }: IconProps) {
  return (
    <svg {...icon(size, rest)}>
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  )
}
export function IconUsers({ size, ...rest }: IconProps) {
  return (
    <svg {...icon(size, rest)}>
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}

/**
 * Resuelve el nombre de icono que viene del JSON a un componente React.
 */
export function IconByName({ name, size = 24, className }: { name: string; size?: number; className?: string }) {
  const props: IconProps = { size, className }
  switch (name) {
    case 'baby':        return <IconBaby {...props} />
    case 'shield':      return <IconShield {...props} />
    case 'file-pen':    return <IconFilePen {...props} />
    case 'briefcase':   return <IconBriefcase {...props} />
    case 'scale':       return <IconScale {...props} />
    case 'heart':       return <IconHeart {...props} />
    case 'user-plus':   return <IconUserPlus {...props} />
    case 'user-x':      return <IconUserX {...props} />
    case 'file-text':   return <IconFileText {...props} />
    case 'book-open':   return <IconBookOpen {...props} />
    case 'star':        return <IconStar {...props} />
    case 'users':       return <IconUsers {...props} />
    default:            return <IconFileText {...props} />
  }
}
