// src/main/java/com/riverexpress/payload/response/JwtResponse.java

package com.riverexpress.Payload.Response;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Getter // Gera todos os getters
@Setter // Gera todos os setters
@AllArgsConstructor // ⭐️ Gera o construtor com todos os argumentos
public class JwtResponse {

    private String accessToken;
    private String refreshToken;
    private String email;

    // ⭐️ CAMPOS ESSENCIAIS PARA O FRONTEND
    private String name;
    private String role;

}