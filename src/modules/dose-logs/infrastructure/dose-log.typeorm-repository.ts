import {
  Injectable,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, DataSource, FindOptionsWhere, LessThanOrEqual, MoreThanOrEqual, Repository } from 'typeorm';
import { MedicationOrmEntity } from '../../medications/infrastructure/medication.orm-entity';
import { DoseLog, validateStockDeduction } from '../domain/dose-log.entity';
import {
  DoseLogFilter,
  IDoseLogRepository,
  RegisterDoseInput,
} from '../domain/dose-log.repository';
import { DoseLogOrmEntity } from './dose-log.orm-entity';

@Injectable()
export class DoseLogTypeOrmRepository implements IDoseLogRepository {
  constructor(
    private readonly dataSource: DataSource,
    @InjectRepository(DoseLogOrmEntity)
    private readonly repo: Repository<DoseLogOrmEntity>,
  ) {}

  async registerInTransaction(input: RegisterDoseInput): Promise<DoseLog> {
    return this.dataSource.transaction(async (manager) => {
      const medRepo = manager.getRepository(MedicationOrmEntity);
      const logRepo = manager.getRepository(DoseLogOrmEntity);

      const medication = await medRepo.findOne({
        where: { id: input.medicationId, isActive: true },
        lock: { mode: 'pessimistic_write' },
      });

      if (!medication) {
        throw new NotFoundException({
          code: 'MEDICATION_NOT_FOUND',
          message: 'El medicamento no existe o está inactivo.',
        });
      }

      const currentStock = Number(medication.stockCurrent);
      const deductionAmount =
        medication.trackingMode === 'CONTAINER_ONLY'
          ? 0
          : medication.trackingMode === 'INSULIN_PEN'
            ? input.quantityTaken + Number(medication.primingUnits ?? 0)
            : input.quantityTaken;

      let nextStock: number;
      try {
        nextStock = validateStockDeduction(input.status, currentStock, deductionAmount);
      } catch {
        throw new UnprocessableEntityException({
          code: 'INSUFFICIENT_STOCK',
          message: 'Stock insuficiente para descontar la dosis registrada.',
        });
      }

      if (input.status === 'TAKEN' && deductionAmount > 0) {
        medication.stockCurrent = String(nextStock);
        await medRepo.save(medication);
      }

      const entity = logRepo.create({
        medicationId: input.medicationId,
        scheduleId: input.scheduleId ?? null,
        recordedByRole: input.recordedByRole,
        takenAt: input.takenAt ?? new Date(),
        quantityTaken: String(input.quantityTaken),
        status: input.status,
        notes: input.notes ?? '',
      });

      return this.toDomain(await logRepo.save(entity));
    });
  }

  async findByDateRange(filter: DoseLogFilter): Promise<DoseLog[]> {
    const where: FindOptionsWhere<DoseLogOrmEntity> = {};
    if (filter.from && filter.to) {
      where.takenAt = Between(filter.from, filter.to);
    } else if (filter.from) {
      where.takenAt = MoreThanOrEqual(filter.from);
    } else if (filter.to) {
      where.takenAt = LessThanOrEqual(filter.to);
    }

    const rows = await this.repo.find({ where, order: { takenAt: 'DESC' } });
    return rows.map((r) => this.toDomain(r));
  }

  private toDomain(row: DoseLogOrmEntity): DoseLog {
    return {
      id: row.id,
      medicationId: row.medicationId,
      scheduleId: row.scheduleId,
      recordedByRole: row.recordedByRole,
      takenAt: row.takenAt,
      quantityTaken: Number(row.quantityTaken),
      status: row.status,
      notes: row.notes,
      createdAt: row.createdAt,
    };
  }
}
