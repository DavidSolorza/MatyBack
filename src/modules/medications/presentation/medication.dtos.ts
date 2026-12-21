import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateMedicationDto {
  @ApiProperty({ example: 'Losartán' })
  @IsString()
  @MaxLength(150)
  name!: string;

  @ApiProperty({ example: '50 mg' })
  @IsString()
  @MaxLength(100)
  dosageText!: string;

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

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  notes?: string;
}
