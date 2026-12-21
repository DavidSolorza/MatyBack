export type TrafficLightStatus = 'VERDE' | 'AMARILLO' | 'ROJO';

export interface Medication {
  id: string;
  name: string;
  dosageText: string;
  stockCurrent: number;
  stockMinAlert: number;
  unitType: string;
  isActive: boolean;
  notes: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface MedicationWithStockStatus extends Medication {
  daysRemaining: number | null;
  trafficLight: TrafficLightStatus;
}

export function calculateStockStatus(
  stockCurrent: number,
  stockMinAlert: number,
  dailyDoseTotal: number,
): { daysRemaining: number | null; trafficLight: TrafficLightStatus } {
  const daysRemaining =
    dailyDoseTotal > 0 ? Math.floor(stockCurrent / dailyDoseTotal) : null;

  if (stockCurrent <= stockMinAlert || (daysRemaining !== null && daysRemaining <= 3)) {
    return { daysRemaining, trafficLight: 'ROJO' };
  }

  if (stockCurrent <= stockMinAlert * 2 || (daysRemaining !== null && daysRemaining <= 7)) {
    return { daysRemaining, trafficLight: 'AMARILLO' };
  }

  return { daysRemaining, trafficLight: 'VERDE' };
}
