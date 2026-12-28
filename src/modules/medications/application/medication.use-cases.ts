import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import {
  calculateStockStatus,
  Medication,
  MedicationWithStockStatus,
} from '../domain/medication.entity';
import {
  CreateMedicationInput,
  IMedicationRepository,
  MEDICATION_REPOSITORY,
  UpdateMedicationInput,
} from '../domain/medication.repository';

@Injectable()
export class MedicationUseCases {
  constructor(
    @Inject(MEDICATION_REPOSITORY)
    private readonly medicationRepo: IMedicationRepository,
  ) {}

  async listWithStockStatus(): Promise<MedicationWithStockStatus[]> {
    const items = await this.medicationRepo.findAllActiveWithSchedules();
    return items.map(({ medication, schedules }) => {
      const dailyDoseTotal =
        medication.trackingMode === 'CONTAINER_ONLY'
          ? 0
          : schedules
              .filter((s) => s.isActive)
              .reduce((acc, s) => {
                const perDose =
                  medication.trackingMode === 'INSULIN_PEN'
                    ? s.doseQuantity + medication.primingUnits
                    : s.doseQuantity;
                return acc + perDose * (s.daysOfWeek.length / 7);
              }, 0);

      const status = calculateStockStatus(
        medication.stockCurrent,
        medication.stockMinAlert,
        dailyDoseTotal,
      );

      return { ...medication, ...status };
    });
  }

  async create(input: CreateMedicationInput): Promise<Medication> {
    return this.medicationRepo.create(input);
  }

  async update(id: string, input: UpdateMedicationInput): Promise<Medication> {
    const updated = await this.medicationRepo.update(id, input);
    if (!updated) {
      throw new NotFoundException({
        code: 'MEDICATION_NOT_FOUND',
        message: 'El medicamento solicitado no existe.',
      });
    }
    return updated;
  }

  async remove(id: string): Promise<{ deleted: true }> {
    const deleted = await this.medicationRepo.softDelete(id);
    if (!deleted) {
      throw new NotFoundException({
        code: 'MEDICATION_NOT_FOUND',
        message: 'El medicamento solicitado no existe.',
      });
    }
    return { deleted: true };
  }
}
