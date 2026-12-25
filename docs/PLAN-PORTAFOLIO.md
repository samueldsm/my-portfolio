# Plan de evolución del portafolio de Samuel Santiesteban

**Primer hito: un enlace que Samuel pueda enviar en una candidatura.** Al abrirlo, una persona debe entender qué aplicaciones construye, encontrar un ejemplo de su contribución y saber cómo contactarlo. La entrega comprende la portada, un caso con URL propia y el contacto, en español e inglés.

Estado revisado el 9 de diciembre de 2026. La primera versión está desplegada y sus recorridos principales se comprobaron en las URL públicas. Samuel confirmó el texto profesional, el contacto y los datos de experiencia. La redacción ampliada del caso y la documentación de esta revisión están actualizadas en el espacio de trabajo, pero no se han desplegado.

## A quién va dirigido

Samuel es ingeniero informático y desarrollador frontend. Construye y mantiene aplicaciones y tiendas en línea, integra servicios y colabora con Producto, Diseño, Backend y QA. Busca oportunidades remotas en España, Estados Unidos y Latinoamérica, tanto en equipos de desarrollo como en proyectos freelance. Sus decisiones técnicas y su trabajo con agentes pueden mostrar su evolución hacia arquitectura.

Borrador de titular para la portada:

| Español | English |
| --- | --- |
| Desarrollo frontend para aplicaciones y comercio electrónico | Frontend development for web applications and e-commerce |
| Construyo aplicaciones y tiendas con React, Next.js y TypeScript. Integro servicios y trabajo con Producto, Diseño, Backend y QA para llevar los cambios a producción. | I build applications and online stores with React, Next.js, and TypeScript. I integrate services and work with product, design, backend, and QA teams to ship changes. |

Samuel confirmó para publicación el posicionamiento actual, LinkedIn como canal de contacto y el cargo, periodo y empresa que aparecen en la portada. Puede añadir un CV cuando tenga una versión actualizada.

## Primera entrega

| Orden | Trabajo | Estado | Criterio de aceptación |
| --- | --- | --- | --- |
| 1. Portada y contacto | Presentación actual, caso destacado y LinkedIn visible en ambos idiomas. | Desplegado y comprobado en las rutas públicas; copy y datos confirmados por Samuel. | Desde cada portada se entiende la especialidad y se llega directamente al caso y a LinkedIn. |
| 2. Un caso compartible | Caso propio sobre compartir el portafolio en el idioma esperado. | Rutas bilingües desplegadas. Se amplió la explicación de contribución, alternativa y evidencia; esos cambios están validados localmente, no desplegados. | El caso expone problema, contribución, alternativa, decisión y evidencia inspeccionable; el contacto está disponible. |
| 3. Comprobación y entrega | Revisar acceso directo, recorrido, idioma, teclado y tamaños de pantalla; registrar resultados. | Rutas públicas comprobadas y cambios locales compilados y probados en navegador. La verificación detallada está en [VALIDACION-PRIMERA-ENTREGA.md](./VALIDACION-PRIMERA-ENTREGA.md). No se publicó esta actualización. | Las dos versiones funcionan en móvil y escritorio, conservan el idioma al abrirse directamente y permiten llegar al contacto. La versión pública debe comprobarse de nuevo tras cualquier despliegue autorizado. |

**Caso elegido para el primer hito: idioma en la URL.** Se usa una decisión del propio portafolio, sin exponer material de clientes. La alternativa de recordar o inferir el idioma en el navegador no garantiza qué verá alguien que abra el enlace desde otra sesión o dispositivo; las rutas explícitas conservan la versión elegida en el propio enlace. Las pruebas y limitaciones están registradas en [VALIDACION-PRIMERA-ENTREGA.md](./VALIDACION-PRIMERA-ENTREGA.md).

Un segundo caso puede centrarse en una integración que Samuel quiera volver a hacer. Se publicará únicamente material autorizado, incluidas capturas, marcas y detalles que pudieran identificar a un cliente. La propuesta interna de IA se describiría como propuesta si se obtiene permiso para compartirla. Se pueden explicar decisiones y resultados observables aunque no haya métricas publicables. Si interviene un agente, el relato puede incluir la tarea que recibió, qué revisó o corrigió Samuel y qué prueba respaldó la decisión.

## Calidad y trabajo con agentes desde el primer cambio

La revisión inicial del 24 de noviembre encontró una portada antigua. Desde entonces, el PR [#6](https://github.com/samueldsm/my-portfolio/pull/6) se integró en `develop` y la URL pública ya sirve la presentación bilingüe y el caso. El 9 de diciembre se comprobaron las rutas públicas, sus metadatos y el sitemap; además, los cambios locales del caso pasaron las comprobaciones del proyecto y una prueba de navegador. La versión local actualizada todavía no se ha desplegado. [Portafolio publicado](https://samuelsantiesteban.vercel.app/)

- **Navegación.** Comprobados los cuatro destinos canónicos en ambos idiomas, el cambio de idioma, el enlace de contacto, el `lang` inicial, foco visible y ausencia de desbordamiento horizontal en 360, 768 y 1280 px. La comprobación no envió mensajes ni ejecutó una auditoría automatizada de contraste. Ver el entorno y los resultados en [VALIDACION-PRIMERA-ENTREGA.md](./VALIDACION-PRIMERA-ENTREGA.md). [Trazas de Playwright](https://playwright.dev/docs/trace-viewer)
- **Instalación reproducible.** `yarn.lock` está versionado y CI instala con `yarn install --frozen-lockfile`. `package.json` exige Node.js 20.19 o superior y fija Yarn 1.22.22; README documenta esos requisitos y los comandos de comprobación. El clon limpio no se volvió a probar en esta sesión. [README](../README.md) · [Reglas de Git](../.gitignore)
- **Migración acotada.** El proyecto usa Next.js 16.5.1, actualmente en Active LTS, y Node.js 20.20.0 en esta validación. El PR integrado pasó CI y la vista previa de Vercel. React 18.3.1 compila y satisface el rango de pares de NextUI, aunque Next.js 16 avisa que React 18 quedará sin soporte en Next.js 17; planificar la actualización a React 19 antes de ese salto. No se ejecutó una auditoría de avisos de dependencias. El sitemap público contiene únicamente las cuatro URL canónicas y usa el dominio esperado. [Scripts del proyecto](../package.json) · [Soporte de Next.js](https://nextjs.org/support-policy) · [Guía de actualización](https://nextjs.org/docs/app/guides/upgrading/version-16)
- **Instrucciones del repositorio.** README enlaza el plan y la guía de agentes; se respetaron las reglas de privacidad y CodeGraph. No se creó índice porque `.codegraph/` no existe. Aplicar ODD de forma proporcional: para una decisión importante guardar la alternativa, el cambio y su evidencia. [AGENTS.md](../AGENTS.md) · [Guía de Gentle AI](https://github.com/Gentleman-Programming/gentle-ai/blob/main/docs/usage.md)

## Comprobar si ayuda a conseguir oportunidades

Con la primera versión lista, Samuel puede compartirla con alguien que contrate y con alguien que desarrolle. Tras unos 30 segundos de lectura, preguntar «¿Para qué trabajo me considerarías?», «¿Qué hice yo en el proyecto?» y «¿Dónde me contactarías?». Anotar dónde buscaron y qué faltó. Si cuesta identificar la contribución, mejorar el caso. Si cuesta contactar, corregir ese recorrido. Las preguntas que se repitan en candidaturas servirán para elegir el siguiente trabajo.

## Qué añadir después

| Si ocurre esto… | Siguiente inversión |
| --- | --- |
| Un equipo o cliente pide otro ejemplo de integraciones o de colaboración. | Añadir un segundo caso autorizado, con evidencia de la contribución personal de Samuel. |
| Samuel quiere optar a proyectos de herramientas para desarrolladores y le interesa mantener una demo abierta. | Probar el laboratorio defensivo con un proyecto propio, un aviso de dependencia conocido y fechado, una propuesta de actualización revisable y pruebas. Mantener el código analizado local y comprobar red, telemetría y modelo antes de prometer privacidad. Algunas consultas, como `npm audit`, envían metadatos de paquetes al registro. Evaluar un repositorio independiente y licencia MIT o Apache 2.0 cuando haya un ejemplo que otra persona pueda clonar y ejecutar. [Documentación de npm](https://docs.npmjs.com/cli/v11/commands/npm-audit/#audit-endpoints) |
| Los visitantes hacen preguntas recurrentes que siguen costando de resolver al leer el sitio. | Probar un asistente sobre contenido público revisado, con referencias y una respuesta explícita cuando falte evidencia. Evaluar exactitud en ambos idiomas, privacidad, latencia y costo. Mantener las credenciales de administración de GitHub fuera del asistente y fijar un límite de gasto antes de publicarlo. |
| Una decisión o flujo resulta difícil de entender con texto y capturas. | Prototipar una ilustración propia o una secuencia breve en Figma. Comparar su claridad con el caso actual y ofrecer una versión con movimiento reducido. |
| El mantenimiento de varios proyectos genera tareas repetidas. | Automatizar una tarea concreta de GitHub con permisos por repositorio, comprobaciones y cambios revisables en PR. Verificar el acceso a los repositorios elegidos antes de diseñar la integración. |

## Próxima sesión de trabajo

1. Pedir a una persona de contratación y a una de desarrollo que revisen el enlace y responder las tres preguntas de evaluación de este plan.
2. Desplegar la actualización local del caso solo después de autorizar la publicación; luego repetir las comprobaciones públicas.
3. Elegir un segundo caso profesional únicamente cuando su contenido y evidencia estén autorizados.

Las **4–6 horas semanales** son una hipótesis de planificación. La disponibilidad y el presupuesto están pendientes de definir. El primer hito se considera listo por sus criterios de aceptación. Los experimentos posteriores se estimarán cuando Samuel elija uno y conozca el esfuerzo real de la primera entrega.
