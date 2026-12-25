# Portafolio de Samuel Santiesteban

Portafolio bilingüe construido con Next.js, React y TypeScript. Incluye una presentación profesional, contacto público y un caso de estudio con rutas directas en español e inglés.

## Desarrollo local

Requisitos: Node.js 20.19 o superior y Yarn 1.22.22.

```bash
yarn install --frozen-lockfile
yarn dev
```

Abre `http://localhost:3000`. Otros comandos son `yarn lint`, `yarn typecheck` y `yarn build`. El comando `yarn start` sirve la compilación previa. `postbuild` genera el sitemap; consulta `next-sitemap.config.js` al configurar el dominio. No incluyas credenciales ni archivos de entorno locales en el repositorio.

## Estructura

- `src/app`: página, layout, proveedores y estilos globales.
- `src/components/modules/Home`: secciones y datos de experiencia y proyectos.
- `src/components/common` y `src/components/ui`: componentes compartidos y navegación.
- `public`: recursos estáticos y archivos de sitemap.

## Plan y trabajo con agentes

- [Plan de evolución](docs/PLAN-PORTAFOLIO.md).
- [Instrucciones para agentes](AGENTS.md).

El plan distingue entregas ya construidas de ampliaciones futuras. El contenido profesional debe basarse en información confirmada y autorizada para publicar.
