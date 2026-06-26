import { Controller, Get, Req, UseGuards } from '@nestjs/common';

import { JwtAuthGuard } from './common/guards/jwt-auth.guard';

import type { AuthenticatedRequest } from './common/interfaces/authenticated-request.interface';
import { RolesGuard } from './common/guards/roles.guard';
import { PermissionGuard } from './common/guards/permission.guard';
import { RequirePermission } from './common/decorators/require-permission.decorator';
@Controller()
export class AppController {
  @UseGuards(JwtAuthGuard)
  @Get('protected')
  getProtectedData(@Req() request: AuthenticatedRequest) {
    return {
      message: 'You are authenticated',
      user: request.user,
    };
  }

  @UseGuards(JwtAuthGuard, new RolesGuard(['ADMIN']))
  @Get('admin-only')
  getAdminOnlyData(@Req() request: AuthenticatedRequest) {
    return {
      message: 'You are ADMIN',
      user: request.user,
    };
  }
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('CREATE_USER')
  @Get('permission-test')
  getPermissionTest(@Req() request: AuthenticatedRequest) {
    return {
      message: 'You have CREATE_USER permission',
      user: request.user,
    };
  }
}
