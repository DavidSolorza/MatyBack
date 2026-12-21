import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Query,
  Res,
  StreamableFile,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiConsumes, ApiHeader, ApiQuery, ApiTags } from '@nestjs/swagger';
import { Response } from 'express';
import { Roles } from '../../../common/decorators/roles.decorator';
import { RolesGuard } from '../../../common/guards/roles.guard';
import { DocumentUseCases } from '../application/document.use-cases';
import { DocumentCategory } from '../domain/document.entity';
import { CreateDocumentDto } from './document.dtos';

@ApiTags('documents')
@ApiHeader({ name: 'x-app-role', enum: ['CUIDADORA', 'ABUELA'], required: true })
@UseGuards(RolesGuard)
@Roles('CUIDADORA')
@Controller('documents')
export class DocumentController {
  constructor(private readonly useCases: DocumentUseCases) {}

  @Post()
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(FileInterceptor('file'))
  upload(
    @Body() dto: CreateDocumentDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    return this.useCases.upload({ ...dto, file });
  }

  @Get()
  @ApiQuery({ name: 'category', required: false })
  @ApiQuery({ name: 'from', required: false })
  @ApiQuery({ name: 'to', required: false })
  list(
    @Query('category') category?: DocumentCategory,
    @Query('from') from?: string,
    @Query('to') to?: string,
  ) {
    return this.useCases.list({ category, from, to });
  }

  @Get(':id/file')
  async download(
    @Param('id', ParseUUIDPipe) id: string,
    @Res({ passthrough: true }) res: Response,
  ): Promise<StreamableFile> {
    const { buffer, title } = await this.useCases.getFileBuffer(id);
    const safeName = title.replace(/[^a-zA-Z0-9_-]/g, '_');
    res.set({
      'Content-Type': 'image/png',
      'Content-Disposition': `inline; filename="${safeName}.png"`,
    });
    return new StreamableFile(buffer);
  }

  @Delete(':id')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.useCases.remove(id);
  }
}
