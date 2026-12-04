// src/main/java/com/riverexpress/Payload/Request/LoginRequest.java

package com.riverexpress.Payload.Request;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class LoginRequest {
    @NotBlank
    // Altera de username para email
    private String email;

    @NotBlank
    private String password;

    // ATUALIZE OS GETTERS NO LOMBOK
    // Se o Lombok não gerar o getEmail, adicione manualmente se necessário.
}