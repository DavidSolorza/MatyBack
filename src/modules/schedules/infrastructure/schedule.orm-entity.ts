import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { MedicationOrmEntity } from '../../medications/infrastructure/medication.orm-entity';

@Entity('medication_schedules')
export class MedicationScheduleOrmEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'medication_id', type: 'uuid' })
  medicationId!: string;

  @ManyToOne(() => MedicationOrmEntity, (med) => med.schedules, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'medication_id' })
  medication!: MedicationOrmEntity;

  @Column({ name: 'time_of_day', type: 'time' })
  timeOfDay!: string;

  @Column({ name: 'dose_quantity', type: 'numeric', precision: 10, scale: 2 })
  doseQuantity!: string;

  @Column({ name: 'days_of_week', type: 'smallint', array: true, default: () => "'{1,2,3,4,5,6,7}'" })
  daysOfWeek!: number[];

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive!: boolean;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt!: Date;
}
