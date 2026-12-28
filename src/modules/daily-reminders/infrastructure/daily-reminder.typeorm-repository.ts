import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DailyReminder } from '../domain/daily-reminder.entity';
import {
  CreateDailyReminderInput,
  DailyReminderFilter,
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

  async findAllActive(filter?: DailyReminderFilter): Promise<DailyReminder[]> {
    const qb = this.repo
      .createQueryBuilder('r')
      .where('r.isActive = :isActive', { isActive: true });

    if (filter?.date) {
      qb.andWhere('r.reminderDate = :date', { date: filter.date });
    } else {
      if (filter?.from) {
        qb.andWhere('r.reminderDate >= :from', { from: filter.from });
      }
      if (filter?.to) {
        qb.andWhere('r.reminderDate <= :to', { to: filter.to });
      }
    }

    qb.orderBy('r.reminderDate', 'ASC', 'NULLS LAST').addOrderBy(
      'r.timeOfDay',
      'ASC',
    );

    const rows = await qb.getMany();
    return rows.map((r) => this.toDomain(r));
  }

  async create(input: CreateDailyReminderInput): Promise<DailyReminder> {
    const entity = this.repo.create({
      title: input.title,
      message: input.message,
      timeOfDay: input.timeOfDay,
      reminderDate: input.reminderDate ?? null,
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
    if (input.reminderDate !== undefined) existing.reminderDate = input.reminderDate;
    if (input.isActive !== undefined) existing.isActive = input.isActive;

    return this.toDomain(await this.repo.save(existing));
  }

  private toDomain(row: DailyReminderOrmEntity): DailyReminder {
    return {
      id: row.id,
      title: row.title,
      message: row.message,
      timeOfDay: row.timeOfDay,
      reminderDate: row.reminderDate ?? null,
      isActive: row.isActive,
      createdAt: row.createdAt,
    };
  }
}
