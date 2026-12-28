import { DailyReminder } from './daily-reminder.entity';

export const DAILY_REMINDER_REPOSITORY = Symbol('DAILY_REMINDER_REPOSITORY');

export interface DailyReminderFilter {
  date?: string;
  from?: string;
  to?: string;
}

export interface CreateDailyReminderInput {
  title: string;
  message: string;
  timeOfDay: string;
  reminderDate?: string | null;
}

export interface UpdateDailyReminderInput {
  title?: string;
  message?: string;
  timeOfDay?: string;
  reminderDate?: string | null;
  isActive?: boolean;
}

export interface IDailyReminderRepository {
  findAllActive(filter?: DailyReminderFilter): Promise<DailyReminder[]>;
  create(input: CreateDailyReminderInput): Promise<DailyReminder>;
  update(id: string, input: UpdateDailyReminderInput): Promise<DailyReminder | null>;
}
