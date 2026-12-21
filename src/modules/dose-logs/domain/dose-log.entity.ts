export type DoseStatus = 'TAKEN' | 'SKIPPED';

export interface DoseLog {
  id: string;
  medicationId: string;
  scheduleId: string | null;
  recordedByRole: 'CUIDADORA' | 'ABUELA';
  takenAt: Date;
  quantityTaken: number;
  status: DoseStatus;
  notes: string;
  createdAt: Date;
}

export function validateStockDeduction(
  status: DoseStatus,
  currentStock: number,
  quantityTaken: number,
): number {
  if (status === 'SKIPPED') {
    return currentStock;
  }
  const nextStock = currentStock - quantityTaken;
  if (nextStock < 0) {
    throw new Error('INSUFFICIENT_STOCK');
  }
  return nextStock;
}
