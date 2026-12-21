import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { DailyReminder } from '../domain/daily-reminder.entity';
import {
  CreateDailyReminderInput,
  DAILY_REMINDER_REPOSITORY,
  IDailyReminderRepository,
  UpdateDailyReminderInput,
} from '../domain/daily-reminder.repository';

@Injectable()
export class DailyReminderUseCases {
  constructor(
    @Inject(DAILY_REMINDER_REPOSITORY)
    private readonly repo: IDailyReminderRepository,
  ) {}

  list(): Promise<DailyReminder[]> {
    return this.repo.findAllActive();
  }

  create(input: CreateDailyReminderInput): Promise<DailyReminder> {
    return this.repo.create(input);
  }

  async update(id: string, input: UpdateDailyReminderInput): Promise<DailyReminder> {
    const updated = await this.repo.update(id, input);
    if (!updated) {
      throw new NotFoundException({
        code: 'DAILY_REMINDER_NOT_FOUND',
        message: 'El recordatorio diario solicitado no existe.',
      });
    }
    return updated;
  }
}
