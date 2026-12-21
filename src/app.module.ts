import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { validateEnv } from './common/config/env.validation';
import { buildTypeOrmConfig } from './database/typeorm.config';
import { AppointmentsModule } from './modules/appointments/appointments.module';
import { DailyRemindersModule } from './modules/daily-reminders/daily-reminders.module';
import { DocumentsModule } from './modules/documents/documents.module';
import { DoseLogsModule } from './modules/dose-logs/dose-logs.module';
import { MedicationsModule } from './modules/medications/medications.module';
import { NotesModule } from './modules/notes/notes.module';
import { SchedulesModule } from './modules/schedules/schedules.module';
import { SyncModule } from './modules/sync/sync.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, validate: validateEnv }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: buildTypeOrmConfig,
    }),
    MedicationsModule,
    SchedulesModule,
    DoseLogsModule,
    DocumentsModule,
    AppointmentsModule,
    DailyRemindersModule,
    NotesModule,
    SyncModule,
  ],
})
export class AppModule {}
