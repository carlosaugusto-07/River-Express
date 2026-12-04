package com.riverexpress.Payload.Response;

import com.riverexpress.Entity.User;
import com.riverexpress.Payload.Response.AddressResponse;
import lombok.Data;
import java.util.Set;
import java.util.stream.Collectors;

@Data
public class UserResponse {
    private Long id;
    private String name;
    private String email;
    private Set<String> roles;
    private AddressResponse address;

    // Constructor que recebe a Entidade User
    public UserResponse(User user) {
        this.id = user.getId();
        this.name = user.getName();
        this.email = user.getEmail();

        // ⭐️ Mapeamento das Roles: Remove o prefixo "ROLE_"
        this.roles = user.getRoles().stream()
                .map(role -> role.getName().name().substring(5)) // Ex: ROLE_ADMIN -> ADMIN
                .collect(Collectors.toSet());

        // Mapeando a Entidade Address para o DTO AddressResponse
        this.address = new AddressResponse(
                user.getAddress().getCep(),
                user.getAddress().getStreet(),
                user.getAddress().getNumber(),
                user.getAddress().getCity()
        );
    }
}