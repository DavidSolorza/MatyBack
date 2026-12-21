import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsString, Matches, MaxLength } from 'class-validator';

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

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
