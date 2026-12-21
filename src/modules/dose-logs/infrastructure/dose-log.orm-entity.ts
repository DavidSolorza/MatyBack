import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('dose_logs')
export class DoseLogOrmEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'medication_id', type: 'uuid' })
  medicationId!: string;

  @Column({ name: 'schedule_id', type: 'uuid', nullable: true })
  scheduleId!: string | null;

  @Column({ name: 'recorded_by_role', type: 'varchar', length: 20, default: 'CUIDADORA' })
  recordedByRole!: 'CUIDADORA' | 'ABUELA';

  @Column({ name: 'taken_at', type: 'timestamptz', default: () => 'NOW()' })
  takenAt!: Date;

  @Column({ name: 'quantity_taken', type: 'numeric', precision: 10, scale: 2 })
  quantityTaken!: string;

  @Column({ type: 'varchar', length: 20 })
  status!: 'TAKEN' | 'SKIPPED';

  @Column({ type: 'text', default: '' })
  notes!: string;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt!: Date;
}
