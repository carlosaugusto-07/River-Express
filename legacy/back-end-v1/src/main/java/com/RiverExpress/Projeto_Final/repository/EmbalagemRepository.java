package com.RiverExpress.Projeto_Final.repository;

import com.RiverExpress.Projeto_Final.entities.Embalagem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface EmbalagemRepository extends JpaRepository<Embalagem, UUID> {

    // busca embalagens com volume máximo >= volume necessário
    List<Embalagem> findByVolumeMaxGreaterThanEqual(Double volumeNecessario);
}
