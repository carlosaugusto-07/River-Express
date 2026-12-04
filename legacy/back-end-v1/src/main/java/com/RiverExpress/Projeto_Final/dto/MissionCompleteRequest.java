package com.RiverExpress.Projeto_Final.dto;

import lombok.Data;

@Data
public class MissionCompleteRequest {
    private String responsavelConfirmacao;
    private String observacoes;
    private Double distanciaKm;
    private Double tempoMin;
}
