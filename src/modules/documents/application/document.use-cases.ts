import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { randomUUID } from 'crypto';
import * as fs from 'fs/promises';
import * as path from 'path';
import {
  DocumentCategory,
  isValidPngBuffer,
  MedicalDocument,
} from '../domain/document.entity';
import {
  DOCUMENT_REPOSITORY,
  DocumentFilter,
  IDocumentRepository,
} from '../domain/document.repository';

export interface UploadDocumentCommand {
  title: string;
  category: DocumentCategory;
  doctorName?: string;
  issueDate: string;
  file?: Express.Multer.File;
}

@Injectable()
export class DocumentUseCases {
  constructor(
    @Inject(DOCUMENT_REPOSITORY)
    private readonly documentRepo: IDocumentRepository,
    private readonly configService: ConfigService,
  ) {}

  async upload(command: UploadDocumentCommand): Promise<MedicalDocument> {
    const file = command.file;
    if (!file) {
      throw new BadRequestException({
        code: 'FILE_REQUIRED',
        message: 'Debe adjuntar un archivo PNG.',
      });
    }

    const maxBytes = this.configService.get<number>('MAX_PNG_SIZE_BYTES', 5242880);
    if (file.size > maxBytes) {
      throw new BadRequestException({
        code: 'FILE_TOO_LARGE',
        message: `El archivo supera el tamaño máximo permitido (${maxBytes} bytes).`,
      });
    }

    if (file.mimetype !== 'image/png' || !isValidPngBuffer(file.buffer)) {
      throw new BadRequestException({
        code: 'INVALID_PNG_FILE',
        message: 'Solo se permiten archivos de imagen en formato PNG válido.',
      });
    }

    const uploadsDir = path.resolve(this.configService.get<string>('UPLOADS_DIR', './uploads'));
    await fs.mkdir(uploadsDir, { recursive: true });
    const filePath = path.join(uploadsDir, `${randomUUID()}.png`);
    await fs.writeFile(filePath, file.buffer);

    return this.documentRepo.create({
      title: command.title,
      category: command.category,
      doctorName: command.doctorName,
      issueDate: command.issueDate,
      filePath,
      mimeType: 'image/png',
    });
  }

  async list(filter: DocumentFilter): Promise<MedicalDocument[]> {
    return this.documentRepo.findAll(filter);
  }

  async getFileBuffer(id: string): Promise<{ buffer: Buffer; title: string }> {
    const doc = await this.documentRepo.findById(id);
    if (!doc) {
      throw new NotFoundException({
        code: 'DOCUMENT_NOT_FOUND',
        message: 'El documento solicitado no existe.',
      });
    }
    const buffer = await fs.readFile(doc.filePath);
    return { buffer, title: doc.title };
  }

  async remove(id: string): Promise<{ deleted: true }> {
    const doc = await this.documentRepo.findById(id);
    if (!doc) {
      throw new NotFoundException({
        code: 'DOCUMENT_NOT_FOUND',
        message: 'El documento solicitado no existe.',
      });
    }
    await this.documentRepo.delete(id);
    await fs.unlink(doc.filePath).catch(() => undefined);
    return { deleted: true };
  }
}
