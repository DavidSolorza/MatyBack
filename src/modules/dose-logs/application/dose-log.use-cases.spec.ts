import { BadRequestException, UnprocessableEntityException } from '@nestjs/common';
import { DoseLogUseCases } from './dose-log.use-cases';
import { validateStockDeduction } from '../domain/dose-log.entity';
import { IDoseLogRepository, RegisterDoseInput } from '../domain/dose-log.repository';

class InMemoryDoseLogRepo implements IDoseLogRepository {
  public stock = 10;

  async registerInTransaction(input: RegisterDoseInput) {
    try {
      this.stock = validateStockDeduction(input.status, this.stock, input.quantityTaken);
    } catch {
      throw new UnprocessableEntityException({
        code: 'INSUFFICIENT_STOCK',
        message: 'Stock insuficiente.',
      });
    }
    return {
      id: 'log-1',
      medicationId: input.medicationId,
      scheduleId: input.scheduleId ?? null,
      recordedByRole: input.recordedByRole,
      takenAt: new Date(),
      quantityTaken: input.quantityTaken,
      status: input.status,
      notes: input.notes ?? '',
      createdAt: new Date(),
    };
  }

  async findByDateRange() {
    return [];
  }
}

describe('DoseLogUseCases', () => {
  it('descuenta stock cuando la toma es TAKEN', async () => {
    const repo = new InMemoryDoseLogRepo();
    const useCases = new DoseLogUseCases(repo);
    await useCases.register({
      medicationId: 'med-1',
      recordedByRole: 'CUIDADORA',
      quantityTaken: 2,
      status: 'TAKEN',
    });
    expect(repo.stock).toBe(8);
  });

  it('no descuenta stock cuando la toma es SKIPPED', async () => {
    const repo = new InMemoryDoseLogRepo();
    const useCases = new DoseLogUseCases(repo);
    await useCases.register({
      medicationId: 'med-1',
      recordedByRole: 'CUIDADORA',
      quantityTaken: 2,
      status: 'SKIPPED',
    });
    expect(repo.stock).toBe(10);
  });

  it('impide stock negativo lanzando UnprocessableEntityException', async () => {
    const repo = new InMemoryDoseLogRepo();
    const useCases = new DoseLogUseCases(repo);
    await expect(
      useCases.register({
        medicationId: 'med-1',
        recordedByRole: 'CUIDADORA',
        quantityTaken: 15,
        status: 'TAKEN',
      }),
    ).rejects.toThrow(UnprocessableEntityException);
    expect(repo.stock).toBe(10);
  });

  it('rechaza quantityTaken <= 0 cuando status es TAKEN', async () => {
    const repo = new InMemoryDoseLogRepo();
    const useCases = new DoseLogUseCases(repo);
    await expect(
      useCases.register({
        medicationId: 'med-1',
        recordedByRole: 'CUIDADORA',
        quantityTaken: 0,
        status: 'TAKEN',
      }),
    ).rejects.toThrow(BadRequestException);
  });
});
