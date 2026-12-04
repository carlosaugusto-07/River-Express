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
public class ProdutoRequest {

    @NotBlank(message = "O nome do produto é obrigatório")
    private String nome;

    @NotNull(message = "O volume do produto é obrigatório")
    @Positive(message = "O volume deve ser um valor positivo")
    private Double volume;

    @NotNull(message = "O peso do produto é obrigatório")
    @Positive(message = "O peso deve ser um valor positivo")
    private Double peso;
    private String nivel_fragilidade;
    private Integer estoqueAtual;
    private Boolean ativo;
}
