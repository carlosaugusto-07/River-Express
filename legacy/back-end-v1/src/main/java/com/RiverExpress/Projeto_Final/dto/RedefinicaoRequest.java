package com.RiverExpress.Projeto_Final.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter @Setter
@NoArgsConstructor
@AllArgsConstructor
public class RedefinicaoRequest {

    @NotBlank(message = "O token de segurança é obrigatório")
    private String token;

    @NotBlank(message = "A nova senha não pode ser vazia")

    @Size(min = 8, message = "A senha deve ter no mínimo 8 caracteres")
    private String novaSenha;
}