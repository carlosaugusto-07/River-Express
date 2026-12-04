package com.RiverExpress.Projeto_Final.entities;

import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "tb_drones", uniqueConstraints = {
        @UniqueConstraint(columnNames = "numeroSerie")
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Drone {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "drone_id")
    private UUID id;

    private String modelo;

    @Column(nullable = false)
    private String numeroSerie;

    // cadastro
    private Double capacidadeMaxKg;
    private Double velocidadeMaxKmh;
    private Double autonomiaKm;
    private Double pesoKg;

    // estado
    private Double bateriaAtualPercent; // 0..100

    @Enumerated(EnumType.STRING)
    private DroneStatus status;
    private Instant updatedAt;
}
