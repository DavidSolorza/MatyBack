export const APPOINTMENT_TYPES = ['CITA_MEDICA', 'RECLAMO_MEDICAMENTO'] as const;
export type AppointmentType = (typeof APPOINTMENT_TYPES)[number];

export const APPOINTMENT_STATUSES = ['PENDING', 'DONE', 'CANCELLED'] as const;
export type AppointmentStatus = (typeof APPOINTMENT_STATUSES)[number];

export interface Appointment {
  id: string;
  type: AppointmentType;
  title: string;
  scheduledAt: Date;
  location: string;
  notes: string;
  status: AppointmentStatus;
  createdAt: Date;
}
