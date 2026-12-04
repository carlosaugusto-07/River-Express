package com.RiverExpress.Projeto_Final.entities;

import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "tb_telemetry")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Telemetry {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "telemetry_id")
    private UUID id;

    @ManyToOne
    @JoinColumn(name = "mission_id", nullable = false)
    private Pedido pedido;

    private Double lat;
    private Double lng;

    private Double velocidadeKmh;
    private Double altitudeM;

    private Double bateriaPercent;

    private Instant createdAt;

    @PrePersist
    public void prePersist() {
        this.createdAt = Instant.now();
    }
}
