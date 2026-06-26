package auth_service.grpcservice;

import auth_service.entity.Role;
import auth_service.entity.User;
import auth_service.grpc.AuthServiceGrpc;
import auth_service.grpc.CheckPermissionRequest;
import auth_service.grpc.CheckPermissionResponse;
import auth_service.grpc.CreateUserRequest;
import auth_service.grpc.CreateUserResponse;
import auth_service.grpc.ListRolesRequest;
import auth_service.grpc.ListRolesResponse;
import auth_service.grpc.LoginRequest;
import auth_service.grpc.LoginResponse;
import auth_service.grpc.RoleResponse;
import auth_service.repository.RoleRepository;
import auth_service.security.JwtService;
import auth_service.service.PermissionService;
import auth_service.service.UserService;
import io.grpc.stub.StreamObserver;
import net.devh.boot.grpc.server.service.GrpcService;
import auth_service.grpc.ListUsersRequest;
import auth_service.grpc.ListUsersResponse;
import auth_service.grpc.UserResponse;

@GrpcService
public class GrpcAuthService extends AuthServiceGrpc.AuthServiceImplBase {

    private final UserService userService;
    private final JwtService jwtService;
    private final PermissionService permissionService;
    private final RoleRepository roleRepository;

    public GrpcAuthService(
            UserService userService,
            JwtService jwtService,
            PermissionService permissionService,
            RoleRepository roleRepository
    ) {
        this.userService = userService;
        this.jwtService = jwtService;
        this.permissionService = permissionService;
        this.roleRepository = roleRepository;
    }

    @Override
    public void createUser(
            CreateUserRequest request,
            StreamObserver<CreateUserResponse> responseObserver
    ) {
        try {
            User user = userService.createUser(
                    request.getUsername(),
                    request.getPassword(),
                    request.getRoleId()
            );

            CreateUserResponse response = CreateUserResponse.newBuilder()
                    .setId(user.getId())
                    .setUsername(user.getUsername())
                    .setRoleName(user.getRole().getName())
                    .build();

            responseObserver.onNext(response);
            responseObserver.onCompleted();

        } catch (Exception exception) {
            exception.printStackTrace();

            responseObserver.onError(
                    io.grpc.Status.INTERNAL
                            .withDescription(exception.getMessage())
                            .withCause(exception)
                            .asRuntimeException()
            );
        }
    }

    @Override
    public void login(
            LoginRequest request,
            StreamObserver<LoginResponse> responseObserver
    ) {
        User user = userService.login(
                request.getUsername(),
                request.getPassword()
        );

        String accessToken = jwtService.generateToken(user);

        LoginResponse response = LoginResponse.newBuilder()
                .setAccessToken(accessToken)
                .build();

        responseObserver.onNext(response);
        responseObserver.onCompleted();
    }

    @Override
    public void checkPermission(
            CheckPermissionRequest request,
            StreamObserver<CheckPermissionResponse> responseObserver
    ) {
        boolean allowed = permissionService.hasPermission(
                request.getUserId(),
                request.getPermission()
        );

        CheckPermissionResponse response = CheckPermissionResponse.newBuilder()
                .setAllowed(allowed)
                .build();

        responseObserver.onNext(response);
        responseObserver.onCompleted();
    }

    @Override
    public void listRoles(
            ListRolesRequest request,
            StreamObserver<ListRolesResponse> responseObserver
    ) {
        ListRolesResponse.Builder responseBuilder =
                ListRolesResponse.newBuilder();

        for (Role role : roleRepository.findAll()) {
            responseBuilder.addRoles(
                    RoleResponse.newBuilder()
                            .setId(role.getId())
                            .setName(role.getName())
                            .build()
            );
        }

        responseObserver.onNext(responseBuilder.build());
        responseObserver.onCompleted();
    }

    @Override
public void listUsers(
        ListUsersRequest request,
        StreamObserver<ListUsersResponse> responseObserver
) {
    ListUsersResponse.Builder responseBuilder =
            ListUsersResponse.newBuilder();

    for (User user : userService.getAllUsers()) {
        responseBuilder.addUsers(
                UserResponse.newBuilder()
                        .setId(user.getId())
                        .setUsername(user.getUsername())
                        .setRoleName(
                                user.getRole().getName()
                        )
                        .build()
        );
    }

    responseObserver.onNext(
            responseBuilder.build()
    );

    responseObserver.onCompleted();
}
}