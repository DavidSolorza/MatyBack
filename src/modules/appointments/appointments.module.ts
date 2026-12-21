import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppointmentUseCases } from './application/appointment.use-cases';
import { APPOINTMENT_REPOSITORY } from './domain/appointment.repository';
import { AppointmentOrmEntity } from './infrastructure/appointment.orm-entity';
import { AppointmentTypeOrmRepository } from './infrastructure/appointment.typeorm-repository';
import { AppointmentController } from './presentation/appointment.controller';

@Module({
  imports: [TypeOrmModule.forFeature([AppointmentOrmEntity])],
  controllers: [AppointmentController],
  providers: [
    AppointmentUseCases,
    {
      provide: APPOINTMENT_REPOSITORY,
      useClass: AppointmentTypeOrmRepository,
    },
  ],
  exports: [APPOINTMENT_REPOSITORY],
})
export class AppointmentsModule {}
