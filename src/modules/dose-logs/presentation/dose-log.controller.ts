import {
  Body,
  Controller,
  Get,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiHeader, ApiQuery, ApiTags } from '@nestjs/swagger';
import { CurrentRole } from '../../../common/decorators/current-role.decorator';
import { Roles } from '../../../common/decorators/roles.decorator';
import { RolesGuard } from '../../../common/guards/roles.guard';
import { AppRole } from '../../../common/types/app-role.type';
import { DoseLogUseCases } from '../application/dose-log.use-cases';
import { CreateDoseLogDto } from './dose-log.dtos';

@ApiTags('dose-logs')
@ApiHeader({ name: 'x-app-role', enum: ['CUIDADORA', 'ABUELA'], required: true })
@UseGuards(RolesGuard)
@Roles('CUIDADORA')
@Controller('dose-logs')
export class DoseLogController {
  constructor(private readonly useCases: DoseLogUseCases) {}

  @Post()
  register(
    @Body() dto: CreateDoseLogDto,
    @CurrentRole() role: AppRole | null,
  ) {
    return this.useCases.register({
      medicationId: dto.medicationId,
      scheduleId: dto.scheduleId ?? null,
      recordedByRole: role ?? 'CUIDADORA',
      takenAt: dto.takenAt ? new Date(dto.takenAt) : undefined,
      quantityTaken: dto.quantityTaken,
      status: dto.status,
      notes: dto.notes,
    });
  }

  @Get()
  @ApiQuery({ name: 'from', required: false })
  @ApiQuery({ name: 'to', required: false })
  history(@Query('from') from?: string, @Query('to') to?: string) {
    return this.useCases.history(from, to);
  }
}
