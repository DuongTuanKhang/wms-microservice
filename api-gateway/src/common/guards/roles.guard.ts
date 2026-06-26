import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';

import type { AuthenticatedRequest } from '../interfaces/authenticated-request.interface';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly allowedRoles: string[]) {}

  canActivate(context: ExecutionContext): boolean {
    // Get current HTTP request
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();

    // Get authenticated user from JWT payload
    const user = request.user;

    // Reject if user payload is missing
    if (!user) {
      throw new ForbiddenException('User context is missing');
    }

    // Check whether user's role is allowed
    const isAllowed = this.allowedRoles.includes(user.role);

    // Reject if user role is not allowed
    if (!isAllowed) {
      throw new ForbiddenException('Access denied');
    }

    return true;
  }
}
