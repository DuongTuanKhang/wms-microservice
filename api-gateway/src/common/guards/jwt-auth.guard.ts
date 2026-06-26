import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();

    const authHeader = request.headers.authorization;

    console.log('AUTH HEADER:', authHeader);

    if (!authHeader) {
      throw new UnauthorizedException('Missing authorization header');
    }

    const [type, token] = authHeader.split(' ');

    if (type !== 'Bearer' || !token) {
      throw new UnauthorizedException('Invalid authorization format');
    }

    try {
      const payload = this.jwtService.verify(token, {
        secret: 'mySuperSecretKeyForJwtGeneration123456789',
      });

      console.log('JWT PAYLOAD:', payload);

      request['user'] = payload;

      return true;
    } catch (error) {
      console.log('JWT VERIFY ERROR:', error);

      throw new UnauthorizedException('Invalid or expired token');
    }
  }
}
