# MatyBack — API REST (NestJS + PostgreSQL)

Backend de **MonitoreoMaty** construido con **NestJS + TypeScript + TypeORM (PostgreSQL)** bajo arquitectura **Vertical Slicing + 4 capas** (`domain`, `application`, `infrastructure`, `presentation`).

## Características principales
- **Control de acceso sin login:** Cabecera `x-app-role: CUIDADORA | ABUELA` validada por `RolesGuard`.
- **Módulos:**
  - `medications`: Pastillero, inventario y semáforo (`VERDE`, `AMARILLO`, `ROJO`).
  - `schedules`: Horarios de toma por medicamento.
  - `dose-logs`: Registro `TAKEN` / `SKIPPED` con descuento atómico de stock en transacción SQL.
  - `documents`: Bóveda de fórmulas `.png` (validación MIME + magic bytes) con descarga protegida.
  - `appointments`: Citas médicas y reclamos de farmacia.
  - `daily-reminders`: Recordatorios diarios (ej. agenda de vida).
  - `notes`: Notas rápidas de evolución para consulta médica.
  - `sync`: `GET /api/sync/abuela` para sincronización offline de la app móvil.

## Instalación y ejecución local
```bash
npm install
cp .env.example .env
npm run build
npm run start:dev
```
Documentación Swagger disponible en `http://localhost:3000/api/docs`.

## Pruebas
```bash
npm test          # Pruebas unitarias (Jest)
npm run test:e2e  # Pruebas de integración/E2E (Supertest)
```
