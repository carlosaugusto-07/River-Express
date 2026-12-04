package com.RiverExpress.Projeto_Final.repository;

import com.RiverExpress.Projeto_Final.entities.Drone;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface DroneRepository extends JpaRepository<Drone, UUID> {
    Optional<Drone> findByNumeroSerie(String numeroSerie);
}
