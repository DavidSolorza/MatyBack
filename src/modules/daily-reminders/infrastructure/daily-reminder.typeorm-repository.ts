import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DailyReminder } from '../domain/daily-reminder.entity';
import {
  CreateDailyReminderInput,
  IDailyReminderRepository,
  UpdateDailyReminderInput,
} from '../domain/daily-reminder.repository';
import { DailyReminderOrmEntity } from './daily-reminder.orm-entity';

@Injectable()
export class DailyReminderTypeOrmRepository implements IDailyReminderRepository {
  constructor(
    @InjectRepository(DailyReminderOrmEntity)
    private readonly repo: Repository<DailyReminderOrmEntity>,
  ) {}

  async findAllActive(): Promise<DailyReminder[]> {
    const rows = await this.repo.find({
      where: { isActive: true },
      order: { timeOfDay: 'ASC' },
    });
    return rows.map((r) => this.toDomain(r));
  }

  async create(input: CreateDailyReminderInput): Promise<DailyReminder> {
    const entity = this.repo.create({
      title: input.title,
      message: input.message,
      timeOfDay: input.timeOfDay,
      isActive: true,
    });
    return this.toDomain(await this.repo.save(entity));
  }

  async update(id: string, input: UpdateDailyReminderInput): Promise<DailyReminder | null> {
    const existing = await this.repo.findOne({ where: { id } });
    if (!existing) return null;

    if (input.title !== undefined) existing.title = input.title;
    if (input.message !== undefined) existing.message = input.message;
    if (input.timeOfDay !== undefined) existing.timeOfDay = input.timeOfDay;
    if (input.isActive !== undefined) existing.isActive = input.isActive;

    return this.toDomain(await this.repo.save(existing));
  }

  private toDomain(row: DailyReminderOrmEntity): DailyReminder {
    return {
      id: row.id,
      title: row.title,
      message: row.message,
      timeOfDay: row.timeOfDay,
      isActive: row.isActive,
      createdAt: row.createdAt,
    };
  }
}
