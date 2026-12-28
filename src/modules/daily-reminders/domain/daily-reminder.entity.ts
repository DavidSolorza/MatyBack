export interface DailyReminder {
  id: string;
  title: string;
  message: string;
  timeOfDay: string;
  reminderDate: string | null;
  isActive: boolean;
  createdAt: Date;
}
