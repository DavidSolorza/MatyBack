import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';

interface ErrorPayload {
  code?: string;
  message?: string | string[];
  details?: unknown[];
}

@Catch()
export class GlobalHttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const extracted = this.extractError(exception, status);

    response.status(status).json({
      success: false,
      data: null,
      error: extracted,
    });
  }

  private extractError(
    exception: unknown,
    status: number,
  ): { code: string; message: string; details: unknown[] } {
    if (!(exception instanceof HttpException)) {
      const msg = exception instanceof Error ? exception.message : 'Error interno del servidor';
      return { code: 'INTERNAL_SERVER_ERROR', message: msg, details: [] };
    }

    const res = exception.getResponse();
    if (typeof res === 'string') {
      return { code: `HTTP_${status}`, message: res, details: [] };
    }

    const payload = res as ErrorPayload;
    const message = Array.isArray(payload.message)
      ? payload.message.join('; ')
      : (payload.message ?? exception.message);

    return {
      code: payload.code ?? `HTTP_${status}`,
      message,
      details: Array.isArray(payload.details) ? payload.details : [],
    };
  }
}
