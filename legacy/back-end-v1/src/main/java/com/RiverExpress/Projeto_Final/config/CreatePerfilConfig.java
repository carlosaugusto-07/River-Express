package com.RiverExpress.Projeto_Final.config;

import com.RiverExpress.Projeto_Final.entities.Usuario;
import com.RiverExpress.Projeto_Final.entities.Roles;
import com.RiverExpress.Projeto_Final.repository.UsuarioRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class CreatePerfilConfig {

    private static final String ADMIN_EMAIL = "carlos@gmail.com";
    private static final String ADMIN_NAME = "Carlos Augusto Lima";
    private static final String ADMIN_PASSWORD = "123456";

    private static final String USER_EMAIL = "user@riverexpress.com";
    private static final String USER_NAME = "Usuário Comum";
    private static final String USER_PASSWORD = "user123";


    @Bean
    public CommandLineRunner initializeUsers(
            UsuarioRepository usuarioRepository,
            PasswordEncoder passwordEncoder) {

        return args -> {

            // 1. INICIALIZAÇÃO DO USUÁRIO ADMINISTRADOR (ROLE_ADMIN)
            if (usuarioRepository.findByEmail(ADMIN_EMAIL).isEmpty()) {

                Usuario admin = new Usuario();
                admin.setNome(ADMIN_NAME);
                admin.setEmail(ADMIN_EMAIL);
                admin.setSenha(passwordEncoder.encode(ADMIN_PASSWORD));
                admin.setRole(Roles.ADMIN);

                usuarioRepository.save(admin);
                System.out.println("Usuário Admin inicial criado: " + ADMIN_EMAIL);
            } else {
                System.out.println("Usuário Admin já existe.");
            }

            // 2. INICIALIZAÇÃO DO USUÁRIO COMUM (ROLE_USER)
            if (usuarioRepository.findByEmail(USER_EMAIL).isEmpty()) {

                Usuario user = new Usuario();
                user.setNome(USER_NAME);
                user.setEmail(USER_EMAIL);
                user.setSenha(passwordEncoder.encode(USER_PASSWORD));
                user.setRole(Roles.USER);

                usuarioRepository.save(user);
                System.out.println("Usuário Comum inicial criado: " + USER_EMAIL);
            } else {
                System.out.println("Usuário Comum já existe.");
            }
        };
    }
}