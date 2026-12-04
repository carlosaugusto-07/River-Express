package com.RiverExpress.Projeto_Final.repository;

import com.RiverExpress.Projeto_Final.entities.Telemetry;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface TelemetryRepository extends JpaRepository<Telemetry, UUID> {
    List<Telemetry> findTop200ByMission_IdOrderByCreatedAtDesc(UUID missionId);
    Optional<Telemetry> findTop1ByMission_IdOrderByCreatedAtDesc(UUID missionId);
}
