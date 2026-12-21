import { SetMetadata } from '@nestjs/common';
import { AppRole } from '../types/app-role.type';

export const ROLES_KEY = 'app_roles';

export const Roles = (...roles: AppRole[]): MethodDecorator & ClassDecorator =>
  SetMetadata(ROLES_KEY, roles);
