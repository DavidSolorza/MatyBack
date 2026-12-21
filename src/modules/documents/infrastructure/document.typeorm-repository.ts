import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, FindOptionsWhere, LessThanOrEqual, MoreThanOrEqual, Repository } from 'typeorm';
import { MedicalDocument } from '../domain/document.entity';
import {
  CreateDocumentInput,
  DocumentFilter,
  IDocumentRepository,
} from '../domain/document.repository';
import { DocumentOrmEntity } from './document.orm-entity';

@Injectable()
export class DocumentTypeOrmRepository implements IDocumentRepository {
  constructor(
    @InjectRepository(DocumentOrmEntity)
    private readonly repo: Repository<DocumentOrmEntity>,
  ) {}

  async findAll(filter: DocumentFilter): Promise<MedicalDocument[]> {
    const where: FindOptionsWhere<DocumentOrmEntity> = {};
    if (filter.category) {
      where.category = filter.category;
    }
    if (filter.from && filter.to) {
      where.issueDate = Between(filter.from, filter.to);
    } else if (filter.from) {
      where.issueDate = MoreThanOrEqual(filter.from);
    } else if (filter.to) {
      where.issueDate = LessThanOrEqual(filter.to);
    }

    const rows = await this.repo.find({ where, order: { issueDate: 'DESC' } });
    return rows.map((r) => this.toDomain(r));
  }

  async findById(id: string): Promise<MedicalDocument | null> {
    const row = await this.repo.findOne({ where: { id } });
    return row ? this.toDomain(row) : null;
  }

  async create(input: CreateDocumentInput): Promise<MedicalDocument> {
    const entity = this.repo.create({
      title: input.title,
      category: input.category,
      doctorName: input.doctorName ?? '',
      issueDate: input.issueDate,
      filePath: input.filePath,
      mimeType: input.mimeType,
      uploadedByRole: 'CUIDADORA',
    });
    return this.toDomain(await this.repo.save(entity));
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repo.delete({ id });
    return (result.affected ?? 0) > 0;
  }

  private toDomain(row: DocumentOrmEntity): MedicalDocument {
    return {
      id: row.id,
      title: row.title,
      category: row.category,
      doctorName: row.doctorName,
      issueDate: row.issueDate,
      filePath: row.filePath,
      mimeType: row.mimeType,
      uploadedByRole: row.uploadedByRole,
      createdAt: row.createdAt,
    };
  }
}
