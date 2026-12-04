package com.RiverExpress.Projeto_Final.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class AuthRequest {
    private String email;
    private String senha;

    public AuthRequest(String email, String senha) {
        this.email = email;
        this.senha = senha;
    }
}
