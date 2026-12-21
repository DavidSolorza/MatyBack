import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApiHeader, ApiTags } from '@nestjs/swagger';
import { Roles } from '../../../common/decorators/roles.decorator';
import { RolesGuard } from '../../../common/guards/roles.guard';
import { NoteUseCases } from '../application/note.use-cases';
import { CreateNoteDto } from './note.dtos';

@ApiTags('notes')
@ApiHeader({ name: 'x-app-role', enum: ['CUIDADORA', 'ABUELA'], required: true })
@UseGuards(RolesGuard)
@Roles('CUIDADORA')
@Controller('notes')
export class NoteController {
  constructor(private readonly useCases: NoteUseCases) {}

  @Get()
  list() {
    return this.useCases.list();
  }

  @Post()
  create(@Body() dto: CreateNoteDto) {
    return this.useCases.create({
      ...dto,
      recordedAt: dto.recordedAt ? new Date(dto.recordedAt) : undefined,
    });
  }
}
