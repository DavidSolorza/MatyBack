import { DoseLog, DoseStatus } from './dose-log.entity';
import { AppRole } from '../../../common/types/app-role.type';

export const DOSE_LOG_REPOSITORY = Symbol('DOSE_LOG_REPOSITORY');

export interface RegisterDoseInput {
  medicationId: string;
  scheduleId?: string | null;
  recordedByRole: AppRole;
  takenAt?: Date;
  quantityTaken: number;
  status: DoseStatus;
  notes?: string;
}

export interface DoseLogFilter {
  from?: Date;
  to?: Date;
}

export interface IDoseLogRepository {
  registerInTransaction(input: RegisterDoseInput): Promise<DoseLog>;
  findByDateRange(filter: DoseLogFilter): Promise<DoseLog[]>;
}
