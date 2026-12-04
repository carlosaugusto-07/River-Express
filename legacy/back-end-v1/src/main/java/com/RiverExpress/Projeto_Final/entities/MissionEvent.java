package com.RiverExpress.Projeto_Final.entities;

import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "tb_mission_event")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MissionEvent {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "event_id")
    private UUID id;

    @ManyToOne
    @JoinColumn(name = "mission_id", nullable = false)
    private Pedido pedido;

    @Enumerated(EnumType.STRING)
    private MissionEventType type;

    private String message;

    private Instant createdAt;

    @PrePersist
    public void prePersist() {
        this.createdAt = Instant.now();
    }
}
