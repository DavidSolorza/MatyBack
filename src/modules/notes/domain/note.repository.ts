import { EvolutionNote } from './note.entity';

export const NOTE_REPOSITORY = Symbol('NOTE_REPOSITORY');

export interface CreateNoteInput {
  mood?: string;
  sleepQuality?: string;
  symptoms?: string;
  content: string;
  recordedAt?: Date;
}

export interface INoteRepository {
  findAll(): Promise<EvolutionNote[]>;
  create(input: CreateNoteInput): Promise<EvolutionNote>;
}
