package com.RiverExpress.Projeto_Final.repository;

import com.RiverExpress.Projeto_Final.entities.MissionEvent;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface MissionEventRepository extends JpaRepository<MissionEvent, UUID> {
    List<MissionEvent> findByMission_IdOrderByCreatedAtAsc(UUID missionId);
}
