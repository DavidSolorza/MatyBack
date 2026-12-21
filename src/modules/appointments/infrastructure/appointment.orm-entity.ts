import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { AppointmentStatus, AppointmentType } from '../domain/appointment.entity';

@Entity('appointments')
export class AppointmentOrmEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 30 })
  type!: AppointmentType;

  @Column({ type: 'varchar', length: 180 })
  title!: string;

  @Column({ name: 'scheduled_at', type: 'timestamptz' })
  scheduledAt!: Date;

  @Column({ type: 'varchar', length: 200, default: '' })
  location!: string;

  @Column({ type: 'text', default: '' })
  notes!: string;

  @Column({ type: 'varchar', length: 20, default: 'PENDING' })
  status!: AppointmentStatus;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt!: Date;
}
