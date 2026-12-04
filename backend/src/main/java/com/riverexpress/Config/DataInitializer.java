package com.riverexpress.Config;

import com.riverexpress.Entity.ERole;
import com.riverexpress.Entity.Role;
import com.riverexpress.Entity.User;
import com.riverexpress.Repository.RoleRepository;
import com.riverexpress.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    @Autowired
    private RoleRepository roleRepository;
    public DataInitializer(UserRepository userRepository,
                           PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {

        //Perfil adm
        Role adminRole = roleRepository.findByName(ERole.ROLE_ADMIN)
                .orElseGet(() -> {
                    Role role = new Role();
                    role.setName(ERole.ROLE_ADMIN);
                    return roleRepository.save(role);
                });

        String adminEmail = "admin@admin.com";

        if (userRepository.findByEmail(adminEmail).isEmpty()) {


            User admin = new User();
            admin.setName("Administrador");
            admin.setEmail(adminEmail);
            admin.setPassword(passwordEncoder.encode("123456"));

            userRepository.save(admin);

            System.out.println("ADMIN criado com sucesso");
        } else {
            System.out.println("ADMIN já existe");
        }

        //Perfil usuario
        Role userRole = roleRepository.findByName(ERole.ROLE_USER)
                .orElseGet(() -> {
                    Role role = new Role();
                    role.setName(ERole.ROLE_USER);
                    return roleRepository.save(role);
                });

        String userEmail = "carlos@user.com";

        if (userRepository.findByEmail(userEmail).isEmpty()) {


            User user = new User();
            user.setName("Usuario");
            user.setEmail(userEmail);
            user.setPassword(passwordEncoder.encode("123456"));

            userRepository.save(user);

            System.out.println("User criado com sucesso");
        } else {
            System.out.println("User já existe");
        }
    }
}
