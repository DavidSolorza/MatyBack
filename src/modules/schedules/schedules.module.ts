import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MedicationsModule } from '../medications/medications.module';
import { ScheduleUseCases } from './application/schedule.use-cases';
import { SCHEDULE_REPOSITORY } from './domain/schedule.repository';
import { MedicationScheduleOrmEntity } from './infrastructure/schedule.orm-entity';
import { ScheduleTypeOrmRepository } from './infrastructure/schedule.typeorm-repository';
import { ScheduleController } from './presentation/schedule.controller';

@Module({
  imports: [TypeOrmModule.forFeature([MedicationScheduleOrmEntity]), MedicationsModule],
  controllers: [ScheduleController],
  providers: [
    ScheduleUseCases,
    {
      provide: SCHEDULE_REPOSITORY,
      useClass: ScheduleTypeOrmRepository,
    },
  ],
  exports: [SCHEDULE_REPOSITORY],
})
export class SchedulesModule {}
