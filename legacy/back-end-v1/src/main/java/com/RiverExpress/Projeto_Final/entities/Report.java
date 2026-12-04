package com.RiverExpress.Projeto_Final.entities;

import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "tb_report")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Report {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "report_id")
    private UUID id;

    @OneToOne
    @JoinColumn(name = "encomenda_id", nullable = false, unique = true)
    private Encomenda encomenda;

    @OneToOne
    @JoinColumn(name = "mission_id", nullable = false, unique = true)
    private Pedido pedido;
    private Double distanciaKm;
    private Double tempoMin;
    private Double bateriaInicialPercent;
    private Double bateriaFinalPercent;
    private String responsavelConfirmacao;
    private String observacoes;
    private Instant generatedAt;

    @PrePersist
    public void prePersist() {
        this.generatedAt = Instant.now();
    }
}
