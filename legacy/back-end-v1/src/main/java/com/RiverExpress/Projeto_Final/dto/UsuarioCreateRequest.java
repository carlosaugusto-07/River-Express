package com.RiverExpress.Projeto_Final.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UsuarioCreateRequest {

    private String nome;
    private String email;
    private String senha;
    private String role; // ADMIN ou USER
}
