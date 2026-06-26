package auth_service.service;

import auth_service.entity.Permission;
import auth_service.entity.User;
import auth_service.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class PermissionService {

    private final UserRepository userRepository;

    public PermissionService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Transactional(readOnly = true)
    public boolean hasPermission(Long userId, String permissionName) {

        // Find user by ID
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Check whether user's role contains the required permission
        return user.getRole()
                .getPermissions()
                .stream()
                .map(Permission::getName)
                .anyMatch(name -> name.equals(permissionName));
    }

    @Transactional(readOnly = true)
    public void checkPermission(Long userId, String permissionName) {

        // Check whether user has the required permission
        boolean allowed = hasPermission(userId, permissionName);

        // Reject access if permission is missing
        if (!allowed) {
            throw new RuntimeException("Access denied");
        }
    }
}