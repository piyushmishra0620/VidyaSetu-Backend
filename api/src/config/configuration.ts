export default () => ({
  nodeEnv: process.env.NODE_ENV ?? 'development',
  app: {
    name: process.env.API_NAME ?? 'VidyaSetu API',
    port: Number.parseInt(process.env.PORT ?? '3000', 10),
    version: process.env.API_VERSION ?? '1',
  },
  logging: {
    level: process.env.LOG_LEVEL ?? 'info',
  },
  cors: {
    origins: (process.env.CORS_ORIGINS ?? '')
      .split(',')
      .map((origin) => origin.trim())
      .filter(Boolean),
  },
  swagger: {
    enabled:
      process.env.SWAGGER_ENABLED !== undefined
        ? process.env.SWAGGER_ENABLED.toLowerCase() === 'true'
        : (process.env.NODE_ENV ?? 'development') !== 'production',
    path: process.env.SWAGGER_PATH ?? 'docs',
  },
  database: {
    url: process.env.DATABASE_URL,
  },
  redis: {
    url: process.env.REDIS_URL,
  },
  jwt: {
    accessSecret: process.env.JWT_ACCESS_SECRET,
    refreshSecret: process.env.JWT_REFRESH_SECRET,
  },
});