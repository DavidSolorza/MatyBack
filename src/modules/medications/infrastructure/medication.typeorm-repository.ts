import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Medication } from '../domain/medication.entity';
import {
  CreateMedicationInput,
  IMedicationRepository,
  MedicationWithSchedules,
  UpdateMedicationInput,
} from '../domain/medication.repository';
import { MedicationOrmEntity } from './medication.orm-entity';

@Injectable()
export class MedicationTypeOrmRepository implements IMedicationRepository {
  constructor(
    @InjectRepository(MedicationOrmEntity)
    private readonly repo: Repository<MedicationOrmEntity>,
  ) {}

  async findAllActiveWithSchedules(): Promise<MedicationWithSchedules[]> {
    const rows = await this.repo.find({
      where: { isActive: true },
      relations: ['schedules'],
      order: { name: 'ASC' },
    });
    return rows.map((row) => ({
      medication: this.toDomain(row),
      schedules: (row.schedules ?? []).map((s) => ({
        doseQuantity: Number(s.doseQuantity),
        daysOfWeek: s.daysOfWeek,
        isActive: s.isActive,
      })),
    }));
  }

  async findById(id: string): Promise<Medication | null> {
    const row = await this.repo.findOne({ where: { id } });
    return row ? this.toDomain(row) : null;
  }

  async create(input: CreateMedicationInput): Promise<Medication> {
    const entity = this.repo.create({
      name: input.name,
      dosageText: input.dosageText,
      stockCurrent: String(input.stockCurrent),
      stockMinAlert: String(input.stockMinAlert),
      unitType: input.unitType,
      notes: input.notes ?? '',
    });
    return this.toDomain(await this.repo.save(entity));
  }

  async update(id: string, input: UpdateMedicationInput): Promise<Medication | null> {
    const existing = await this.repo.findOne({ where: { id } });
    if (!existing) return null;

    if (input.name !== undefined) existing.name = input.name;
    if (input.dosageText !== undefined) existing.dosageText = input.dosageText;
    if (input.stockCurrent !== undefined) existing.stockCurrent = String(input.stockCurrent);
    if (input.stockMinAlert !== undefined) existing.stockMinAlert = String(input.stockMinAlert);
    if (input.unitType !== undefined) existing.unitType = input.unitType;
    if (input.isActive !== undefined) existing.isActive = input.isActive;
    if (input.notes !== undefined) existing.notes = input.notes;

    return this.toDomain(await this.repo.save(existing));
  }

  async softDelete(id: string): Promise<boolean> {
    const result = await this.repo.update({ id }, { isActive: false });
    return (result.affected ?? 0) > 0;
  }

  private toDomain(row: MedicationOrmEntity): Medication {
    return {
      id: row.id,
      name: row.name,
      dosageText: row.dosageText,
      stockCurrent: Number(row.stockCurrent),
      stockMinAlert: Number(row.stockMinAlert),
      unitType: row.unitType,
      isActive: row.isActive,
      notes: row.notes,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    };
  }
}
