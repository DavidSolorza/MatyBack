import { DailyReminder } from './daily-reminder.entity';

export const DAILY_REMINDER_REPOSITORY = Symbol('DAILY_REMINDER_REPOSITORY');

export interface CreateDailyReminderInput {
  title: string;
  message: string;
  timeOfDay: string;
}

export interface UpdateDailyReminderInput {
  title?: string;
  message?: string;
  timeOfDay?: string;
  isActive?: boolean;
}

export interface IDailyReminderRepository {
  findAllActive(): Promise<DailyReminder[]>;
  create(input: CreateDailyReminderInput): Promise<DailyReminder>;
  update(id: string, input: UpdateDailyReminderInput): Promise<DailyReminder | null>;
}
