import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, Repository } from 'typeorm';
import { Appointment } from '../domain/appointment.entity';
import {
  CreateAppointmentInput,
  IAppointmentRepository,
  UpdateAppointmentInput,
} from '../domain/appointment.repository';
import { AppointmentOrmEntity } from './appointment.orm-entity';

@Injectable()
export class AppointmentTypeOrmRepository implements IAppointmentRepository {
  constructor(
    @InjectRepository(AppointmentOrmEntity)
    private readonly repo: Repository<AppointmentOrmEntity>,
  ) {}

  async findAll(): Promise<Appointment[]> {
    const rows = await this.repo.find({ order: { scheduledAt: 'ASC' } });
    return rows.map((r) => this.toDomain(r));
  }

  async findTodayPending(date: Date): Promise<Appointment[]> {
    const start = new Date(date);
    start.setHours(0, 0, 0, 0);
    const end = new Date(date);
    end.setHours(23, 59, 59, 999);

    const rows = await this.repo.find({
      where: { status: 'PENDING', scheduledAt: Between(start, end) },
      order: { scheduledAt: 'ASC' },
    });
    return rows.map((r) => this.toDomain(r));
  }

  async create(input: CreateAppointmentInput): Promise<Appointment> {
    const entity = this.repo.create({
      type: input.type,
      title: input.title,
      scheduledAt: input.scheduledAt,
      location: input.location ?? '',
      notes: input.notes ?? '',
      status: 'PENDING',
    });
    return this.toDomain(await this.repo.save(entity));
  }

  async update(id: string, input: UpdateAppointmentInput): Promise<Appointment | null> {
    const existing = await this.repo.findOne({ where: { id } });
    if (!existing) return null;

    if (input.type !== undefined) existing.type = input.type;
    if (input.title !== undefined) existing.title = input.title;
    if (input.scheduledAt !== undefined) existing.scheduledAt = input.scheduledAt;
    if (input.location !== undefined) existing.location = input.location;
    if (input.notes !== undefined) existing.notes = input.notes;
    if (input.status !== undefined) existing.status = input.status;

    return this.toDomain(await this.repo.save(existing));
  }

  private toDomain(row: AppointmentOrmEntity): Appointment {
    return {
      id: row.id,
      type: row.type,
      title: row.title,
      scheduledAt: row.scheduledAt,
      location: row.location,
      notes: row.notes,
      status: row.status,
      createdAt: row.createdAt,
    };
  }
}
