package com.RiverExpress.Projeto_Final.repository;

import com.RiverExpress.Projeto_Final.entities.Encomenda;
import com.RiverExpress.Projeto_Final.entities.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface EncomendaRepository extends JpaRepository<Encomenda, UUID> {
    List<Encomenda> findByUsuario(Usuario usuario);
}
