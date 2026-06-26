import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { firstValueFrom } from 'rxjs';

import { AuthService } from '../../modules/auth/auth.service';
import {
  REQUIRED_PERMISSION_KEY,
} from '../decorators/require-permission.decorator';
import type {
  AuthenticatedRequest,
} from '../interfaces/authenticated-request.interface';

@Injectable()
export class PermissionGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly authService: AuthService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    // Get required permission from route metadata
    const requiredPermission = this.reflector.get<string>(
      REQUIRED_PERMISSION_KEY,
      context.getHandler(),
    );

    // Allow request if route does not require permission
    if (!requiredPermission) {
      return true;
    }

    // Get current HTTP request
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();

    // Get authenticated user from JWT payload
    const user = request.user;

    // Reject if user payload is missing
    if (!user) {
      throw new ForbiddenException('User context is missing');
    }

    // Ask Auth Service whether user has required permission
    const result = await firstValueFrom(
      this.authService.checkPermission(
        Number(user.sub),
        requiredPermission,
      ),
    );

    // Reject if Auth Service says user is not allowed
    if (!result.allowed) {
      throw new ForbiddenException('Access denied');
    }

    return true;
  }
}