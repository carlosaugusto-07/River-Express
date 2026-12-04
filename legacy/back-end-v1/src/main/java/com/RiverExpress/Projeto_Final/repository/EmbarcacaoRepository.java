package com.RiverExpress.Projeto_Final.repository;

import com.RiverExpress.Projeto_Final.entities.Embarcacao;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface EmbarcacaoRepository extends JpaRepository<Embarcacao, UUID> {
    Optional<Embarcacao> findByRegistro(String registro);
}
