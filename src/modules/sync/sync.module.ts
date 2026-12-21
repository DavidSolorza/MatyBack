import { Module } from '@nestjs/common';
import { AppointmentsModule } from '../appointments/appointments.module';
import { DailyRemindersModule } from '../daily-reminders/daily-reminders.module';
import { SchedulesModule } from '../schedules/schedules.module';
import { SyncUseCases } from './application/sync.use-cases';
import { SyncController } from './presentation/sync.controller';

@Module({
  imports: [SchedulesModule, DailyRemindersModule, AppointmentsModule],
  controllers: [SyncController],
  providers: [SyncUseCases],
})
export class SyncModule {}
