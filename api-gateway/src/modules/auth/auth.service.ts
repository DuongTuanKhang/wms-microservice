import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import type { ClientGrpc } from '@nestjs/microservices';
import { Observable } from 'rxjs';

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
}

export interface CreateUserRequest {
  username: string;
  password: string;
  roleId: number;
}

export interface CreateUserResponse {
  id: number;
  username: string;
  roleName: string;
}

export interface CheckPermissionRequest {
  userId: number;
  permission: string;
}

export interface CheckPermissionResponse {
  allowed: boolean;
}

export interface RoleResponse {
  id: number;
  name: string;
}

export interface ListRolesRequest {}

export interface ListRolesResponse {
  roles: RoleResponse[];
}

export interface UserResponse {
  id: number;
  username: string;
  roleName: string;
}

export interface ListUsersRequest {}

export interface ListUsersResponse {
  users: UserResponse[];
}

export interface AuthGrpcService {
  login(data: LoginRequest): Observable<LoginResponse>;

  createUser(data: CreateUserRequest): Observable<CreateUserResponse>;

  checkPermission(
    data: CheckPermissionRequest,
  ): Observable<CheckPermissionResponse>;

  listRoles(data: ListRolesRequest): Observable<ListRolesResponse>;

  listUsers(data: ListUsersRequest): Observable<ListUsersResponse>;
}

@Injectable()
export class AuthService implements OnModuleInit {
  private authGrpcService!: AuthGrpcService;

  constructor(
    @Inject('AUTH_PACKAGE')
    private readonly client: ClientGrpc,
  ) {}

  onModuleInit() {
    this.authGrpcService =
      this.client.getService<AuthGrpcService>('AuthService');
  }

  login(username: string, password: string): Observable<LoginResponse> {
    return this.authGrpcService.login({
      username,
      password,
    });
  }

  createUser(
    username: string,
    password: string,
    roleId: number,
  ): Observable<CreateUserResponse> {
    return this.authGrpcService.createUser({
      username,
      password,
      roleId,
    });
  }

  checkPermission(
    userId: number,
    permission: string,
  ): Observable<CheckPermissionResponse> {
    return this.authGrpcService.checkPermission({
      userId,
      permission,
    });
  }

  listRoles(): Observable<ListRolesResponse> {
    return this.authGrpcService.listRoles({});
  }

  listUsers(): Observable<ListUsersResponse> {
    return this.authGrpcService.listUsers({});
  }
}