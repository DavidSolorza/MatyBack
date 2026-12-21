import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import {
  IMedicationRepository,
  MEDICATION_REPOSITORY,
} from '../../medications/domain/medication.repository';
import { MedicationSchedule } from '../domain/schedule.entity';
import {
  CreateScheduleInput,
  IScheduleRepository,
  SCHEDULE_REPOSITORY,
  UpdateScheduleInput,
} from '../domain/schedule.repository';

@Injectable()
export class ScheduleUseCases {
  constructor(
    @Inject(SCHEDULE_REPOSITORY)
    private readonly scheduleRepo: IScheduleRepository,
    @Inject(MEDICATION_REPOSITORY)
    private readonly medicationRepo: IMedicationRepository,
  ) {}

  async createForMedication(input: CreateScheduleInput): Promise<MedicationSchedule> {
    const medication = await this.medicationRepo.findById(input.medicationId);
    if (!medication || !medication.isActive) {
      throw new NotFoundException({
        code: 'MEDICATION_NOT_FOUND',
        message: 'No se encontró el medicamento activo para asignar el horario.',
      });
    }
    return this.scheduleRepo.create(input);
  }

  async listByMedication(medicationId: string): Promise<MedicationSchedule[]> {
    return this.scheduleRepo.findByMedicationId(medicationId);
  }

  async update(id: string, input: UpdateScheduleInput): Promise<MedicationSchedule> {
    const updated = await this.scheduleRepo.update(id, input);
    if (!updated) {
      throw new NotFoundException({
        code: 'SCHEDULE_NOT_FOUND',
        message: 'El horario solicitado no existe.',
      });
    }
    return updated;
  }
}
