package com.RiverExpress.Projeto_Final.repository;

import com.RiverExpress.Projeto_Final.entities.Encomenda;
import com.RiverExpress.Projeto_Final.entities.Pedido;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface MissionRepository extends JpaRepository<Pedido, UUID> {
    Optional<Pedido> findByEncomenda(Encomenda encomenda);
    Optional<Pedido> findByEncomenda_Encomendaid(UUID encomendaId);
}
