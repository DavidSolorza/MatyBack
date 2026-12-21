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
import { DailyReminderUseCases } from '../application/daily-reminder.use-cases';
import {
  CreateDailyReminderDto,
  UpdateDailyReminderDto,
} from './daily-reminder.dtos';

@ApiTags('daily-reminders')
@ApiHeader({ name: 'x-app-role', enum: ['CUIDADORA', 'ABUELA'], required: true })
@UseGuards(RolesGuard)
@Roles('CUIDADORA')
@Controller('daily-reminders')
export class DailyReminderController {
  constructor(private readonly useCases: DailyReminderUseCases) {}

  @Get()
  list() {
    return this.useCases.list();
  }

  @Post()
  create(@Body() dto: CreateDailyReminderDto) {
    return this.useCases.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateDailyReminderDto,
  ) {
    return this.useCases.update(id, dto);
  }
}
