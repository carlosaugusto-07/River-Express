package com.RiverExpress.Projeto_Final.dto;

import com.RiverExpress.Projeto_Final.entities.MissionEventType;
import com.RiverExpress.Projeto_Final.entities.MissionStatus;
import lombok.*;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MissionResponse {

    private UUID missionId;
    private UUID encomendaId;

    private MissionStatus status;

    private UUID droneId;
    private String droneModelo;
    private Double droneBateriaAtual;

    private UUID embarcacaoId;
    private String embarcacaoNome;

    private Double distanciaKm;
    private Double tempoMin;

    private Double bateriaInicialPercent;
    private Double bateriaFinalPercent;

    private TelemetryResumo lastTelemetry;
    private List<EventoResumo> timeline;

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class TelemetryResumo {
        private Double lat;
        private Double lng;
        private Double velocidadeKmh;
        private Double altitudeM;
        private Double bateriaPercent;
        private Instant createdAt;
    }

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class EventoResumo {
        private MissionEventType type;
        private String message;
        private Instant createdAt;
    }
}
