import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsDateString,
  IsIn,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  Min,
} from 'class-validator';

export class CreateDoseLogDto {
  @ApiProperty()
  @IsUUID()
  medicationId!: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  scheduleId?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsDateString()
  takenAt?: string;

  @ApiProperty({ example: 1 })
  @IsNumber()
  @Min(0)
  quantityTaken!: number;

  @ApiProperty({ enum: ['TAKEN', 'SKIPPED'] })
  @IsIn(['TAKEN', 'SKIPPED'])
  status!: 'TAKEN' | 'SKIPPED';

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  notes?: string;
}
