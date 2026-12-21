import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NoteUseCases } from './application/note.use-cases';
import { NOTE_REPOSITORY } from './domain/note.repository';
import { EvolutionNoteOrmEntity } from './infrastructure/note.orm-entity';
import { NoteTypeOrmRepository } from './infrastructure/note.typeorm-repository';
import { NoteController } from './presentation/note.controller';

@Module({
  imports: [TypeOrmModule.forFeature([EvolutionNoteOrmEntity])],
  controllers: [NoteController],
  providers: [
    NoteUseCases,
    {
      provide: NOTE_REPOSITORY,
      useClass: NoteTypeOrmRepository,
    },
  ],
})
export class NotesModule {}
