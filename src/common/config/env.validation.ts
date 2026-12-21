export interface EnvConfig {
  PORT: number;
  NODE_ENV: string;
  DB_HOST: string;
  DB_PORT: number;
  DB_USERNAME: string;
  DB_PASSWORD: string;
  DB_NAME: string;
  DB_SYNCHRONIZE: boolean;
  UPLOADS_DIR: string;
  MAX_PNG_SIZE_BYTES: number;
}

export function validateEnv(config: Record<string, unknown>): EnvConfig {
  const port = Number(config.PORT ?? 3000);
  const dbPort = Number(config.DB_PORT ?? 5432);
  const maxPng = Number(config.MAX_PNG_SIZE_BYTES ?? 5242880);

  if (Number.isNaN(port) || port <= 0) {
    throw new Error('PORT debe ser un número positivo.');
  }

  return {
    PORT: port,
    NODE_ENV: String(config.NODE_ENV ?? 'development'),
    DB_HOST: String(config.DB_HOST ?? 'localhost'),
    DB_PORT: Number.isNaN(dbPort) ? 5432 : dbPort,
    DB_USERNAME: String(config.DB_USERNAME ?? 'postgres'),
    DB_PASSWORD: String(config.DB_PASSWORD ?? 'postgres'),
    DB_NAME: String(config.DB_NAME ?? 'monitoreo_maty'),
    DB_SYNCHRONIZE: String(config.DB_SYNCHRONIZE ?? 'false') === 'true',
    UPLOADS_DIR: String(config.UPLOADS_DIR ?? './uploads'),
    MAX_PNG_SIZE_BYTES: Number.isNaN(maxPng) ? 5242880 : maxPng,
  };
}
