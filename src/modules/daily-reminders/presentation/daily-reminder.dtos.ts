import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsDateString,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';

export class CreateDailyReminderDto {
  @ApiProperty({ example: 'Agenda de vida' })
  @IsString()
  @MaxLength(150)
  title!: string;

  @ApiProperty({ example: 'Escribir en tu agenda de vida cómo te sentiste hoy.' })
  @IsString()
  message!: string;

  @ApiProperty({ example: '19:00' })
  @Matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
  timeOfDay!: string;

  @ApiPropertyOptional({
    example: '2026-12-21',
    nullable: true,
    description: 'Fecha específica del recordatorio (YYYY-MM-DD). Omitir o enviar null para recordatorio diario recurrente.',
  })
  @IsOptional()
  @IsDateString()
  reminderDate?: string | null;
}

export class UpdateDailyReminderDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(150)
  title?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  message?: string;

  @ApiPropertyOptional({ example: '20:00' })
  @IsOptional()
  @Matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
  timeOfDay?: string;

  @ApiPropertyOptional({
    example: '2026-12-22',
    nullable: true,
    description: 'Fecha específica del recordatorio (YYYY-MM-DD), o null para dejarlo como recurrente diario.',
  })
  @IsOptional()
  @IsDateString()
  reminderDate?: string | null;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
