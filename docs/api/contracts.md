# Contratos API REST — MonitoreoMaty

## 1. Control de Acceso Sin Login (Panel de Selección Inicial)
No hay inicio de sesión ni contraseñas. Al abrir la app por primera vez, el usuario elige **Cuidadora** o **Abuela**, y la aplicación envía la cabecera:
- `x-app-role: CUIDADORA` o `x-app-role: ABUELA`

Si falta la cabecera o no es válida, la API responde `403 Forbidden`.

## 2. Formato Uniforme de Respuesta
```json
{
  "success": true,
  "data": {},
  "error": null
}
```
Errores:
```json
{
  "success": false,
  "data": null,
  "error": {
    "code": "FORBIDDEN_ROLE",
    "message": "Descripción del error",
    "details": []
  }
}
```

## 3. Endpoints
- **Sincronización (`ABUELA` | `CUIDADORA`)**
  - `GET /api/sync/abuela`: Horarios activos de pastillas + recordatorios diarios + citas del día.
- **Medicamentos e Inventario (`CUIDADORA`)**
  - `GET /api/medications`: Lista con `daysRemaining` y `trafficLight` (`VERDE` | `AMARILLO` | `ROJO`).
  - `POST /api/medications`: Crea medicamento.
  - `PATCH /api/medications/:id`: Actualiza medicamento o stock.
  - `DELETE /api/medications/:id`: Desactiva/elimina medicamento (bloqueado `403` para `ABUELA`).
  - `POST /api/medications/:id/schedules`: Agrega horario de toma.
- **Registro de Tomas (`CUIDADORA`)**
  - `POST /api/dose-logs`: Registra toma (`TAKEN` descuenta stock en transacción; `SKIPPED` no descuenta).
  - `GET /api/dose-logs?from=...&to=...`: Historial de tomas.
- **Bóveda de Fórmulas `.png` (`CUIDADORA`)**
  - `POST /api/documents`: Sube archivo `image/png` (`multipart/form-data`).
  - `GET /api/documents`: Lista filtrable por `category`, `from`, `to`.
  - `GET /api/documents/:id/file`: Descarga `.png` protegida por rol `CUIDADORA`.
  - `DELETE /api/documents/:id`: Elimina registro y archivo físico.
- **Citas, Recordatorios y Notas (`CUIDADORA`)**
  - `GET /api/appointments`, `POST /api/appointments`, `PATCH /api/appointments/:id`
  - `GET /api/daily-reminders?date=...&from=...&to=...`, `POST /api/daily-reminders`, `PATCH /api/daily-reminders/:id` (acepta `reminderDate` opcional `YYYY-MM-DD`)
  - `GET /api/notes`, `POST /api/notes`
