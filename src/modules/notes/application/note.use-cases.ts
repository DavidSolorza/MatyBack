import { Inject, Injectable } from '@nestjs/common';
import { EvolutionNote } from '../domain/note.entity';
import {
  CreateNoteInput,
  INoteRepository,
  NOTE_REPOSITORY,
} from '../domain/note.repository';

@Injectable()
export class NoteUseCases {
  constructor(
    @Inject(NOTE_REPOSITORY)
    private readonly repo: INoteRepository,
  ) {}

  list(): Promise<EvolutionNote[]> {
    return this.repo.findAll();
  }

  create(input: CreateNoteInput): Promise<EvolutionNote> {
    return this.repo.create(input);
  }
}
