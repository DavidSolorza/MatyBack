import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EvolutionNote } from '../domain/note.entity';
import { CreateNoteInput, INoteRepository } from '../domain/note.repository';
import { EvolutionNoteOrmEntity } from './note.orm-entity';

@Injectable()
export class NoteTypeOrmRepository implements INoteRepository {
  constructor(
    @InjectRepository(EvolutionNoteOrmEntity)
    private readonly repo: Repository<EvolutionNoteOrmEntity>,
  ) {}

  async findAll(): Promise<EvolutionNote[]> {
    const rows = await this.repo.find({ order: { recordedAt: 'DESC' } });
    return rows.map((r) => this.toDomain(r));
  }

  async create(input: CreateNoteInput): Promise<EvolutionNote> {
    const entity = this.repo.create({
      authorRole: 'CUIDADORA',
      mood: input.mood ?? '',
      sleepQuality: input.sleepQuality ?? '',
      symptoms: input.symptoms ?? '',
      content: input.content,
      recordedAt: input.recordedAt ?? new Date(),
    });
    return this.toDomain(await this.repo.save(entity));
  }

  private toDomain(row: EvolutionNoteOrmEntity): EvolutionNote {
    return {
      id: row.id,
      authorRole: row.authorRole,
      mood: row.mood,
      sleepQuality: row.sleepQuality,
      symptoms: row.symptoms,
      content: row.content,
      recordedAt: row.recordedAt,
      createdAt: row.createdAt,
    };
  }
}
