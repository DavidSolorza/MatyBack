import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsIn, IsOptional, IsString, MaxLength } from 'class-validator';
import { DOCUMENT_CATEGORIES, DocumentCategory } from '../domain/document.entity';

export class CreateDocumentDto {
  @ApiProperty({ example: 'Fórmula Losartán Marzo' })
  @IsString()
  @MaxLength(180)
  title!: string;

  @ApiProperty({ enum: DOCUMENT_CATEGORIES })
  @IsIn(DOCUMENT_CATEGORIES)
  category!: DocumentCategory;

  @ApiPropertyOptional({ example: 'Dr. Ramírez' })
  @IsOptional()
  @IsString()
  @MaxLength(150)
  doctorName?: string;

  @ApiProperty({ example: '2026-12-21' })
  @IsDateString()
  issueDate!: string;
}
