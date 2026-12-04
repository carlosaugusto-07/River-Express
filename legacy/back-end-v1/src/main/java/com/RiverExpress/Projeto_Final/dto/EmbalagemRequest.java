package com.RiverExpress.Projeto_Final.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class EmbalagemRequest {

    @NotBlank(message = "O tipo/nome da embalagem é obrigatório")
    private String tipo;

    @NotNull(message = "O volume máximo da embalagem é obrigatório")
    @Positive(message = "O volume máximo deve ser um valor positivo")
    private Double volumeMax;
}
