package com.RiverExpress.Projeto_Final.entities;

import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "tb_mission")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Pedido {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "mission_id")
    private UUID id;

    // O usuario digitara o seu nome
    @ManyToOne
    @JoinColumn(name = "usuario_solicitante_id", nullable = false)
    private Usuario solicitante;

    // itens desejados, como por exemplo: bandagem
    @Column(name = "itens_solicitados", columnDefinition = "TEXT", nullable = false)
    private String itensSolicitados;

    @ManyToOne
    @JoinColumn(name = "drone_id")
    private Drone drone;

    @ManyToOne
    @JoinColumn(name = "embarcacao_id")
    private Embarcacao embarcacao;

    @Enumerated(EnumType.STRING)
    private MissionStatus status;

    private Instant startedAt;
    private Instant completedAt;

    // pra parte do resumo
    private Double distanciaKm;
    private Double tempoMin;

    private Double bateriaInicialPercent;
    private Double bateriaFinalPercent;
}
