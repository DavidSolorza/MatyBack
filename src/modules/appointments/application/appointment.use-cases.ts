import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Appointment } from '../domain/appointment.entity';
import {
  APPOINTMENT_REPOSITORY,
  CreateAppointmentInput,
  IAppointmentRepository,
  UpdateAppointmentInput,
} from '../domain/appointment.repository';

@Injectable()
export class AppointmentUseCases {
  constructor(
    @Inject(APPOINTMENT_REPOSITORY)
    private readonly repo: IAppointmentRepository,
  ) {}

  list(): Promise<Appointment[]> {
    return this.repo.findAll();
  }

  create(input: CreateAppointmentInput): Promise<Appointment> {
    return this.repo.create(input);
  }

  async update(id: string, input: UpdateAppointmentInput): Promise<Appointment> {
    const updated = await this.repo.update(id, input);
    if (!updated) {
      throw new NotFoundException({
        code: 'APPOINTMENT_NOT_FOUND',
        message: 'La cita o reclamo solicitado no existe.',
      });
    }
    return updated;
  }
}
