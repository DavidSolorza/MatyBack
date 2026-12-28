import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { DailyReminder } from '../domain/daily-reminder.entity';
import {
  CreateDailyReminderInput,
  DAILY_REMINDER_REPOSITORY,
  DailyReminderFilter,
  IDailyReminderRepository,
  UpdateDailyReminderInput,
} from '../domain/daily-reminder.repository';

@Injectable()
export class DailyReminderUseCases {
  constructor(
    @Inject(DAILY_REMINDER_REPOSITORY)
    private readonly repo: IDailyReminderRepository,
  ) {}

  list(filter?: DailyReminderFilter): Promise<DailyReminder[]> {
    return this.repo.findAllActive(filter);
  }

  create(input: CreateDailyReminderInput): Promise<DailyReminder> {
    const normalizedDate =
      input.reminderDate !== undefined && input.reminderDate !== null
        ? input.reminderDate.slice(0, 10)
        : input.reminderDate;
    return this.repo.create({ ...input, reminderDate: normalizedDate });
  }

  async update(id: string, input: UpdateDailyReminderInput): Promise<DailyReminder> {
    const normalizedDate =
      input.reminderDate !== undefined && input.reminderDate !== null
        ? input.reminderDate.slice(0, 10)
        : input.reminderDate;
    const updated = await this.repo.update(id, {
      ...input,
      ...(input.reminderDate !== undefined ? { reminderDate: normalizedDate } : {}),
    });
    if (!updated) {
      throw new NotFoundException({
        code: 'DAILY_REMINDER_NOT_FOUND',
        message: 'El recordatorio diario solicitado no existe.',
      });
    }
    return updated;
  }
}
