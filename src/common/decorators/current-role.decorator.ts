import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Request } from 'express';
import { AppRole, isAppRole } from '../types/app-role.type';

export const CurrentRole = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): AppRole | null => {
    const request = ctx.switchToHttp().getRequest<Request>();
    const rawHeader = request.headers['x-app-role'];
    const value = Array.isArray(rawHeader) ? rawHeader[0] : rawHeader;
    const normalized = typeof value === 'string' ? value.trim().toUpperCase() : '';
    return isAppRole(normalized) ? normalized : null;
  },
);
