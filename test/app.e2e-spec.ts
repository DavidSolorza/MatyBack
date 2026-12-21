import { INestApplication, ValidationPipe } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { Test } from '@nestjs/testing';
import * as fs from 'fs/promises';
import * as os from 'os';
import * as path from 'path';
import * as request from 'supertest';
import { GlobalHttpExceptionFilter } from '../src/common/filters/http-exception.filter';
import { ResponseInterceptor } from '../src/common/interceptors/response.interceptor';
import { APPOINTMENT_REPOSITORY } from '../src/modules/appointments/domain/appointment.repository';
import { DAILY_REMINDER_REPOSITORY } from '../src/modules/daily-reminders/domain/daily-reminder.repository';
import { DocumentUseCases } from '../src/modules/documents/application/document.use-cases';
import { DOCUMENT_REPOSITORY } from '../src/modules/documents/domain/document.repository';
import { DocumentController } from '../src/modules/documents/presentation/document.controller';
import { MedicationUseCases } from '../src/modules/medications/application/medication.use-cases';
import { MEDICATION_REPOSITORY } from '../src/modules/medications/domain/medication.repository';
import { MedicationController } from '../src/modules/medications/presentation/medication.controller';
import { SCHEDULE_REPOSITORY } from '../src/modules/schedules/domain/schedule.repository';
import { SyncUseCases } from '../src/modules/sync/application/sync.use-cases';
import { SyncController } from '../src/modules/sync/presentation/sync.controller';

const VALID_PNG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00]);
const UUID_1 = '11111111-1111-4111-8111-111111111111';

describe('MonitoreoMaty API (e2e)', () => {
  let app: INestApplication;
  let uploadsDir: string;
  const docsStore = new Map<string, { id: string; title: string; filePath: string; mimeType: 'image/png' }>();

  beforeAll(async () => {
    uploadsDir = await fs.mkdtemp(path.join(os.tmpdir(), 'maty-uploads-'));

    const moduleRef = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot({
          isGlobal: true,
          load: [() => ({ UPLOADS_DIR: uploadsDir, MAX_PNG_SIZE_BYTES: 1048576 })],
        }),
      ],
      controllers: [MedicationController, DocumentController, SyncController],
      providers: [
        MedicationUseCases,
        DocumentUseCases,
        SyncUseCases,
        {
          provide: MEDICATION_REPOSITORY,
          useValue: {
            findAllActiveWithSchedules: async () => [],
            softDelete: async () => true,
          },
        },
        {
          provide: DOCUMENT_REPOSITORY,
          useValue: {
            create: async (input: { title: string; filePath: string; mimeType: 'image/png' }) => {
              const doc = { id: UUID_1, ...input, category: 'FORMULA', doctorName: '', issueDate: '2026-12-21', uploadedByRole: 'CUIDADORA', createdAt: new Date() };
              docsStore.set(UUID_1, doc);
              return doc;
            },
            findById: async (id: string) => docsStore.get(id) ?? null,
            findAll: async () => Array.from(docsStore.values()),
            delete: async (id: string) => docsStore.delete(id),
          },
        },
        {
          provide: SCHEDULE_REPOSITORY,
          useValue: {
            findAllActiveWithMedication: async () => [
              { scheduleId: UUID_1, medicationId: UUID_1, medicationName: 'Losartán', dosageText: '50 mg', unitType: 'tableta', timeOfDay: '08:00', doseQuantity: 1, daysOfWeek: [1, 2, 3, 4, 5, 6, 7] },
            ],
          },
        },
        {
          provide: DAILY_REMINDER_REPOSITORY,
          useValue: {
            findAllActive: async () => [{ id: UUID_1, title: 'Agenda', message: 'Escribir en tu agenda de vida', timeOfDay: '19:00', isActive: true, createdAt: new Date() }],
          },
        },
        {
          provide: APPOINTMENT_REPOSITORY,
          useValue: { findTodayPending: async () => [] },
        },
      ],
    }).compile();

    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    app.useGlobalFilters(new GlobalHttpExceptionFilter());
    app.useGlobalInterceptors(new ResponseInterceptor());
    await app.init();
  });

  afterAll(async () => {
    await app.close();
    await fs.rm(uploadsDir, { recursive: true, force: true });
  });

  it('ABUELA recibe 403 al intentar borrar medicamentos o ver fórmulas PNG', async () => {
    await request(app.getHttpServer())
      .delete(`/api/medications/${UUID_1}`)
      .set('x-app-role', 'ABUELA')
      .expect(403);

    await request(app.getHttpServer())
      .get(`/api/documents/${UUID_1}/file`)
      .set('x-app-role', 'ABUELA')
      .expect(403);
  });

  it('CUIDADORA sube un PNG real, lo descarga y rechaza archivos no PNG', async () => {
    await request(app.getHttpServer())
      .post('/api/documents')
      .set('x-app-role', 'CUIDADORA')
      .field('title', 'Fórmula')
      .field('category', 'FORMULA')
      .field('issueDate', '2026-12-21')
      .attach('file', Buffer.from('not-a-png'), { filename: 'bad.txt', contentType: 'text/plain' })
      .expect(400);

    await request(app.getHttpServer())
      .post('/api/documents')
      .set('x-app-role', 'CUIDADORA')
      .field('title', 'Fórmula Válida')
      .field('category', 'FORMULA')
      .field('issueDate', '2026-12-21')
      .attach('file', VALID_PNG, { filename: 'formula.png', contentType: 'image/png' })
      .expect(201);

    const downloadRes = await request(app.getHttpServer())
      .get(`/api/documents/${UUID_1}/file`)
      .set('x-app-role', 'CUIDADORA')
      .expect(200);
    expect(downloadRes.headers['content-type']).toContain('image/png');
  });

  it('GET /api/sync/abuela devuelve horarios, recordatorios y citas para ABUELA', async () => {
    const res = await request(app.getHttpServer())
      .get('/api/sync/abuela')
      .set('x-app-role', 'ABUELA')
      .expect(200);

    expect(res.body.success).toBe(true);
    expect(res.body.data.schedules).toHaveLength(1);
    expect(res.body.data.dailyReminders).toHaveLength(1);
    expect(Array.isArray(res.body.data.todayAppointments)).toBe(true);
  });
});
