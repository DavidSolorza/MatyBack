import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DailyReminderUseCases } from './application/daily-reminder.use-cases';
import { DAILY_REMINDER_REPOSITORY } from './domain/daily-reminder.repository';
import { DailyReminderOrmEntity } from './infrastructure/daily-reminder.orm-entity';
import { DailyReminderTypeOrmRepository } from './infrastructure/daily-reminder.typeorm-repository';
import { DailyReminderController } from './presentation/daily-reminder.controller';

@Module({
  imports: [TypeOrmModule.forFeature([DailyReminderOrmEntity])],
  controllers: [DailyReminderController],
  providers: [
    DailyReminderUseCases,
    {
      provide: DAILY_REMINDER_REPOSITORY,
      useClass: DailyReminderTypeOrmRepository,
    },
  ],
  exports: [DAILY_REMINDER_REPOSITORY],
})
export class DailyRemindersModule {}
