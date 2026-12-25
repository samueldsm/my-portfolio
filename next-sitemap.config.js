/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL || 'samuelsantiesteban.vercel.app'}`,
  exclude: ['/es/case-studies/portfolio', '/en/casos/portafolio', '/og/*'],
  // Sin lastmod: la fecha de compilación no indica cuándo cambió cada página.
  autoLastmod: false,
  generateRobotsTxt: true
}
