package com.RiverExpress.Projeto_Final.dto;

import com.RiverExpress.Projeto_Final.entities.EmbarcacaoStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class EmbarcacaoRequest {

    @NotBlank
    private String nome;

    @NotBlank
    private String registro;

    @NotNull
    private Double capacidadeCargaKg;

    @NotBlank
    private String tipo;

    @NotNull
    private EmbarcacaoStatus status;
}
