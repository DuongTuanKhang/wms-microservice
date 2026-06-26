import { AuthService } from './auth.service';
import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { PermissionGuard } from '../../common/guards/permission.guard';
import { RequirePermission } from '../../common/decorators/require-permission.decorator';
import { RegisterDto } from './dto/register.dto';

interface LoginBody {
  username: string;
  password: string;
}

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  login(@Body() body: LoginBody) {
    // Receive HTTP request and forward it to Auth Service
    return this.authService.login(body.username, body.password);
  }

  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('CREATE_USER')
  @Post('register')
  register(@Body() dto: RegisterDto) {
    console.log('REGISTER DTO:', dto);
    return this.authService.createUser(dto.username, dto.password, dto.roleId);
  }
  @Get('roles')
  listRoles() {
    return this.authService.listRoles();
  }

  @Get('users')
  listUsers() {
    return this.authService.listUsers();
  }
}
