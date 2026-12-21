# ADR-001: Arquitectura Modular por Vertical Slicing y Despliegue Nativo

**Estado:** Propuesto (Fase A)  
**Fecha:** 2026-12-21

## 1. Contexto
El sistema **MonitoreoMaty** requiere una API REST robusta en NestJS, una aplicación web para la cuidadora (`CUIDADORA`) y una aplicación móvil en Flutter para la abuela (`ABUELA`) con soporte de alarmas locales offline. Se exige mantener el código altamente modular, tipado estrictamente y sin contenedores Docker en el host local.

## 2. Decisiones Arquitectónicas

1. **Vertical Slicing + 4 Capas por Módulo (NestJS):**
   Cada módulo de negocio en `src/modules/<modulo>/` se divide estrictamente en:
   - `domain/`: Entidades puras, reglas de negocio (ej. cálculo de semáforo de stock, validación de descuento no negativo) e interfaces de repositorio.
   - `application/`: Casos de uso atómicos (ej. `RegisterDoseTakenUseCase`, `CreateMedicationUseCase`).
   - `infrastructure/`: Entidades TypeORM/Prisma, repositorios concretos y mappers.
   - `presentation/`: Controladores REST y DTOs validados con `class-validator`.
2. **Límite Estricto de 150 Líneas por Archivo:**
   Ningún archivo `.ts`, `.tsx` o `.dart` superará las 150 líneas (incluyendo imports y líneas en blanco). Los casos de uso, validadores y mappers se fragmentarán en archivos independientes.
3. **Contrato HTTP Uniforme:**
   Todas las respuestas REST usarán la envoltura `{ success: boolean, data: T | null, error: { code: string, message: string, details?: unknown[] } | null }` mediante un interceptor global y un filtro de excepciones tipificado.
4. **Transaccionalidad ACID en `dose-logs`:**
   El registro de una toma `TAKEN` ejecuta en una única transacción SQL el insert en `dose_logs` y el descuento en `medications.stock_current` con bloqueo optimista/pesimista (`SELECT ... FOR UPDATE`), impidiendo stock negativo (`422 Unprocessable Entity`). Las tomas `SKIPPED` no alteran el inventario.
5. **Bóveda de Fórmulas `.png` Protegida:**
   `POST /documents` valida extensión, `Content-Type: image/png`, magic bytes PNG (`89 50 4E 47`) y tamaño máximo. Los archivos se almacenan fuera de rutas públicas estáticas (en `./uploads/`) y `GET /documents/:id/file` solo responde a usuarios autenticados con rol `CUIDADORA`.
6. **Despliegue Nativo (Cero Docker):**
   PostgreSQL local nativo + PM2 (`ecosystem.config.js`) + Cloudflare Tunnel (`cloudflared.yml`).

## 3. Diagrama de Componentes y Flujo Transaccional

```mermaid
flowchart LR
    Web["App Web (CUIDADORA)"] -->|HTTPS / JWT| API["NestJS API (Vertical Slicing)"]
    Mobile["App Móvil Flutter (ABUELA)"] -->|GET /sync/abuela| API
    API --> Auth["auth / guards"]
    API --> Core["medications / schedules / dose-logs"]
    API --> Docs["documents (.png local)"]
    API --> Agenda["appointments / daily_reminders / notes"]
    Core -->|Transacción ACID| DB[("PostgreSQL Local")]
    Docs -->|Ruta protegida| Disk[("./uploads/*.png")]
```
