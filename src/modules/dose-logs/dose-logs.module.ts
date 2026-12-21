import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DoseLogUseCases } from './application/dose-log.use-cases';
import { DOSE_LOG_REPOSITORY } from './domain/dose-log.repository';
import { DoseLogOrmEntity } from './infrastructure/dose-log.orm-entity';
import { DoseLogTypeOrmRepository } from './infrastructure/dose-log.typeorm-repository';
import { DoseLogController } from './presentation/dose-log.controller';

@Module({
  imports: [TypeOrmModule.forFeature([DoseLogOrmEntity])],
  controllers: [DoseLogController],
  providers: [
    DoseLogUseCases,
    {
      provide: DOSE_LOG_REPOSITORY,
      useClass: DoseLogTypeOrmRepository,
    },
  ],
})
export class DoseLogsModule {}
