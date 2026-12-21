import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { DocumentCategory } from '../domain/document.entity';

@Entity('documents')
export class DocumentOrmEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 180 })
  title!: string;

  @Column({ type: 'varchar', length: 30 })
  category!: DocumentCategory;

  @Column({ name: 'doctor_name', type: 'varchar', length: 150, default: '' })
  doctorName!: string;

  @Column({ name: 'issue_date', type: 'date' })
  issueDate!: string;

  @Column({ name: 'file_path', type: 'varchar', length: 500 })
  filePath!: string;

  @Column({ name: 'mime_type', type: 'varchar', length: 50 })
  mimeType!: 'image/png';

  @Column({ name: 'uploaded_by_role', type: 'varchar', length: 20, default: 'CUIDADORA' })
  uploadedByRole!: 'CUIDADORA';

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt!: Date;
}
