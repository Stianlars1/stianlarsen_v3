export const dbhost = {
  name: 'DBHost',
  url: 'https://dbhost.app/',
  summary: 'Managed PostgreSQL for developers and small teams.',
  tagline: 'Postgres without the side project.',
  logoAlt: 'DBHost logo on black',
  cardLabel: 'Managed Postgres',
  toolsIntro:
    'I built these tools for the Pro and Business plans. The web app and standard Postgres connections are free.',
  packages: [
    {
      title: '@dbhost-app/cli',
      description:
        'Manage databases, roles and backups from the terminal. Spin up temporary databases for CI.',
    },
    {
      title: '@dbhost-app/sdk',
      description: 'Check database status, connection pool usage and backup times from TypeScript.',
    },
    {
      title: '@dbhost-app/mcp',
      description:
        'Read operational metadata for one database through a local MCP server. No SQL, secrets or write access.',
    },
  ].map((item) => ({ ...item, url: `https://www.npmjs.com/package/${item.title}` })),
}
