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
import { AppointmentUseCases } from '../application/appointment.use-cases';
import { CreateAppointmentDto, UpdateAppointmentDto } from './appointment.dtos';

@ApiTags('appointments')
@ApiHeader({ name: 'x-app-role', enum: ['CUIDADORA', 'ABUELA'], required: true })
@UseGuards(RolesGuard)
@Roles('CUIDADORA')
@Controller('appointments')
export class AppointmentController {
  constructor(private readonly useCases: AppointmentUseCases) {}

  @Get()
  list() {
    return this.useCases.list();
  }

  @Post()
  create(@Body() dto: CreateAppointmentDto) {
    return this.useCases.create({
      ...dto,
      scheduledAt: new Date(dto.scheduledAt),
    });
  }

  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateAppointmentDto,
  ) {
    return this.useCases.update(id, {
      ...dto,
      scheduledAt: dto.scheduledAt ? new Date(dto.scheduledAt) : undefined,
    });
  }
}
