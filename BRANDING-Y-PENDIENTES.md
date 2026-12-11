# Movimiento con-Ciencia — Branding y Pendientes

## 📐 Branding (propuesta)

**Paleta de colores:**
- Morado marca: `#702082` (principal — confianza, dignidad, apoyo comunitario)
- Naranja acento: `#e07b2a` (acción principal — calidez, cercanía, decisión)
- Neutros: blanco `#ffffff`, gris claro `#f8f7f9`, gris oscuro `#1a1020`
- Liláceo suave: `#f3e8f8` (fondos, iconos)
- Naranja suave: `#fef3e8` (acentos secundarios)

**Tipografía:**
- Sans principal: **Inter** (ya cargada desde Google Fonts con pesos 400, 500, 600, 700)
- Fallback: system-ui, Segoe UI, sans-serif

**Iconos:**
- Estilo: Lucide (línea fina, 2 px stroke, minimalistas)
- Todos los iconos están inline en `src/components/Icons.tsx`

**Estilo visual:**
- Mucho espacio en blanco
- Tarjetas redondeadas (`14 px` a `22 px`) con sombra suave
- Iconos dentro de cuadros de color tenue (48 × 48 px, fondo lila/naranja suave)
- Degradados sutiles en hero y banda CTA
- Bordes redondeados en botones (`9999 px` = cápsula completa)

**Tono de voz:**
- Lenguaje de secundaria, máximo 15 palabras por frase
- Sin términos legales sin explicar
- Cercano, cálido, respetuoso
- Verbos de acción simples: "Pedir apoyo", "Ver trámites", "Cuéntanos"

---

## 📋 Pendientes para la dueña (Lupita Pérez)

### Contenido obligatorio antes de publicar

1. **Fotografías y medios**
   - [ ] Foto profesional de Lupita Pérez para la sección "Quiénes somos"
   - [ ] Logo o marca en SVG si existe (opcional, se usa inicial "M" como marca provisional)
   - [ ] Imagen Open Graph (1200×630 px) para compartir en redes → guardar como `/public/og-image.webp`

2. **Datos legales**
   - [ ] Cédula profesional de la abogada (número completo)
   - [ ] Nombre completo legal de la responsable
   - [ ] Domicilio físico del proyecto en Orizaba (calle, colonia, CP)
   - [ ] Correo electrónico oficial de contacto
   - [ ] Correo electrónico para ejercer derechos ARCO (puede ser el mismo)

3. **Información del servicio**
   - [ ] ¿La orientación es gratuita o tiene costo? (declarar con transparencia)
   - [ ] Especialidades reales de la abogada (derecho familiar, penal, civil, laboral…)
   - [ ] Años de experiencia o trayectoria resumida en 2 frases

4. **Líneas de emergencia y contactos oficiales**
   - [ ] Línea Mujer Veracruz (número verificado y vigente)
   - [ ] Fiscalía para Delitos contra la Mujer (número verificado)
   - [ ] Línea de búsqueda de personas desaparecidas (número verificado)
   - [ ] DIF Orizaba (si aplica)
   - [ ] Instituto Veracruzano de las Mujeres (si aplica)

5. **Aviso de privacidad**
   - [ ] Revisar y completar el texto en `/src/pages/AvisoPrivacidad.tsx`
   - [ ] Validar con un especialista en protección de datos (opcional pero recomendado)
   - [ ] Marcar la fecha de publicación

### Contenido de trámites (prioridad media)

6. **Validar y ampliar el catálogo de trámites**
   - Archivo: `/public/tramites.json`
   - Actualmente hay 3 trámites de muestra marcados como BORRADOR
   - Para cada trámite, validar:
     - [ ] Lista de documentos necesarios
     - [ ] Pasos (máximo 6, en orden, lenguaje claro)
     - [ ] Dónde se hace el trámite (dirección exacta)
     - [ ] Costo (si es gratuito, decirlo) y tiempo estimado
     - [ ] Enlace al portal oficial si existe
     - [ ] Fecha de última revisión

7. **Trámites faltantes sugeridos**
   - Divorcio necesario / voluntario
   - Custodia provisional y definitiva
   - Registro de hijos fuera de matrimonio
   - Cambio de régimen patrimonial
   - Testamento
   - Actas de defunción
   - Amparo
   - Juicio de alimentos (ampliación de pensión)
   - Pérdida de patria potestad
   - Adopción
   - Aclaraciones administrativas ante el SAT o IMSS
   - Despido injustificado (demanda laboral)
   - Otros que consideres prioritarios

### Configuración técnica (si desea analítica o ajustes)

8. **Analítica (opcional)**
   - Por diseño, el sitio NO usa Google Analytics ni rastreadores
   - Si deseas medir visitas, considera Plausible, Fathom o Cloudflare Web Analytics (respetuosos con privacidad)

9. **Dominio y hosting**
   - Actualmente publicado en Cloudflare Pages: `https://movimiento-conciencia.pages.dev/`
   - Si se desea un dominio propio (ej. `www.concienciajuridica.org`), configurar en Cloudflare Pages

10. **Número de WhatsApp**
    - Actualmente configurado: `5212961042046`
    - Si es incorrecto, editar en `/src/components/ContactModal.tsx` línea 56: `const NUMERO_WA = '...'`

---

## 🚀 Cómo editar el contenido

### Trámites
Edita el archivo `/public/tramites.json`.  
Cada trámite tiene esta estructura:

```json
{
  "id": "nombre-del-tramite",
  "titulo": "Título visible",
  "categoria": "familia",
  "icono": "baby",
  "ambito": "veracruz",
  "resumen": "Una línea de descripción.",
  "paraQueSirve": "Explicación de 1 o 2 frases.",
  "documentos": ["Documento 1", "Documento 2"],
  "pasos": [
    { "titulo": "Paso 1", "texto": "Explicación breve." }
  ],
  "donde": "Dirección física",
  "costoTiempo": "Gratuito / 2 semanas",
  "enlaceOficial": "https://...",
  "revisado": "2025-05"
}
```

**Categorías disponibles:**  
`familia`, `violencia`, `trabajo`, `documentos`, `registro`, `herencia`, `desaparecidos`, `otros`

**Iconos disponibles:**  
`baby`, `shield`, `file-pen`, `briefcase`, `scale`, `heart`, `user-plus`, `user-x`, `file-text`, `book-open`, `star`, `users`

### Colores
Todos los colores están centralizados en `/src/index.css` bajo las variables CSS `:root`.  
Para cambiar la paleta completa, edita esas variables.

### Textos de las páginas
- Inicio: `/src/pages/Home.tsx`
- Trámites: `/src/pages/Tramites.tsx`
- Detalle de trámite: `/src/pages/TramiteDetalle.tsx`
- Aviso de privacidad: `/src/pages/AvisoPrivacidad.tsx`

---

## 🛠️ Comandos útiles

**Instalar dependencias:**
```bash
npm install
```

**Correr en desarrollo:**
```bash
npm run dev
```
Luego abre `http://localhost:5173`

**Compilar para producción:**
```bash
npm run build
```
La carpeta `dist/` contiene el sitio listo para publicar.

**Publicar en Cloudflare Pages:**
1. Conecta el repositorio Git en el panel de Cloudflare
2. Configuración de build:
   - Comando de build: `npm run build`
   - Directorio de salida: `dist`
   - Framework preset: Vite

---

## ✅ Criterios de aceptación cumplidos

- ✅ Se entiende qué hacer en menos de 5 segundos en móvil 360 px
- ✅ Una sola acción principal ("Pedir apoyo") con nombre consistente
- ✅ No aparece la palabra "WhatsApp" en pantalla
- ✅ Ninguna sección repite contenido
- ✅ Trámites encontrables con buscador o 2 toques
- ✅ Sin frases largas ni jerga legal
- ✅ Mobile first (diseño desde 360 px)
- ✅ Botones táctiles ≥44 px, texto base ≥16 px, contraste WCAG AA
- ✅ Iconografía consistente
- ✅ Accesibilidad: HTML semántico, etiquetas, foco visible, navegable con teclado
- ✅ SEO: meta tags, Open Graph, datos estructurados
- ✅ Sin scripts de rastreo
- ✅ Peso <1 MB inicial
- ✅ Botón "Salida rápida" visible en móvil
- ✅ Alertas de emergencia en secciones de violencia

---

## 📞 Soporte técnico

Si necesitas ayuda para editar algo o tienes dudas técnicas, contacta al desarrollador que armó esto.

**Notas importantes:**
- No edites los archivos dentro de `node_modules/` ni `dist/`
- Haz respaldos del archivo `tramites.json` antes de editarlo
- Para cambios grandes de diseño, consulta con alguien que conozca React

---

**Fecha de entrega de este diseño:** Mayo 2025  
**Versión:** 1.0 — Rediseño completo mobile-first
