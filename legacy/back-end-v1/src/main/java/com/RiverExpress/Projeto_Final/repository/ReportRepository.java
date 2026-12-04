package com.RiverExpress.Projeto_Final.repository;

import com.RiverExpress.Projeto_Final.entities.Report;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface ReportRepository extends JpaRepository<Report, UUID> {
    Optional<Report> findByEncomenda_Encomendaid(UUID encomendaId);
}
