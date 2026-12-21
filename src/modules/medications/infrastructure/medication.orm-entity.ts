import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { MedicationScheduleOrmEntity } from '../../schedules/infrastructure/schedule.orm-entity';

@Entity('medications')
export class MedicationOrmEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 150 })
  name!: string;

  @Column({ name: 'dosage_text', type: 'varchar', length: 100 })
  dosageText!: string;

  @Column({ name: 'stock_current', type: 'numeric', precision: 10, scale: 2, default: 0 })
  stockCurrent!: string;

  @Column({ name: 'stock_min_alert', type: 'numeric', precision: 10, scale: 2, default: 0 })
  stockMinAlert!: string;

  @Column({ name: 'unit_type', type: 'varchar', length: 40 })
  unitType!: string;

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive!: boolean;

  @Column({ type: 'text', default: '' })
  notes!: string;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updatedAt!: Date;

  @OneToMany(() => MedicationScheduleOrmEntity, (schedule) => schedule.medication)
  schedules!: MedicationScheduleOrmEntity[];
}
