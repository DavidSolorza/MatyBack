import {
  Body,
  Controller,
  Delete,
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
import { MedicationUseCases } from '../application/medication.use-cases';
import { CreateMedicationDto, UpdateMedicationDto } from './medication.dtos';

@ApiTags('medications')
@ApiHeader({ name: 'x-app-role', enum: ['CUIDADORA', 'ABUELA'], required: true })
@UseGuards(RolesGuard)
@Roles('CUIDADORA')
@Controller('medications')
export class MedicationController {
  constructor(private readonly useCases: MedicationUseCases) {}

  @Get()
  list() {
    return this.useCases.listWithStockStatus();
  }

  @Post()
  create(@Body() dto: CreateMedicationDto) {
    return this.useCases.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateMedicationDto,
  ) {
    return this.useCases.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.useCases.remove(id);
  }
}
