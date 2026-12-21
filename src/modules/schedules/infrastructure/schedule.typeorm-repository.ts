import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MedicationSchedule } from '../domain/schedule.entity';
import {
  ActiveScheduleWithMedication,
  CreateScheduleInput,
  IScheduleRepository,
  UpdateScheduleInput,
} from '../domain/schedule.repository';
import { MedicationScheduleOrmEntity } from './schedule.orm-entity';

@Injectable()
export class ScheduleTypeOrmRepository implements IScheduleRepository {
  constructor(
    @InjectRepository(MedicationScheduleOrmEntity)
    private readonly repo: Repository<MedicationScheduleOrmEntity>,
  ) {}

  async findByMedicationId(medicationId: string): Promise<MedicationSchedule[]> {
    const rows = await this.repo.find({
      where: { medicationId },
      order: { timeOfDay: 'ASC' },
    });
    return rows.map((row) => this.toDomain(row));
  }

  async findAllActiveWithMedication(): Promise<ActiveScheduleWithMedication[]> {
    const rows = await this.repo.find({
      where: { isActive: true },
      relations: ['medication'],
      order: { timeOfDay: 'ASC' },
    });
    return rows
      .filter((row) => row.medication?.isActive)
      .map((row) => ({
        scheduleId: row.id,
        medicationId: row.medicationId,
        medicationName: row.medication.name,
        dosageText: row.medication.dosageText,
        unitType: row.medication.unitType,
        timeOfDay: row.timeOfDay,
        doseQuantity: Number(row.doseQuantity),
        daysOfWeek: row.daysOfWeek,
      }));
  }

  async create(input: CreateScheduleInput): Promise<MedicationSchedule> {
    const entity = this.repo.create({
      medicationId: input.medicationId,
      timeOfDay: input.timeOfDay,
      doseQuantity: String(input.doseQuantity),
      daysOfWeek: input.daysOfWeek ?? [1, 2, 3, 4, 5, 6, 7],
    });
    return this.toDomain(await this.repo.save(entity));
  }

  async update(id: string, input: UpdateScheduleInput): Promise<MedicationSchedule | null> {
    const existing = await this.repo.findOne({ where: { id } });
    if (!existing) return null;

    if (input.timeOfDay !== undefined) existing.timeOfDay = input.timeOfDay;
    if (input.doseQuantity !== undefined) existing.doseQuantity = String(input.doseQuantity);
    if (input.daysOfWeek !== undefined) existing.daysOfWeek = input.daysOfWeek;
    if (input.isActive !== undefined) existing.isActive = input.isActive;

    return this.toDomain(await this.repo.save(existing));
  }

  private toDomain(row: MedicationScheduleOrmEntity): MedicationSchedule {
    return {
      id: row.id,
      medicationId: row.medicationId,
      timeOfDay: row.timeOfDay,
      doseQuantity: Number(row.doseQuantity),
      daysOfWeek: row.daysOfWeek,
      isActive: row.isActive,
      createdAt: row.createdAt,
    };
  }
}
