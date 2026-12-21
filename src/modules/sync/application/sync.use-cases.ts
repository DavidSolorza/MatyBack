import { Inject, Injectable } from '@nestjs/common';
import {
  APPOINTMENT_REPOSITORY,
  IAppointmentRepository,
} from '../../appointments/domain/appointment.repository';
import {
  DAILY_REMINDER_REPOSITORY,
  IDailyReminderRepository,
} from '../../daily-reminders/domain/daily-reminder.repository';
import {
  IScheduleRepository,
  SCHEDULE_REPOSITORY,
} from '../../schedules/domain/schedule.repository';

@Injectable()
export class SyncUseCases {
  constructor(
    @Inject(SCHEDULE_REPOSITORY)
    private readonly scheduleRepo: IScheduleRepository,
    @Inject(DAILY_REMINDER_REPOSITORY)
    private readonly reminderRepo: IDailyReminderRepository,
    @Inject(APPOINTMENT_REPOSITORY)
    private readonly appointmentRepo: IAppointmentRepository,
  ) {}

  async getAbuelaSyncPayload(referenceDate = new Date()) {
    const [schedules, dailyReminders, todayAppointments] = await Promise.all([
      this.scheduleRepo.findAllActiveWithMedication(),
      this.reminderRepo.findAllActive(),
      this.appointmentRepo.findTodayPending(referenceDate),
    ]);

    return {
      syncedAt: referenceDate.toISOString(),
      schedules,
      dailyReminders,
      todayAppointments,
    };
  }
}
