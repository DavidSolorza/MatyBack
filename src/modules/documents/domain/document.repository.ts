import { DocumentCategory, MedicalDocument } from './document.entity';

export const DOCUMENT_REPOSITORY = Symbol('DOCUMENT_REPOSITORY');

export interface CreateDocumentInput {
  title: string;
  category: DocumentCategory;
  doctorName?: string;
  issueDate: string;
  filePath: string;
  mimeType: 'image/png';
}

export interface DocumentFilter {
  category?: DocumentCategory;
  from?: string;
  to?: string;
}

export interface IDocumentRepository {
  findAll(filter: DocumentFilter): Promise<MedicalDocument[]>;
  findById(id: string): Promise<MedicalDocument | null>;
  create(input: CreateDocumentInput): Promise<MedicalDocument>;
  delete(id: string): Promise<boolean>;
}
