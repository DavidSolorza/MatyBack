import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export function buildTypeOrmConfig(config: ConfigService): TypeOrmModuleOptions {
  return {
    type: 'postgres',
    host: config.get<string>('DB_HOST', 'localhost'),
    port: config.get<number>('DB_PORT', 5432),
    username: config.get<string>('DB_USERNAME', 'postgres'),
    password: config.get<string>('DB_PASSWORD', 'postgres'),
    database: config.get<string>('DB_NAME', 'monitoreo_maty'),
    autoLoadEntities: true,
    synchronize: config.get<boolean>('DB_SYNCHRONIZE', false),
    migrationsRun: true,
    migrations: [__dirname + '/migrations/*{.ts,.js}'],
  };
}
