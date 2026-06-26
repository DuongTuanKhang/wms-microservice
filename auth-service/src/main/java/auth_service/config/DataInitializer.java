package auth_service.config;

import auth_service.entity.Permission;
import auth_service.entity.Role;
import auth_service.repository.PermissionRepository;
import auth_service.repository.RoleRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.Set;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner init(
            RoleRepository roleRepository,
            PermissionRepository permissionRepository
    ) {
        return args -> {

            if (roleRepository.count() == 0) {

                // Create default system roles
                Role admin = new Role();
                admin.setName("ADMIN");

                Role manager = new Role();
                manager.setName("MANAGER");

                Role staff = new Role();
                staff.setName("STAFF");

                // Create default permissions
                Permission createUser = new Permission();
                createUser.setName("CREATE_USER");

                Permission deleteUser = new Permission();
                deleteUser.setName("DELETE_USER");

                Permission createReceipt = new Permission();
                createReceipt.setName("CREATE_RECEIPT");

                Permission createOutbound = new Permission();
                createOutbound.setName("CREATE_OUTBOUND");

                Permission viewProduct = new Permission();
                viewProduct.setName("VIEW_PRODUCT");

                Permission manageInventory = new Permission();
                manageInventory.setName("MANAGE_INVENTORY");

                // Save permissions before assigning them to roles
                permissionRepository.save(createUser);
                permissionRepository.save(deleteUser);
                permissionRepository.save(createReceipt);
                permissionRepository.save(createOutbound);
                permissionRepository.save(viewProduct);
                permissionRepository.save(manageInventory);

                // Assign permissions to ADMIN role
                admin.setPermissions(Set.of(
                        createUser,
                        deleteUser,
                        viewProduct,
                        manageInventory
                ));

                // Assign permissions to MANAGER role
                manager.setPermissions(Set.of(
                        viewProduct,
                        manageInventory
                ));

                // Assign permissions to STAFF role
                staff.setPermissions(Set.of(
                        createReceipt,
                        createOutbound
                ));

                // Save roles with permission mappings
                roleRepository.save(admin);
                roleRepository.save(manager);
                roleRepository.save(staff);

                System.out.println("Default roles and permissions inserted");
            }
        };
    }
}