package com.RiverExpress.Projeto_Final.repository;

import com.RiverExpress.Projeto_Final.entities.ItemEncomenda;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface ItemEncomendaRepository extends JpaRepository<ItemEncomenda, UUID> {
    List<ItemEncomenda> findByEncomenda_Encomendaid(UUID encomendaId);
}
