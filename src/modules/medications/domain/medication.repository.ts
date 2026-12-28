import { Medication, TrackingMode } from './medication.entity';

export const MEDICATION_REPOSITORY = Symbol('MEDICATION_REPOSITORY');

export interface MedicationScheduleSummary {
  doseQuantity: number;
  daysOfWeek: number[];
  isActive: boolean;
}

export interface MedicationWithSchedules {
  medication: Medication;
  schedules: MedicationScheduleSummary[];
}

export interface CreateMedicationInput {
  name: string;
  dosageText?: string;
  stockCurrent: number;
  stockMinAlert: number;
  unitType: string;
  trackingMode?: TrackingMode;
  containerCapacity?: number | null;
  primingUnits?: number;
  inUseMaxDays?: number | null;
  openedAt?: string | Date | null;
  notes?: string;
}

export interface UpdateMedicationInput {
  name?: string;
  dosageText?: string;
  stockCurrent?: number;
  stockMinAlert?: number;
  unitType?: string;
  trackingMode?: TrackingMode;
  containerCapacity?: number | null;
  primingUnits?: number;
  inUseMaxDays?: number | null;
  openedAt?: string | Date | null;
  isActive?: boolean;
  notes?: string;
}

export interface IMedicationRepository {
  findAllActiveWithSchedules(): Promise<MedicationWithSchedules[]>;
  findById(id: string): Promise<Medication | null>;
  create(input: CreateMedicationInput): Promise<Medication>;
  update(id: string, input: UpdateMedicationInput): Promise<Medication | null>;
  softDelete(id: string): Promise<boolean>;
}
