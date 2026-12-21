import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateNoteDto {
  @ApiPropertyOptional({ example: 'Tranquila y animada' })
  @IsOptional()
  @IsString()
  @MaxLength(60)
  mood?: string;

  @ApiPropertyOptional({ example: 'Durmió 7 horas continuas' })
  @IsOptional()
  @IsString()
  @MaxLength(60)
  sleepQuality?: string;

  @ApiPropertyOptional({ example: 'Leve mareo en la mañana' })
  @IsOptional()
  @IsString()
  symptoms?: string;

  @ApiProperty({ example: 'Presión arterial estable 120/80.' })
  @IsString()
  content!: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsDateString()
  recordedAt?: string;
}
