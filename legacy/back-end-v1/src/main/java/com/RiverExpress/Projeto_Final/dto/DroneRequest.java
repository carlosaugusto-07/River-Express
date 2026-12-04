package com.RiverExpress.Projeto_Final.dto;

import com.RiverExpress.Projeto_Final.entities.DroneStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class DroneRequest {

    @NotBlank
    private String modelo;

    @NotBlank
    private String numeroSerie;

    @NotNull
    private Double capacidadeMaxKg;

    @NotNull
    private Double velocidadeMaxKmh;

    @NotNull
    private Double autonomiaKm;

    @NotNull
    private Double pesoKg;

    private Double bateriaAtualPercent;

    @NotNull
    private DroneStatus status;
}
