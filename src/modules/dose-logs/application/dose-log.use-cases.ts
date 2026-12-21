import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { AppRole } from '../../../common/types/app-role.type';
import { DoseLog, DoseStatus } from '../domain/dose-log.entity';
import { DOSE_LOG_REPOSITORY, IDoseLogRepository } from '../domain/dose-log.repository';

export interface RegisterDoseCommand {
  medicationId: string;
  scheduleId?: string | null;
  recordedByRole: AppRole;
  takenAt?: Date;
  quantityTaken: number;
  status: DoseStatus;
  notes?: string;
}

@Injectable()
export class DoseLogUseCases {
  constructor(
    @Inject(DOSE_LOG_REPOSITORY)
    private readonly doseLogRepo: IDoseLogRepository,
  ) {}

  async register(command: RegisterDoseCommand): Promise<DoseLog> {
    if (command.status === 'TAKEN' && command.quantityTaken <= 0) {
      throw new BadRequestException({
        code: 'INVALID_QUANTITY',
        message: 'La cantidad tomada debe ser mayor a cero cuando el estado es TAKEN.',
      });
    }
    return this.doseLogRepo.registerInTransaction(command);
  }

  async history(from?: string, to?: string): Promise<DoseLog[]> {
    return this.doseLogRepo.findByDateRange({
      from: from ? new Date(from) : undefined,
      to: to ? new Date(to) : undefined,
    });
  }
}
