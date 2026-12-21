import {
  Appointment,
  AppointmentStatus,
  AppointmentType,
} from './appointment.entity';

export const APPOINTMENT_REPOSITORY = Symbol('APPOINTMENT_REPOSITORY');

export interface CreateAppointmentInput {
  type: AppointmentType;
  title: string;
  scheduledAt: Date;
  location?: string;
  notes?: string;
}

export interface UpdateAppointmentInput {
  type?: AppointmentType;
  title?: string;
  scheduledAt?: Date;
  location?: string;
  notes?: string;
  status?: AppointmentStatus;
}

export interface IAppointmentRepository {
  findAll(): Promise<Appointment[]>;
  findTodayPending(date: Date): Promise<Appointment[]>;
  create(input: CreateAppointmentInput): Promise<Appointment>;
  update(id: string, input: UpdateAppointmentInput): Promise<Appointment | null>;
}
