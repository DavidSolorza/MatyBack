import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Request } from 'express';
import { ROLES_KEY } from '../decorators/roles.decorator';
import { AppRole, isAppRole } from '../types/app-role.type';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<AppRole[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    const request = context.switchToHttp().getRequest<Request>();
    const rawHeader = request.headers['x-app-role'];
    const rawValue = Array.isArray(rawHeader) ? rawHeader[0] : rawHeader;
    const normalized = typeof rawValue === 'string' ? rawValue.trim().toUpperCase() : '';

    if (!isAppRole(normalized)) {
      throw new ForbiddenException({
        code: 'MISSING_OR_INVALID_ROLE',
        message: 'Debe seleccionar un rol válido (CUIDADORA o ABUELA) en x-app-role.',
      });
    }

    if (!requiredRoles.includes(normalized)) {
      throw new ForbiddenException({
        code: 'FORBIDDEN_ROLE',
        message: `El rol ${normalized} no tiene permisos para esta operación.`,
      });
    }

    return true;
  }
}
