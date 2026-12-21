import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiHeader, ApiTags } from '@nestjs/swagger';
import { Roles } from '../../../common/decorators/roles.decorator';
import { RolesGuard } from '../../../common/guards/roles.guard';
import { SyncUseCases } from '../application/sync.use-cases';

@ApiTags('sync')
@ApiHeader({ name: 'x-app-role', enum: ['CUIDADORA', 'ABUELA'], required: true })
@UseGuards(RolesGuard)
@Roles('ABUELA', 'CUIDADORA')
@Controller('sync')
export class SyncController {
  constructor(private readonly useCases: SyncUseCases) {}

  @Get('abuela')
  syncAbuela() {
    return this.useCases.getAbuelaSyncPayload();
  }
}
