import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('evolution_notes')
export class EvolutionNoteOrmEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'author_role', type: 'varchar', length: 20, default: 'CUIDADORA' })
  authorRole!: 'CUIDADORA';

  @Column({ type: 'varchar', length: 60, default: '' })
  mood!: string;

  @Column({ name: 'sleep_quality', type: 'varchar', length: 60, default: '' })
  sleepQuality!: string;

  @Column({ type: 'text', default: '' })
  symptoms!: string;

  @Column({ type: 'text' })
  content!: string;

  @Column({ name: 'recorded_at', type: 'timestamptz', default: () => 'NOW()' })
  recordedAt!: Date;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt!: Date;
}
