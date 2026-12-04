package com.RiverExpress.Projeto_Final.dto;

import lombok.*;

import java.time.Instant;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ReportResponse {
    private UUID reportId;
    private UUID encomendaId;
    private UUID missionId;

    private Double distanciaKm;
    private Double tempoMin;
    private Double bateriaInicialPercent;
    private Double bateriaFinalPercent;

    private String responsavelConfirmacao;
    private String observacoes;

    private Instant generatedAt;
}
