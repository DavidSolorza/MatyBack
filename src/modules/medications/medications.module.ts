import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MedicationUseCases } from './application/medication.use-cases';
import { MEDICATION_REPOSITORY } from './domain/medication.repository';
import { MedicationOrmEntity } from './infrastructure/medication.orm-entity';
import { MedicationTypeOrmRepository } from './infrastructure/medication.typeorm-repository';
import { MedicationController } from './presentation/medication.controller';

@Module({
  imports: [TypeOrmModule.forFeature([MedicationOrmEntity])],
  controllers: [MedicationController],
  providers: [
    MedicationUseCases,
    {
      provide: MEDICATION_REPOSITORY,
      useClass: MedicationTypeOrmRepository,
    },
  ],
  exports: [MEDICATION_REPOSITORY, TypeOrmModule],
})
export class MedicationsModule {}
