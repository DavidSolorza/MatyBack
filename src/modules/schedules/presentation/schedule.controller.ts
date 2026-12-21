import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiHeader, ApiTags } from '@nestjs/swagger';
import { Roles } from '../../../common/decorators/roles.decorator';
import { RolesGuard } from '../../../common/guards/roles.guard';
import { ScheduleUseCases } from '../application/schedule.use-cases';
import { CreateScheduleDto, UpdateScheduleDto } from './schedule.dtos';

@ApiTags('schedules')
@ApiHeader({ name: 'x-app-role', enum: ['CUIDADORA', 'ABUELA'], required: true })
@UseGuards(RolesGuard)
@Roles('CUIDADORA')
@Controller()
export class ScheduleController {
  constructor(private readonly useCases: ScheduleUseCases) {}

  @Post('medications/:id/schedules')
  createForMedication(
    @Param('id', ParseUUIDPipe) medicationId: string,
    @Body() dto: CreateScheduleDto,
  ) {
    return this.useCases.createForMedication({ medicationId, ...dto });
  }

  @Get('medications/:id/schedules')
  listByMedication(@Param('id', ParseUUIDPipe) medicationId: string) {
    return this.useCases.listByMedication(medicationId);
  }

  @Patch('schedules/:id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateScheduleDto,
  ) {
    return this.useCases.update(id, dto);
  }
}
