import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DocumentUseCases } from './application/document.use-cases';
import { DOCUMENT_REPOSITORY } from './domain/document.repository';
import { DocumentOrmEntity } from './infrastructure/document.orm-entity';
import { DocumentTypeOrmRepository } from './infrastructure/document.typeorm-repository';
import { DocumentController } from './presentation/document.controller';

@Module({
  imports: [TypeOrmModule.forFeature([DocumentOrmEntity])],
  controllers: [DocumentController],
  providers: [
    DocumentUseCases,
    {
      provide: DOCUMENT_REPOSITORY,
      useClass: DocumentTypeOrmRepository,
    },
  ],
})
export class DocumentsModule {}
