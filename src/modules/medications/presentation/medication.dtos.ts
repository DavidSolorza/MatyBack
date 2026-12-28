import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsIn,
  IsInt,
  IsISO8601,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';
import { TrackingMode } from '../domain/medication.entity';

const TRACKING_MODES: TrackingMode[] = [
  'DISCRETE',
  'INSULIN_PEN',
  'DROP_BOTTLE',
  'CONTAINER_ONLY',
];

export class CreateMedicationDto {
  @ApiProperty({ example: 'Losartán' })
  @IsString()
  @MaxLength(150)
  name!: string;

  @ApiPropertyOptional({ example: '50 mg', default: '' })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  dosageText?: string;

  @ApiProperty({ example: 30 })
  @IsNumber()
  @Min(0)
  stockCurrent!: number;

  @ApiProperty({ example: 5 })
  @IsNumber()
  @Min(0)
  stockMinAlert!: number;

  @ApiProperty({ example: 'tabletas' })
  @IsString()
  @MaxLength(40)
  unitType!: string;

  @ApiPropertyOptional({ enum: TRACKING_MODES, default: 'DISCRETE' })
  @IsOptional()
  @IsIn(TRACKING_MODES)
  trackingMode?: TrackingMode;

  @ApiPropertyOptional({ example: 300, nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0.01)
  containerCapacity?: number | null;

  @ApiPropertyOptional({ example: 2, default: 0 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  primingUnits?: number;

  @ApiPropertyOptional({ example: 28, nullable: true })
  @IsOptional()
  @IsInt()
  @Min(1)
  inUseMaxDays?: number | null;

  @ApiPropertyOptional({ example: '2026-12-28T12:00:00.000Z', nullable: true })
  @IsOptional()
  @IsISO8601()
  openedAt?: string | null;

  @ApiPropertyOptional({ example: 'Tomar después del desayuno' })
  @IsOptional()
  @IsString()
  notes?: string;
}

export class UpdateMedicationDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(150)
  name?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(100)
  dosageText?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  @Min(0)
  stockCurrent?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  @Min(0)
  stockMinAlert?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(40)
  unitType?: string;

  @ApiPropertyOptional({ enum: TRACKING_MODES })
  @IsOptional()
  @IsIn(TRACKING_MODES)
  trackingMode?: TrackingMode;

  @ApiPropertyOptional({ nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0.01)
  containerCapacity?: number | null;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  @Min(0)
  primingUnits?: number;

  @ApiPropertyOptional({ nullable: true })
  @IsOptional()
  @IsInt()
  @Min(1)
  inUseMaxDays?: number | null;

  @ApiPropertyOptional({ nullable: true })
  @IsOptional()
  @IsISO8601()
  openedAt?: string | null;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  notes?: string;
}
