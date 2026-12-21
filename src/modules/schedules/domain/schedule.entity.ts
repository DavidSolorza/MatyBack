export interface MedicationSchedule {
  id: string;
  medicationId: string;
  timeOfDay: string;
  doseQuantity: number;
  daysOfWeek: number[];
  isActive: boolean;
  createdAt: Date;
}
