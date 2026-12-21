import { MedicationSchedule } from './schedule.entity';

export const SCHEDULE_REPOSITORY = Symbol('SCHEDULE_REPOSITORY');

export interface CreateScheduleInput {
  medicationId: string;
  timeOfDay: string;
  doseQuantity: number;
  daysOfWeek?: number[];
}

export interface UpdateScheduleInput {
  timeOfDay?: string;
  doseQuantity?: number;
  daysOfWeek?: number[];
  isActive?: boolean;
}

export interface ActiveScheduleWithMedication {
  scheduleId: string;
  medicationId: string;
  medicationName: string;
  dosageText: string;
  unitType: string;
  timeOfDay: string;
  doseQuantity: number;
  daysOfWeek: number[];
}

export interface IScheduleRepository {
  findByMedicationId(medicationId: string): Promise<MedicationSchedule[]>;
  findAllActiveWithMedication(): Promise<ActiveScheduleWithMedication[]>;
  create(input: CreateScheduleInput): Promise<MedicationSchedule>;
  update(id: string, input: UpdateScheduleInput): Promise<MedicationSchedule | null>;
}
