export interface DailyReminder {
  id: string;
  title: string;
  message: string;
  timeOfDay: string;
  isActive: boolean;
  createdAt: Date;
}
