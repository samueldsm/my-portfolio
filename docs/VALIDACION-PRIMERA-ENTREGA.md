# Validación de la primera entrega

Fecha de comprobación: 9 de diciembre de 2026.

## Entorno local

- Node.js 20.20.0
- Yarn 1.22.22
- Next.js 16.5.1 y React 18.3.1
- Navegador integrado con Playwright
- Servidor de producción local en `http://localhost:3001`

## Comprobaciones del cambio local

| Comando o recorrido | Resultado |
| --- | --- |
| `yarn lint` | Correcto. |
| `yarn typecheck` | Correcto. |
| `yarn build` | Correcto; generó las rutas de portada y caso. Next.js avisó que React 18 está deprecado en Next.js 16 y se retirará en Next.js 17. |
| Entrada directa al caso en español | HTTP 200; el HTML inicial tiene `lang="es"` y metadatos españoles. |
| Recorrido `/es` → caso → cambio a inglés | Correcto; la URL termina en `/en/case-studies/portfolio`, con `lang="en"` y enlace de contacto. |
| Anchos de 360, 768 y 1280 px | Sin desbordamiento horizontal en el caso local. |
| Teclado en la portada | Los primeros enlaces tienen foco visible; el orden incluye marca, selector de idioma y llamadas a la acción. |

La comprobación de Playwright fue sobre el servidor local de producción. No se añadió una dependencia de pruebas al proyecto.

## Rutas y metadatos públicos

Se consultó `https://samuelsantiesteban.vercel.app` el 9 de diciembre. Estos resultados corresponden a la versión que estaba desplegada antes de los cambios locales de redacción de este documento:

| Ruta | Resultado |
| --- | --- |
| `/` | HTTP 307 hacia `/es`. |
| `/es` y `/en` | HTTP 200; cada HTML inicial incluye el `lang`, título, descripción, canonical y alternates de su idioma. |
| `/es/casos/portafolio` y `/en/case-studies/portfolio` | HTTP 200; cada HTML inicial incluye el `lang`, título, descripción, canonical y alternates correctos. |
| `/fr` | HTTP 404. |
| Sitemap y `robots.txt` | El sitemap enumera las cuatro rutas canónicas con el dominio esperado; `robots.txt` permite rastreo y enlaza el sitemap. |

En el sitio público se inspeccionó el destino de LinkedIn, sin abrirlo ni enviar mensajes. El cambio local de copy del caso aún no está publicado.

## Navegación y estado de publicación

- En el sitio público se comprobó el cambio del caso inglés al español; en el cambio local se validó también el recorrido desde la portada hasta ambos casos.
- PR [#6](https://github.com/samueldsm/my-portfolio/pull/6) se integró en `develop` el 8 de diciembre. Su CI de lint, typecheck y build terminó correctamente y Vercel informó éxito para la vista previa.
- Las comprobaciones públicas confirman que el dominio sirve la versión bilingüe. Esta sesión no hizo push, merge ni despliegue.

## Límites y seguimiento

- Los resultados de CI y Vercel corresponden al PR integrado, no al copy local actualizado; este último sí pasó los comandos locales y la comprobación de navegador descritos arriba.
- No se ejecutó auditoría automatizada de contraste/accesibilidad, medición de rendimiento ni auditoría de avisos de dependencias.
- Esta validación usó React 18.3.1. `main` ya incluye React 19 (PR #10), así que el aviso de React 18 no aplica a esa rama.
- Falta recoger comentarios de lectores externos. Un segundo caso profesional requiere confirmar la autorización de su contenido y evidencia.
- La revisión visual automatizada se limitó a estructura accesible, foco y desbordamiento; no se hizo una evaluación humana con participantes.
